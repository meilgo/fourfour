// node tools/check-levels.cjs [--standalone] [--voices] [--patterns]   Node 22+ and Chrome.
// Render the actual scheduler's drum voices and master graph in a disposable
// profile. Offline Web Audio fixes the sample rate and removes timer jitter.
const assert = require("node:assert/strict");
const path = require("node:path");
const {pathToFileURL} = require("node:url");
const {withBrowser} = require("./browser.cjs");
const {attachMasterMeter} = require("./meter.cjs");

async function measureKit(name) {
  setKit(name);
  await ensureAudio();
  const channels = getAllChannelsForKit(kits[name]);
  await Promise.all(channels.map(channel=>loadChannelBuffers(channel)));
  const live = audioCtx, output = masterOut, input = masterInput, notify = visualizer.note;
  const original = {volume, tracks:trackVolumes.slice(), assignments:kitChannelAssignments};
  const rate = 48000;
  const {patterns,patternSettings} = window.FOURFOUR_PRESETS;

  function measure(buf, first = 0, last = buf.length) {
    let peak=0, energy=0, hot=0;
    for (let c=0; c<buf.numberOfChannels; c++) {
      const samples = buf.getChannelData(c);
      for (let i=first; i<last; i++) {
        peak=Math.max(peak,Math.abs(samples[i]));
        energy+=samples[i]*samples[i];
        if (Math.abs(samples[i])>=.94) hot++;
      }
    }
    const length=(last-first)*buf.numberOfChannels;
    return {peak, rms:Math.sqrt(energy/length), hot:hot/length};
  }
  async function render(seconds, play) {
    audioCtx = new OfflineAudioContext(2, Math.round(seconds*rate), rate);
    ({input:masterInput,output:masterOut} = createMasterBus(audioCtx, volume));
    play();
    return audioCtx.startRendering();
  }
  function note(key, time=0, accent=false, layer=1) {
    return playInstrument(instruments.includes(key) ? key : "Rim", time, layer, key, undefined, accent);
  }
  async function rhythm(id,bpm,reference=false) {
    const step = 15/bpm;
    if (!reference) applyPatternChannels(id);
    const bars = arrangements[id]?.length || 2;
    const pcm = await render(16*bars*step, ()=>{
      for (let i=0;i<bars;i++) instruments.forEach((key,r)=>{
        const bank = arrangements[id] ? i : 0;
        const channel = reference ? key : getActiveChannel(r,bank).key;
        const grid = reference ? Array.from({length:16},(_,c)=>resolvePatternCell(patterns[id][r],c,1))
          : buildPatternRow(id,r,bank);
        grid.forEach((layer,col)=>{
          const accent=!reference && patternAccents[id]?.includes(col);
          if (layer) playInstrument(key,(16*i+col)*step,layer,channel,undefined,accent);
        });
      });
    });
    return measure(pcm);
  }
  try {
    visualizer.note=()=>{};
    const patternsOut = {Rock120:await rhythm("Rock",120,true)};
    for (const key of Object.keys(patternSettings)) {
      patternsOut[key] = await rhythm(key, patternSettings[key]?.bpm || 120);
    }
    const voices={};
    const first=measure(await render(.23,()=>note("Kick",.03)),Math.round(.03*rate));
    for (const {key} of channels) {
      for (let i=0;i<sampleBuffers[key].length;i++) {
        const plain=measure(await render(.7,()=>note(key,.5,false,i+1)),rate/2);
        const accent=measure(await render(.7,()=>note(key,.5,true,i+1)),rate/2);
        voices[key+(i+1)] = {...plain, accent:accent.rms / plain.rms, accentPeak:accent.peak};
      }
    }
    const track=[];
    for (const gain of [.2,.4,0]) {
      trackVolumes.fill(gain);
      track.push(measure(await render(.3,()=>note("Kick",.1))).rms);
    }
    trackVolumes.fill(1);
    volume=1;
    const stress=measure(await render(1,()=>{
      for (let n=0;n<16;n++) for (const key of instruments) note(key,n/16,true);
    }));
    volume=0;
    const muted=measure(await render(.3,()=>{
      for (const key of instruments) note(key,.05,true);
    }));
    return {patternsOut,voices,stress,muted,first,track};
  } finally {
    audioCtx=live;
    masterInput=input;
    masterOut=output;
    visualizer.note=notify;
    volume=original.volume;
    kitChannelAssignments=original.assignments;
    trackVolumes.splice(0,trackVolumes.length,...original.tracks);
  }
}

