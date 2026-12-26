// Node 22+ and Chrome. Pass --standalone to test the bundled file instead of index.html.
// Keep all generated audio inside a fresh, muted browser profile. Return only WAV metadata.
const assert = require("node:assert/strict");
const path = require("node:path");
const {pathToFileURL} = require("node:url");
const {withBrowser} = require("./browser.cjs");

function watchRecording() {
  // Capture the download at the actual anchor click. Reading the Blob directly also
  // exercises the normal filename/MIME selection and object URL cleanup paths.
  const urls = new Map(), exports = [];
  const create = URL.createObjectURL, revoke = URL.revokeObjectURL;
  URL.createObjectURL = function (blob) {
    const url = create.call(URL,blob);
    if (blob instanceof Blob) urls.set(url,blob);
    return url;
  };
  URL.revokeObjectURL = function (url) {
    urls.delete(url);
    return revoke.call(URL,url);
  };
  document.addEventListener("click", event => {
    const a = event.target.closest("a[download]");
    if (!a) return;
    event.preventDefault();
    exports.push({name:a.download,blob:urls.get(a.href),url:a.href});
  },true);

  // Count both sides of every recording branch. Disconnecting only the processor
  // output still leaves a tap on the master and a monitor on the destination.
  const connect = AudioNode.prototype.connect, disconnect = AudioNode.prototype.disconnect;
  const processors = new Set(), monitors = new Set();
  let edges = [];
  AudioNode.prototype.connect = function (to,...args) {
    const result = connect.call(this,to,...args);
    if (to instanceof ScriptProcessorNode) processors.add(to);
    if (processors.has(this)) monitors.add(to);
    if (processors.has(to) || processors.has(this) || to === this.context.destination) {
      edges.push([this,to]);
    }
    return result;
  };
  AudioNode.prototype.disconnect = function (...args) {
    const result = disconnect.apply(this,args);
    edges = edges.filter(([from,to]) => from!==this || (args[0] instanceof AudioNode && to!==args[0]));
    return result;
  };
  window.capture = {
    count:()=>exports.length,
    released:()=>exports.every(item=>!urls.has(item.url)),
    graph:()=>({
      taps:edges.filter(([a,b])=>a===masterOut && processors.has(b)).length,
      callbacks:[...processors].filter(node=>node.onaudioprocess).length,
      outputs:edges.filter(([a])=>processors.has(a)).length,
      monitors:edges.filter(([a,b])=>monitors.has(a) && b===audioCtx.destination).length,
      master:edges.filter(([a,b])=>a===masterOut && b===audioCtx.destination).length
    }),
    async inspect(index) {
      const {blob,name}=exports[index];
      const bytes = await blob.arrayBuffer();
      const view = new DataView(bytes);
      const word = off=>String.fromCharCode(...new Uint8Array(bytes,off,4));
      const u16 = off=>view.getUint16(off,true), u32=off=>view.getUint32(off,true);
      const header = {
        tags:[word(0),word(8),word(12),word(36)], format:u16(20), channels:u16(22),
        rate:u32(24), byteRate:u32(28), align:u16(32), bits:u16(34),
        riffSize:u32(4), dataSize:u32(40)
      };
      const decoded=await audioCtx.decodeAudioData(bytes);
      const peaks=[];
      for(let i=0;i<decoded.numberOfChannels;i++){
        let peak=0;
        for(const sample of decoded.getChannelData(i)) if(Math.abs(sample)>Math.abs(peak)) peak=sample;
        peaks.push(peak);
      }
      return {name,type:blob.type,size:blob.size,header,peaks,duration:decoded.duration};
    }
  };
}

