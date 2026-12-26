// node tools/check-import.cjs — generated PCM in a temporary Chrome profile.
const assert = require("node:assert/strict");
const {withBrowser} = require("./browser.cjs");
const path = require("node:path");
const {pathToFileURL} = require("node:url");

function installFixtures() {
  // Two isolated low-frequency attacks, one outside the first scheduler window.
  function clip(seconds = 4, attacks = [0, 2], name = "test.wav") {
    const rate = 8000, size = seconds * rate * 2;
    const bytes = new ArrayBuffer(44 + size), view = new DataView(bytes);
    const tag = (at, text) => [...text].forEach((c, i) => view.setUint8(at+i, c.charCodeAt(0)));
    tag(0, "RIFF");
    view.setUint32(4, size+36, true);
    tag(8, "WAVEfmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, rate, true);
    view.setUint32(28, rate*2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    tag(36, "data");
    view.setUint32(40, size, true);
    for (const time of attacks) {
      const start = 44 + Math.round(time*rate)*2;
      for (let k=0; k<rate*.2; k++) {
        const t = k/rate;
        view.setInt16(start+k*2, 24000*Math.sin(2*Math.PI*58*t)*Math.exp(-24*t), true);
      }
    }
    return new File([bytes], name, {type:"audio/wav"});
  }
  const drop = file => drumImport.ondrop({preventDefault(){}, dataTransfer:{files:[file]}});
  const edit = (input, value) => {
    input.value = value;
    input.dispatchEvent(new Event("input"));
    input.dispatchEvent(new Event("change"));
  };
  async function kitClip(name) {
    const rate = 22050;
    const decoder = new OfflineAudioContext(1,1,rate);
    const pcm = new Float32Array(4*rate);
    const grid = [[0,6,8],[4,12],[0,2,4,6,8,10,12,14]];
    for (const [lane,key] of ["Kick","Snare","Hi-Hat"].entries()) {
      const kit = kits[name];
      const sound = await decodeSample(kit.samples[key][0],decoder);
      const wave = drumAnalysisChannels(sound).mono;
      for (let bar=0; bar<2; bar++) for (const step of grid[lane]) {
        const start = Math.round((bar*16+step)*rate/8);
        const level = .32 * drumVoiceGain(kit,key,0);
        for (let i=0; i<wave.length && i+start<pcm.length; i++) pcm[i+start] += wave[i]*level;
      }
    }
    return new File([encodeWav(pcm,null,rate)], "unlabelled.wav", {type:"audio/wav"});
  }
  window.fixture = {clip, drop, edit, kitClip};
}

withBrowser(async ({run, until, wait, open, size, warnings}) => {
  const url = process.argv.includes("--standalone")
    ? pathToFileURL(path.resolve(__dirname,"../../../FourFour.html")).href : undefined;
  await open({url});
  await run("(" + installFixtures + ")()");
  for (const mode of ["pad", "metro"]) {
    await run("switchView('" + mode + "'); drumImportBtn.click()");
    assert.equal(await run("drumImport.open"), false, mode + " must not open the importer");
  }
  await run("switchView('seq'); drumImportBtn.click()");
  const status = key => until("diStatus.textContent === t('" + key + "')");
  const ready = "!diEditor.hidden && !diApply.disabled && diBanks.childElementCount > 0";

  await run("fixture.drop(new File([], 'empty.wav'))");
  await status("diDecode");
  await run("fixture.drop({size:64*1024*1024+1})");
  await status("diLimit");
  await run("fixture.drop(fixture.clip(301, []))");
  await status("diLimit");
  await run(`{
    const long = fixture.clip(360, []);
    long.arrayBuffer = () => { throw Error("Unexpected PCM allocation"); };
    fixture.drop(long);
  }`);
  await status("diLimit");
  assert.ok(await run("!diChoose.hidden && !diChoose.disabled && diEditor.hidden"));
  console.log("File limits, metadata and decode failure recovery OK");

  await run("fixture.drop(fixture.clip())");
  await until(ready);
  assert.ok(await run("diKit.value==='auto' && diKitInfo.textContent===t('diKitFallback')"));
  await run("fixture.edit(diStart, 0); fixture.edit(diBpm, 120); fixture.edit(diName, 'Rock')");
  assert.ok(await run("diApply.disabled && diStatus.textContent===t('diDuplicate')"));
  await run("fixture.edit(diName, 'local edit'); diBanks.lastElementChild.click()");
  const snapshot = "[diName.value, diBarName.textContent, diHits.textContent, diBanks.childElementCount]";
  const before = await run(snapshot);
  assert.equal(before[3], 2);
  await run("fixture.drop(new File(['bad'], 'invalid.wav'))");
  await status("diDecode");
  assert.ok(await run(ready));
  assert.deepEqual(await run(snapshot), before);
  await run(`{
    const NativeWorker = Worker;
    window.Worker = class {
      constructor(){ window.Worker = NativeWorker; }
      postMessage(){ queueMicrotask(()=>this.onmessageerror()); }
      terminate(){}
    };
    fixture.drop(fixture.clip());
  }`);
  await status("diError");
  assert.ok(await run(ready));
  assert.deepEqual(await run(snapshot), before);
  console.log("Duplicate names, invalid replacement and worker failure preserve the edit");

  await run(`{
    const file = fixture.clip(3, [], "pending.wav");
    const bytes = file.arrayBuffer();
    file.arrayBuffer = () => new Promise(resolve => fixture.finish = () => resolve(bytes));
    fixture.drop(file);
  }`);
  await until("!!fixture.finish");
  await run("diClose.click()");
  await until("!drumImport.open && !diChoose.disabled && !diBanks.childElementCount");
  await run("drumImportBtn.click(); fixture.drop(fixture.clip()); fixture.finish()");
  await until(ready);
  assert.equal(await run("diFilename.textContent"), "test.wav");
  await run("fixture.edit(diStart, 0); fixture.edit(diBpm, 120); ensureAudio()");
  await run(`{
    const create = audioCtx.createBufferSource;
    fixture.calls = 0;
    audioCtx.createBufferSource = () => {
      if (++fixture.calls > 1) throw Error("Simulated later audio failure");
      return create.call(audioCtx);
    };
    diPreview.click();
  }`);
  await status("diListenError");
  await wait(350);
  assert.deepEqual(await run("[fixture.calls, diPlay.ariaPressed, diCursor.hidden]"), [2, "false", true]);
  await run("delete audioCtx.createBufferSource; diOriginal.click()");
  await until("!diCursor.hidden && diPlay.ariaPressed==='true'");
  assert.equal(await run("diStatus.textContent"), "");
  await run("diPlay.click()");
  assert.ok(await run("diCursor.hidden && diPlay.ariaPressed==='false'"));
  console.log("Stale reads, late scheduler failure, stop and retry OK");

  await run("diClose.click()");
  await until("!drumImport.open && !diBanks.childElementCount");
  await run("selectChannel(instruments.indexOf('Kick'), 'Snare')");
  await run("saveCurrentRhythm('custom routing')");
  const voice = "getActiveChannel(instruments.indexOf('Kick')).key";
  assert.equal(await run(voice), "Snare");
  await run("drumImportBtn.click(); fixture.drop(fixture.clip(4, [0, 2], 'default kick.wav'))");
  await until(ready);
  await run(`{
    fixture.edit(diStart, 0);
    fixture.edit(diBpm, 120);
    const start = AudioBufferSourceNode.prototype.start;
    fixture.restore = () => { AudioBufferSourceNode.prototype.start = start; };
    fixture.played = [];
    AudioBufferSourceNode.prototype.start = function(...args) {
      fixture.played.push(this.buffer === sampleBuffers.Kick?.[0] ? "Kick" : "other");
      return start.apply(this, args);
    };
    diPreview.click();
  }`);
  await until("fixture.played.length || diStatus.textContent");
  assert.deepEqual(await run("fixture.played"), ["Kick"]);
  assert.equal(await run(voice), "Snare", "preview must not edit the previous song");
  await run("diApply.click()");
  await until("!drumImport.open && currentRhythm==='default kick' && !isLoadingAudio");
  assert.equal(await run(voice), "Kick");
  await run("fixture.played.length=0; start()");
  await until("fixture.played.length");
  assert.deepEqual(await run("fixture.played"), ["Kick"]);
  await run("stop(); fixture.restore(); selectRhythm('custom routing')");
  assert.equal(await run(voice), "Snare");
  await run("loadCustomPatterns(); selectRhythm('default kick')");
  assert.equal(await run(voice), "Kick");
  console.log("Preview, import and reload use the same kit default; previous routing retained");

  // Reopen before the old native dialog's asynchronous close event fires.
  await run("drumImportBtn.click(); diClose.click(); drumImportBtn.click();" +
    "fixture.drop(fixture.clip(300, Array.from({length:150},(_,i)=>2*i), 'full.wav'))");
  await until("!diEditor.hidden || !diChoose.disabled");
  assert.ok(await run(ready + " && diFilename.textContent==='full.wav'"), await run("diStatus.textContent"));
  await run("fixture.edit(diStart, 0); fixture.edit(diBpm, 120); diBanks.lastElementChild.click()");
  assert.deepEqual(await run("[diBanks.childElementCount, diTime.textContent, diHits.textContent===t('diHits',{n:150})]"),
    [150, "4:58.00 – 5:00.00", true]);
  await run("diCompare.click()");
  await until("!diCursor.hidden");
  assert.ok(await run("parseFloat(diCursor.style.left)>99"));
  console.log("300 s WAV, all 150 attacks and playback from final bar OK");

  await run(`{
    const setItem = Storage.prototype.setItem, confirm = window.confirm;
    fixture.restoreStorage = () => { Storage.prototype.setItem = setItem; window.confirm = confirm; };
    fixture.before = localStorage.getItem(CUSTOM_PATTERN_KEY);
    Storage.prototype.setItem = function(key, value) {
      if (key === CUSTOM_PATTERN_KEY) throw new DOMException("Simulated quota", "QuotaExceededError");
      return setItem.call(this, key, value);
    };
    window.confirm = message => { fixture.prompt = message; return false; };
    diApply.click();
  }`);
  await until("fixture.prompt===t('diStorage') && drumImport.open && !diEditor.hidden");
  assert.ok(await run("diCursor.hidden && diPlay.ariaPressed==='false' && !isCustomRhythm('full')"));
  assert.ok(await run("currentRhythm==='default kick' && localStorage.getItem(CUSTOM_PATTERN_KEY)===fixture.before"));
  await run("window.confirm = () => true; diApply.click()");
  await until("!drumImport.open && currentRhythm==='full' && !rhythmStorageNotice.hidden");
  assert.ok(await run("isCustomRhythm('full') && localStorage.getItem(CUSTOM_PATTERN_KEY)===fixture.before"));
  await run("fixture.restoreStorage(); saveCurrentRhythm('full')");
  assert.ok(await run("rhythmStorageNotice.hidden && !!JSON.parse(localStorage.getItem(CUSTOM_PATTERN_KEY)).full"));
  assert.deepEqual(warnings, []);
  console.log("Storage failure: cancel, temporary import and persistent retry OK");
  if (await run("!!navigator.locks?.request")) {
    await run("drumImportBtn.click(); fixture.drop(fixture.clip(2,[0],'cancelled.wav'))");
    await until(ready);
    await run(`void navigator.locks.request(CUSTOM_PATTERN_KEY, () => new Promise(resolve => {
      fixture.releaseLock = resolve;
    }))`);
    await until("!!fixture.releaseLock");
    await run("diApply.click(); drumImport.close(); fixture.releaseLock(); withRhythmLock(CUSTOM_PATTERN_KEY, () => {})");
    assert.ok(await run(`currentRhythm==='full' && !isCustomRhythm('cancelled')
      && !JSON.parse(localStorage.getItem(CUSTOM_PATTERN_KEY)).cancelled`));
    console.log("Closing an import while waiting for another writer cancels the save");
  }

  await run("selectRhythm('custom routing')");
  await run(`(async () => {
    await ensureAudio();
    fixture.oldSong = JSON.stringify(customPatterns["custom routing"]);
    fixture.oldBuffers = sampleBuffers;
    fixture.mix = await fixture.kitClip("Vinyl");
    fixture.decode = decodeSample;
    fixture.requests = [];
    decodeSample = (url,ctx,signal) => signal && ctx instanceof OfflineAudioContext
      ? new Promise((resolve,reject) => fixture.requests.push({signal,reject}))
      : fixture.decode(url,ctx,signal);
    drumImportBtn.click();
    fixture.drop(fixture.mix);
  })()`);
  await until("fixture.requests.length===3 && diApply.disabled && diPreview.disabled");
  assert.ok(await run("!diOriginal.disabled && !diKit.disabled"));
  await run("fixture.edit(diKit,'keep')");
  assert.ok(await run(ready+" && fixture.requests.every(r=>r.signal.aborted)"));
  await run("fixture.edit(diKit,'auto')");
  await until("fixture.requests.length===6");
  await run("diClose.click()");
  await until("fixture.requests.every(r=>r.signal.aborted)");
  await run(`fixture.requests.forEach(r=>r.reject(Error("Late kit response")));
    decodeSample = async () => { throw Error("Unavailable kit"); };
    drumImportBtn.click(); fixture.drop(fixture.mix)`);
  await until(ready);
  assert.ok(await run("diKitInfo.textContent===t('diKitFallback') && currentKit==='Acoustic'"));
  assert.ok(await run("diKitChoices.hidden"));
  await run("decodeSample = fixture.decode");
  console.log("Manual override, close during comparison and unavailable samples keep the current kit");

  // All input files have the same name and grid, only the actual PCM changes.
  const names = await run("BUILTIN_KIT_NAMES.filter(name=>name!=='Latin')");
  for (const name of names) {
    await run("fixture.kitClip(" + JSON.stringify(name) + ").then(fixture.drop)");
    await until(ready);
    assert.ok(await run(`diKit.value==='auto' && diKitInfo.textContent!==t('diKitFallback')
      && diKit.options[0].text===t("diKitAuto",{name:kitDisplayName(${JSON.stringify(name)})})`), name);
    assert.equal(await run("!diKitChoices.hidden && diKitChoices.children[0].dataset.kit"),name);
  }
  console.log("Kit recognition from unlabelled PCM for", names.join(", "));

  for (const lang of ["en","zh"]) {
    await run("setLanguage('"+lang+"')");
    for (const width of [330,390,721,768,1024,1366]) {
      await size(width,820);
      await wait(75);
      assert.ok(await run(`drumImport.scrollWidth <= drumImport.clientWidth + 1 && !diKitChoices.hidden
        && [...diKitChoices.children].every(b=>b.offsetWidth>0 && b.scrollWidth<=b.clientWidth+1)`),lang+" "+width);
    }
  }
  await size(1440,900);
  await run("fixture.drop(fixture.mix)");
  await until(ready);
  await run("fixture.edit(diLevel0,0); fixture.edit(diLevel1,0)");
  assert.ok(await run("diKitInfo.textContent===t('diKitFallback') && diKitChoices.hidden"));
  await run("fixture.edit(diLevel0,50); fixture.edit(diLevel1,50)");
  assert.ok(await run("diKit.options[0].text===t('diKitAuto',{name:kitDisplayName('Vinyl')})"));
  await run("diBanks.children[1].click(); diKitChoices.children[1].click()");
  await until("!diCursor.hidden");
  assert.ok(await run("diKit.value==='kit:'+diKitChoices.children[1].dataset.kit && diPreview.ariaPressed==='true'"));
  await run("diKitChoices.children[0].click()");
  await until("!diCursor.hidden");
  assert.ok(await run("diKit.value==='kit:Vinyl' && diKitChoices.children[0].ariaPressed==='true' && currentKit==='Acoustic'"));
  await run("diKitChoices.children[0].click()");
  assert.ok(await run("diPlay.ariaPressed==='false' && diBanks.children[1].ariaPressed==='true'"));
  await run("diHome.click(); fixture.edit(diKit,'auto')");

  // Capture actual buffers routed to Web Audio. Check the audio and level of
  // each of the three voices against the kit loaded by the sequencer later.
  await run(`{
    const connect = AudioBufferSourceNode.prototype.connect;
    fixture.voices = [];
    fixture.restore = () => { AudioBufferSourceNode.prototype.connect = connect; };
    AudioBufferSourceNode.prototype.connect = function(gain, ...args) {
      fixture.voices.push({sound:this.buffer,level:gain.gain.value});
      return connect.call(this,gain,...args);
    };
    fixture.sameVoices = name => ["Kick","Snare","Hi-Hat"].every(key => {
      const expected = sampleBuffers[key][0], pcm = expected.getChannelData(0);
      return fixture.voices.some(({sound,level}) => sound.length===expected.length &&
        sound.sampleRate===expected.sampleRate && sound.numberOfChannels===expected.numberOfChannels &&
        Math.abs(level-.8*drumVoiceGain(kits[name],key,0))<.00001 &&
        sound.getChannelData(0).every((v,i)=>v===pcm[i]));
    });
    diPreview.click();
  }`);
  await until("fixture.voices.length>=3");
  assert.ok(await run("currentKit==='Acoustic' && sampleBuffers===fixture.oldBuffers && diPlay.ariaPressed==='true'"));
  await run("fixture.edit(diKit,'kit:Latin'); fixture.voices.length=0");
  assert.ok(await run("diPlay.ariaPressed==='false' && diCursor.hidden && !diApply.disabled"));
  await run("diPreview.click()");
  await until("fixture.voices.length>=3");
  assert.ok(await run("currentKit==='Acoustic' && sampleBuffers===fixture.oldBuffers && "+voice+"==='Snare'"));
  await run("fixture.edit(diName,'Manual kit'); diApply.click()");
  await until("!drumImport.open && currentRhythm==='Manual kit' && !isLoadingAudio");
  assert.ok(await run("currentKit==='Latin' && customPatterns['Manual kit'].kit==='Latin' && fixture.sameVoices('Latin')"));
  await run("drumImportBtn.click(); fixture.drop(fixture.mix)");
  await until(ready);
  await run("fixture.voices.length=0; diPreview.click()");
  await until("fixture.voices.length>=3");
  await run("fixture.edit(diName,'Auto kit'); diApply.click()");
  await until("!drumImport.open && currentRhythm==='Auto kit' && !isLoadingAudio");
  assert.ok(await run("currentKit==='Vinyl' && fixture.sameVoices('Vinyl')"));
  await run("fixture.restore(); loadCustomPatterns(); selectRhythm('custom routing')");
  assert.ok(await run("currentKit==='Acoustic' && "+voice+"==='Snare' && JSON.stringify(customPatterns['custom routing'])===fixture.oldSong"));
  assert.deepEqual(await run("[customPatterns['Manual kit'].kit, customPatterns['Auto kit'].kit]"), ["Latin","Vinyl"]);
  assert.deepEqual(warnings, []);
  console.log("Manual and automatic kit previews match the imported voices and leave the previous song intact");
}).catch(error => { console.error(error); process.exitCode = 1; });