const db = x => +(20*Math.log10(x)).toFixed(2);
function rows(rows) {
  return Object.fromEntries(Object.entries(rows).map(([key,data])=>[key,{
    dBFS:db(data.rms), peak:+data.peak.toFixed(3), hotPct:+(100*data.hot).toFixed(3),
    ...(data.accent ? {accent:db(data.accent)} : {})
  }]));
}

// Change volume while a stereo source is already sounding. Scheduled source
// gains cannot implement this check: a mute must also silence the existing tail.
async function liveFaders() {
  const live=audioCtx, input=masterInput, output=masterOut, initial=volume;
  try {
    const rate=48000;
    const ctx=audioCtx=new OfflineAudioContext(2,rate,rate);
    ({input:masterInput, output:masterOut}=createMasterBus(ctx,volume));
    const buf=ctx.createBuffer(2,rate,rate);
    buf.getChannelData(0).fill(.25);
    buf.getChannelData(1).fill(-.5);
    const src=ctx.createBufferSource();
    src.buffer=buf;
    src.connect(masterInput);
    src.start();
    const change=ctx.suspend(.2), mute=ctx.suspend(.4), resume=ctx.suspend(.6), max=ctx.suspend(.8);
    const rendered=ctx.startRendering();
    await change; setVolume(.4); await ctx.resume();
    await mute; toggleMute(); await ctx.resume();
    await resume; toggleMute(); await ctx.resume();
    await max; setVolume(1); await ctx.resume();
    const pcm=await rendered;
    return [0,1].map(channel=>{
      const data=pcm.getChannelData(channel);
      return [.1,.3,.5,.7,.9].map(time=>data[Math.round(rate*time)]);
    });
  } finally {
    audioCtx=live;
    masterInput=input;
    masterOut=output;
    setVolume(initial);
  }
}

// Feed an original test impulse into the real importer. Measure each monitoring
// path after the same master used by the recorder. Use the original peak to
// detect accidental double attenuation or applying drum gain to the source.
async function monitorImport(run,until) {
  await run(`(async()=>{
    setKit("Acoustic");
    await ensureAudio();
    drumImportBtn.click();
    const rate=22050, data=new Float32Array(rate*4);
    for (const t of [0,2]) for (let i=0; i<rate*.2; i++) {
      data[t*rate+i]=.73*Math.sin(2*Math.PI*58*i/rate)*Math.exp(-24*i/rate);
    }
    const file=new File([encodeWav(data,null,rate)],"monitor.wav",{type:"audio/wav"});
    drumImport.ondrop({preventDefault(){},dataTransfer:{files:[file]}});
  })()`);
  await until("!diEditor.hidden && !diApply.disabled");
  await run(`for(const [el,val] of [[diStart,0],[diBpm,120]]) {
    el.value=String(val);
    el.dispatchEvent(new Event("input"));
    el.dispatchEvent(new Event("change"));
  }`);
  const peaks={}, measure=await attachMasterMeter(run,until);
  for (const id of ["diOriginal","diPreview","diCompare","muted"]) {
    const trigger=id==="muted" ? "setVolume(0);diOriginal.click()" : id+".click()";
    peaks[id]=await measure(trigger,.34,"!diCursor.hidden && diPlay.ariaPressed==='true'");
    await run("diPlay.click()");
  }
  await run("toggleMute();diClose.click()");
  console.log("Import monitor peaks",peaks);
  assert.ok(peaks.diOriginal>.49 && peaks.diOriginal<.58,"Original reference changed level");
  assert.ok(peaks.diPreview>.7 && peaks.diPreview<=.96,"Preview does not match the drum kit");
  assert.ok(peaks.diCompare>.2 && peaks.diCompare<=.96,"Comparison mix out of range");
  assert.equal(peaks.muted,0,"Master mute leaked into an import preview");
}