withBrowser(async ({call,open,run,until,wait})=>{
  await call("Browser.setDownloadBehavior",{behavior:"deny"});
  await call("Network.setBlockedURLs",{urls:["*cdn.jsdelivr.net*","*lame*.js*"]});
  await call("Page.addScriptToEvaluateOnNewDocument",{source:"("+watchRecording+")()"});
  const file = process.argv.includes("--standalone")
    ? pathToFileURL(path.resolve(__dirname,"../../../FourFour.html")).href : undefined;
  await open({url:file});
  assert.equal(await run("typeof lamejs"),"undefined","the external MP3 encoder must be absent");
  await run("ensureAudio()");
  const rate = await run("audioCtx.sampleRate");
  const idle = {taps:0,callbacks:0,outputs:0,monitors:0,master:1};
  const active = {taps:1,callbacks:1,outputs:1,monitors:1,master:1};
  async function stopped() {
    assert.deepEqual(await run("capture.graph()"),idle,"all recording nodes must be detached");
    assert.ok(await run(`!isRecording && !recordRaf && recordTimer.hidden &&
      !recordPending && !recordMonitor && !scriptProcessor && !recordBtn.hasAttribute("aria-busy") &&
      !recordBtn.classList.contains("recording") && !recordedBuffersL.length && !recordedBuffersR.length`));
  }
  async function begin() {
    await run("recordBtn.click()");
    await until("isRecording && !recordTimer.hidden && recordBtn.classList.contains('recording')");
    assert.deepEqual(await run("capture.graph()"),active);
    assert.equal(await run("recordMonitor.gain.value"),0);
    return await run("audioCtx.currentTime");
  }
  let files=0;
  async function finish(label,started) {
    const elapsed = await run("recordBtn.click();audioCtx.currentTime")-started;
    await stopped();
    assert.equal(await run("capture.count()"),files+1,"one download per nonempty take");
    const wav=await run("capture.inspect("+files+")");
    files++;
    const {header,size,duration,peaks}=wav;
    assert.match(wav.name,/^fourfour-recording-.*\.wav$/);
    assert.equal(wav.type,"audio/wav");
    assert.deepEqual(header,{
      tags:["RIFF","WAVE","fmt ","data"],format:1,channels:2,rate,byteRate:rate*4,
      align:4,bits:16,riffSize:size-8,dataSize:size-44
    });
    assert.equal((size-44)/4, Math.round(duration*rate));
    assert.ok(duration>0 && Math.abs(elapsed-duration)<.24, "duration must track the audio clock");
    console.log(label,{rate,duration,elapsed,peaks});
    return peaks;
  }

  // Hold real audio initialization at a known point. No reliance on decode speed.
  await run(`window.readyAudio=ensureAudio;
    window.pendingAudio=new Promise(resolve=>window.releaseAudio=resolve);
    ensureAudio=async()=>{await pendingAudio;return readyAudio()};
    recordBtn.click();recordBtn.click();releaseAudio();`);
  await wait(100);
  await stopped();
  await run(`window.pendingAudio=new Promise(resolve=>window.releaseAudio=resolve);
    window.aborted=startRecording();void 0`);
  assert.ok(await run("!!recordPending && recordBtn.getAttribute('aria-busy')==='true' && !isRecording"));
  assert.ok(await run("drumImportBtn.click();!drumImport.open && !dialogModal.hidden"));
  await run("dialogConfirmBtn.click();stopRecording();releaseAudio();aborted");
  await stopped();
  const dedup=await run(`ensureAudio=readyAudio;
    Promise.all([startRecording(),startRecording()]).then(()=>{
      const graph=capture.graph();stopRecording();return graph
    })`);
  assert.deepEqual(dedup,active);
  assert.equal(await run("capture.count()"),0,"zero buffers must not trigger a download");
  await stopped();

  let start=await begin();
  assert.equal(await run("isPlaying"),false,"recording does not start playback");
  await run("setBpm(110);playBtn.click()");
  await until("isPlaying && lastDrawnStep>=3 && lastDrawnStep<=7");
  await run("audioCtx.suspend()");
  await wait(80);
  const snapshot="({step:lastDrawnStep,time:audioCtx.currentTime,recording:isRecording,timer:lastRecordSeconds})";
  const paused=await run(snapshot);
  await wait(1050);
  assert.deepEqual(await run(snapshot),paused,"audio clock, playback and recording timer must pause together");
  await run("audioCtx.resume()");
  await until("lastDrawnStep!=="+paused.step);
  const resumed=await run(snapshot);
  const moved=(resumed.step-paused.step+16)%16;
  assert.ok(paused.recording && resumed.recording);
  assert.ok(moved>=1 && moved<=1+Math.ceil((resumed.time-paused.time)*110/15),
    "resume must continue from the previous step");
  console.log("Suspend and resume",{paused,resumed});
  await until("isPlaying && lastRecordSeconds>=1 && recordedBuffersL.length>=8");
  const first=await finish("Sequencer",start);
  assert.ok(first.every(x=>Math.abs(x)>.001));
  const cursor=await run("lastDrawnStep");
  await until("isPlaying && lastDrawnStep!=="+cursor);
  start=await begin();
  await until("recordedBuffersL.length>=7");
  await run("playBtn.click()");
  assert.ok(await run("!isPlaying && isRecording && !schedulerTimer && !notesInQueue.length"));
  await wait(200);
  assert.ok((await finish("Stop transport while recording",start)).every(x=>Math.abs(x)>.001));

  start=await begin();
  await until("recordedBuffersL.length>=4");
  assert.deepEqual(await finish("Silence after playback",start),[0,0],"previous takes cannot leak");

  // Short, asymmetric PCM test signal to detect swapped channels and incorrect scaling.
  await run(`window.encoderCalls=0;
    window.lamejs={Mp3Encoder:class {constructor(){encoderCalls++;throw Error("encoder unavailable")}}}`);
  start=await begin();
  await run(`(() => {
    const buf=audioCtx.createBuffer(2,Math.round(audioCtx.sampleRate*.15),audioCtx.sampleRate);
    buf.getChannelData(0).fill(.25);buf.getChannelData(1).fill(-.5);
    const source=audioCtx.createBufferSource();
    source.buffer=buf;source.connect(masterOut);
    source.onended=()=>source.disconnect();
    source.start(audioCtx.currentTime+.06);
  })()`);
  await until("recordedBuffersL.length>=5");
  const [left,right]=await finish("Failed MP3 encoder falls back to stereo WAV",start);
  assert.equal(await run("encoderCalls"),1);
  assert.ok(Math.abs(left-.25)<.0001 && Math.abs(right+.5)<.0001);
  await run("delete window.lamejs");
  await until("capture.released()");
  console.log("Recording cancellation, routing, cleanup, timer and WAV export passed");
}).catch(error=>{console.error(error);process.exitCode=1});
