// node tools/check-samples.cjs [--standalone]  (Node 22+, Chrome with a disposable profile)
const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { withBrowser } = require("./browser.cjs");
const entry = process.argv.includes("--standalone")
  ? {url:pathToFileURL(path.resolve(__dirname,"../../../FourFour.html")).href} : {};

withBrowser(async ({open,run,until,warnings}) => {
  const issues = [];
  function check(ok,description,state) {
    if (ok) return;
    issues.push(description);
    console.error(description,state);
  }
  async function load() {
    await open(entry);
    await run(`(async()=>{
      await userSamplesReadyPromise;
      setKit("Acoustic");
      await ensureAudio();
      window.changeValue=(el,value)=>{
        el.value=value;
        el.dispatchEvent(new Event("change",{bubbles:true}));
      };
      window.sampleRow=()=>smLibrary.querySelector(".sm-item[data-sample-id]");
      window.uploadPulse=()=>{
        const data=new Float32Array(4410);
        for(let i=0;i<48;i++) data[1100+i]=.8*Math.sin(i*Math.PI/48);
        const dt=new DataTransfer();
        dt.items.add(new File([encodeWav(data,null,44100)],"pulse.wav",{type:"audio/wav"}));
        smFileInput.files=dt.files;
        smFileInput.dispatchEvent(new Event("change",{bubbles:true}));
      };
    })()`);
  }
  async function upload() {
    await run("uploadPulse()");
    await until("userSampleLib.length===1 && !!sampleRow() && smIsDirty()");
    return run("userSampleLib[0].id");
  }
  async function playPulse(label) {
    await until("!isLoadingAudio");
    const result = await run(`(async()=>{
      await ensureAudio();
      const meter=audioCtx.createAnalyser();
      meter.fftSize=32768;
      masterOut.connect(meter);
      const src=playInstrument("Kick",null,1,"Kick");
      await new Promise(resolve=>setTimeout(resolve,200));
      const data=new Float32Array(meter.fftSize);
      meter.getFloatTimeDomainData(data);
      masterOut.disconnect(meter);
      return [src?.buffer.duration,data.reduce((p,v)=>Math.max(p,Math.abs(v)),0)];
    })()`);
    console.log(label,result);
    assert.ok(Math.abs(result[0]-.1)<.001 && result[1]>.02,label+" did not play uploaded PCM");
  }

  await load();
  const initial = await run("kits.Acoustic.samples.Kick.slice()");
  await run(`sampleManagerBtn.click();smCloneKitBtn.click();
    smKitEditor.querySelector(".sm-inline-select").value="Acoustic";
    smKitEditor.querySelector(".sm-inline-input").value="Test Kit";
    smKitEditor.querySelector(".sm-inline-form .ok").click()`);
  const draft = await upload();
  await run('changeValue(sampleRow().querySelector(".sm-cat"),"Kick")');
  const target = await run(`[smKitSelect.value,smKitEditor.querySelector(".sm-kit-name-input").value,
    kits["Test Kit"].samples.Kick.at(-1),kits.Acoustic.samples.Kick.includes(userSampleLib[0].id)]`);
  check(target[0]==="Test Kit" && target[1]==="Test Kit" && target[2]===draft && !target[3],
    "Assigning to the selected clone modified the active kit",target);
  const builtin = await run(`(()=>{
    const row=[...smLibrary.querySelectorAll(".sm-item.builtin")].find(el=>!el.querySelector(".sm-cat").value);
    const url=row.dataset.sampleUrl;
    changeValue(row.querySelector(".sm-cat"),"Kick");
    return [smKitSelect.value,kits["Test Kit"].samples.Kick.includes(url),kits.Acoustic.samples.Kick.includes(url)];
  })()`);
  assert.deepEqual(builtin,["Test Kit",true,false],"Built-in sample was assigned to the wrong kit");
  assert.equal(await run("JSON.parse(localStorage.getItem(USER_SAMPLE_KEY)).library.length"),0);
  await run("smRevertBtn.click()");
  await until("!smIsDirty() && !userSampleLib.length");
  assert.equal(await run(`idbGetBlob("${draft}").then(Boolean)`),false);
  assert.ok(await run('!kits["Test Kit"] && currentKit==="Acoustic"'));
  assert.deepEqual(await run("kits.Acoustic.samples.Kick"),initial);

  const failed = await run(`(async()=>{
    const put=idbPutBlob;
    idbPutBlob=async()=>{throw new DOMException("Test storage full","QuotaExceededError")};
    try { await smAddFiles([new File([encodeWav(new Float32Array(4410),null,44100)],"full.wav",{type:"audio/wav"})]); }
    finally { idbPutBlob=put; }
    return [userSampleLib.length,smIsDirty(),smStatus.classList.contains("err"),smSaveBtn.disabled];
  })()`);
  assert.deepEqual(failed,[0,false,true,true],"Failed upload entered the library");

  const busy = await run(`(async()=>{
    const put=idbPutBlob;
    let release;
    idbPutBlob=async(...args)=>{await new Promise(resolve=>release=resolve);return put(...args)};
    try {
      const task=smAddFiles([new File([encodeWav(new Float32Array(4410),null,44100)],"race.wav",{type:"audio/wav"})]);
      const active=smBackBtn.disabled && smSaveBtn.disabled && fullscreenSampleManager.inert;
      smBackBtn.click(); smSaveBtn.click();
      release();
      await task;
      const id=userSampleLib[0].id;
      const result=[active,!fullscreenSampleManager.hidden,smIsDirty(),JSON.parse(localStorage.getItem(USER_SAMPLE_KEY)).library.length===0];
      await restoreSmSnapshot();
      result.push(!await idbGetBlob(id));
      return result;
    } finally { idbPutBlob=put; }
  })()`);
  assert.ok(busy.every(Boolean),"Closing or saving during upload orphaned a sample");

  const saved = await upload();
  await run(`changeValue(sampleRow().querySelector(".sm-cat"),"Kick");
    changeValue(sampleRow().querySelector(".sm-layer"),"0");smSaveBtn.click()`);
  await until("!smIsDirty()");
  assert.deepEqual(await run("JSON.parse(localStorage.getItem(KIT_STORAGE_KEY)).kits.Acoustic.samples.Kick"),[saved,...initial]);
  assert.equal(await run("JSON.parse(localStorage.getItem(USER_SAMPLE_KEY)).library[0].id"),saved);
  assert.ok(await run(`idbGetBlob("${saved}").then(Boolean)`));
  await run('sampleRow().querySelector(".danger").click();dialogConfirmBtn.click()');
  await until("smIsDirty() && !userSampleLib.length");
  assert.ok(await run(`idbGetBlob("${saved}").then(Boolean)`));
  await run("smBackBtn.click(); dialogCancelBtn.click()");
  await until("fullscreenSampleManager.hidden");
  assert.deepEqual(await run("kits.Acoustic.samples.Kick"),[saved,...initial]);
  await playPulse("Discarded deletion");
  await load();
  assert.ok(await run('!userSampleLib[0].missing && userSampleLib[0].url.startsWith("blob:")'));
  await playPulse("Reloaded from IndexedDB");

  const preview=await run(`(async()=>{
    sampleManagerBtn.click();
    const decode=decodeSample, oldStart=AudioBufferSourceNode.prototype.start;
    let resume,ready,starts=0;
    const pending=new Promise(resolve=>ready=resolve);
    decodeSample=async url=>{if(url.startsWith("blob:")){ready();await new Promise(resolve=>resume=resolve);}return decode(url);};
    AudioBufferSourceNode.prototype.start=function(...args){starts++;return oldStart.apply(this,args)};
    try {
      const task=toggleUserPreview(userSampleLib[0],sampleRow().querySelector(".sm-play"));
      await pending;
      decodeSample=decode;
      smBackBtn.click();
      resume();
      await task;
      return [starts,!!userPreviewSrc,currentPreviewId];
    } finally { decodeSample=decode; AudioBufferSourceNode.prototype.start=oldStart; }
  })()`);
  check(preview[0]===0 && !preview[1] && !preview[2],"A delayed preview started after closing the manager",preview);
  await until("fullscreenSampleManager.hidden && !isLoadingAudio");

  await run('selectChannel(7,"Snare")');
  await run('sampleManagerBtn.click(); smKitEditor.querySelector(".sm-kit-editor-toolbar .danger").click();dialogConfirmBtn.click()');
  await until("smIsDirty() && !kits.Acoustic");
  await run("smBackBtn.click();dialogCancelBtn.click()");
  await until("fullscreenSampleManager.hidden && !isLoadingAudio");
  const reverted = await run("[currentKit,getActiveChannel(7).key,kitChannelAssignments]");
  check(reverted[0]==="Acoustic" && reverted[1]==="Snare","Discarding a kit deletion lost the selected channel",reverted);
  await run('selectChannel(7,"Kick")');
  await playPulse("Restored kit");

  // Force a quota failure in this disposable profile only. Neither the durable
  // metadata nor its sample bytes should be lost, and Save must remain available.
  await run(`sampleManagerBtn.click(); sampleRow().querySelector(".danger").click(); dialogConfirmBtn.click()`);
  await until("smIsDirty() && !userSampleLib.length");
  const quota = await run(`(async()=>{
    const old=Storage.prototype.setItem;
    const before=[localStorage.getItem(KIT_STORAGE_KEY),localStorage.getItem(USER_SAMPLE_KEY)];
    Storage.prototype.setItem=function(key,value){
      if(key===USER_SAMPLE_KEY) throw new DOMException("Test storage full","QuotaExceededError");
      return old.call(this,key,value);
    };
    try {
      const closing=requestCloseSampleManager();
      dialogConfirmBtn.click();
      await closing;
    }
    finally { Storage.prototype.setItem=old; }
    return [smIsDirty(),!smSaveBtn.disabled,!!(await idbGetBlob("${saved}")),
      localStorage.getItem(KIT_STORAGE_KEY)===before[0],
      localStorage.getItem(USER_SAMPLE_KEY)===before[1],!fullscreenSampleManager.hidden,smStatus.textContent];
  })()`);
  check(quota.slice(0,6).every(Boolean),"Quota failure committed partial state or deleted the saved blob",quota);
  if (quota[0]) {
    await run("smBackBtn.click();dialogConfirmBtn.click()");
    await until("fullscreenSampleManager.hidden && !isLoadingAudio");
    assert.equal(await run(`idbGetBlob("${saved}").then(Boolean)`),false);
    await load();
    assert.deepEqual(await run("kits.Acoustic.samples.Kick"),initial);
    assert.ok(await run("!userSampleLib.length && Math.abs(sampleBuffers.Kick[0].duration-.1)>.01"));
  }
  assert.deepEqual(warnings,[]);
  assert.deepEqual(issues,[]);
  console.log("Verified sample-manager assignment, save, rollback, upload and quota failures, preview cancellation, cache refresh and durable deletion");
}).catch(error => { console.error(error); process.exitCode=1; });