// Captured before the gain changes with this same two-bar Rock reference,
// layer 1, 120 BPM, no accents, 80% master and track, 48 kHz stereo.
const baseline = {Acoustic:-25.23, Vinyl:-25.58, "808":-21.31};
withBrowser(async ({open,run,warnings,until})=>{
  const url = process.argv.includes("--standalone")
    ? pathToFileURL(path.resolve(__dirname,"../../../FourFour.html")).href : undefined;
  await open({url});
  assert.ok(await run("volume===.8 && trackVolumes.every(v=>v===.8)"));
  const names=await run("BUILTIN_KIT_NAMES"), levelsByKit={};
  for (const key of Object.keys(baseline)) assert.ok(names.includes(key));
  for (const name of names) {
    const signal=await run("("+measureKit+")("+JSON.stringify(name)+")");
    const presets=Object.values(signal.patternsOut).map(data=>db(data.rms));
    const voices=Object.values(signal.voices);
    const reference=db(signal.patternsOut.Rock120.rms);
    const change=baseline[name]===undefined ? null : +(reference-baseline[name]).toFixed(2);
    const minAccent=db(Math.min(...voices.map(v=>v.accent)));
    levelsByKit[name]={reference,change,presetMin:Math.min(...presets),presetMax:Math.max(...presets),
      minAccent,stressPeak:+signal.stress.peak.toFixed(4)};
    if (process.argv.includes("--voices")) console.log(Object.entries(rows(signal.voices)).map(([k,v])=>k+"="+v.dBFS+"/"+v.peak+"/"+v.accent).join(" "));
    if (process.argv.includes("--patterns")) console.log(Object.entries(rows(signal.patternsOut)).map(([k,v])=>k+"="+v.dBFS+"/"+v.peak+"/"+v.hotPct).join(" "));
    if (change!==null) assert.ok(change>=3.0, name+" failed to improve by at least 3 dB");
    assert.ok(reference>-19.5 && reference<-16.5, name+" reference level "+reference);
    for (const [pattern,stats] of Object.entries(signal.patternsOut)) {
      const level=db(stats.rms), label=name+" "+pattern+" "+level+" dBFS";
      assert.ok(level>-21 && level<-12, label);
      assert.ok(stats.peak<=.96 && stats.hot<.002, label+" sustained near the ceiling");
    }
    for (const [voice,stats] of Object.entries(signal.voices)) {
      const label=name+" "+voice;
      assert.ok(stats.rms>.01 && stats.peak<=.96 && stats.accentPeak<=.96,label+" silent or overloaded");
      assert.ok(db(stats.accent)>=1.2 && db(stats.accent)<2.7,label+" accent "+db(stats.accent));
    }
    assert.ok(Math.abs(db(signal.first.rms/signal.voices.Kick1.rms))<.6,name+" first kick attenuated");
    assert.ok(signal.stress.peak>.8 && signal.stress.peak<=.96 && signal.stress.hot<.10,name+" stress mix");
    assert.equal(signal.muted.peak,0,name+" mute");
    assert.equal(signal.track[2],0,name+" track zero");
    assert.ok(Math.abs(signal.track[0]/signal.track[1]-.5)<.005,name+" track fader");
  }
  console.table(levelsByKit);
  const refs=Object.values(levelsByKit).map(data=>data.reference);
  assert.ok(Math.max(...refs)-Math.min(...refs)<1.5,"Kits differ by more than 1.5 dB");
  const levels=await run("("+liveFaders+")()");
  console.log("Faders", levels);
  for (const [i,gain] of [.8,.4,0,.4,1].entries()) {
    for (const [channel,level] of [.25,-.5].entries()) {
      if (gain) assert.ok(Math.abs(levels[channel][i]-gain*level)<.003);
      else assert.equal(levels[channel][i],0);
    }
  }
  await monitorImport(run,until);
  assert.deepEqual(warnings,[]);
}).catch(error=>{console.error(error);process.exitCode=1});
