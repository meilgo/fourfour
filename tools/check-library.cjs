// Real DOM, Web Audio and localStorage in an isolated Chrome profile.
const {withBrowser} = require("./browser.cjs");
const assert = require("node:assert/strict");

withBrowser(async ({run, open, until, warnings}) => {
  await open({});
  const stored = key => run(`JSON.parse(localStorage.getItem(CUSTOM_PATTERN_KEY))[${JSON.stringify(key)}]`);
  const select = name => run("selectRhythm(" + JSON.stringify(name) + ")");
  const save = name => run("saveCurrentRhythm(" + JSON.stringify(name) + ")");
  const names = () => run("Object.keys(customPatterns).sort()");
  const grid = "JSON.stringify({bankStates,sequence,bpm,currentKit})";
  await run("selectRhythm(CUSTOM_BLANK_NAME)");
  assert.ok(await save("Target"));
  const target = await stored("Target");
  await select("Rock");
  await run(`window.originalAudio = ensureAudio;
    ensureAudio = () => new Promise(resolve => { window.releaseAudio = resolve });
    pads[0][0].click()`);
  assert.equal(await run("bankStates[0][0][0]"),1,"an edit must be synchronous");
  await select("Target");
  await run("ensureAudio=originalAudio; releaseAudio()");
  assert.equal(await run("bankStates[0][0][0]"),0);
  assert.deepEqual(await stored("Target"),target);
  console.log("Cold edit cannot leak to a different rhythm");

  await select("Rock");
  await run("setBank(1)");
  await select("Techno");
  await run("ensureAudio()");
  assert.equal(await run("getActiveChannel(4,0).key"),"Conga");
  assert.ok(await run("bankStates[0][4].some(layer=>layer>1)"));
  await run("setBank(1);selectChannel(4,'Snare')");
  await run("pads[4][1].click();pads[4][1].click();setSlotBank(1,1);setBank(1,sequence[1]);pads[4][1].click()");
  const voice = await run(grid);
  assert.ok(await save("Voice"));
  assert.deepEqual((await stored("Voice")).channels,{"0":{"4":"Conga"},"1":{"4":"Snare"}});
  await select("Rock");
  await run("loadCustomPatterns()");
  await select("Voice");
  assert.equal(await run(grid),voice);
  assert.equal(await run("getActiveChannel(4,0).key"),"Conga");
  assert.equal(await run("getActiveChannel(4,1).key"),"Snare");
  assert.equal(await run("currentBank===1 && editingSlot===sequence[1] && layerAt(1,4,1)===0"),true);
  await run("setBank(0);selectChannel(4,'Rim')");
  assert.equal(await run("bankStates[1][4][1]"),2);
  await select("Target");
  await select("Voice");
  assert.equal(await run("getActiveChannel(4,0).key"),"Rim");
  assert.ok(await run("sequence[1].changes[65]===0 && bankStates[1][4][1]===2"));
  console.log("Per-bank voices, layer limits, leading rest and explicit local mute passed");

  await run("topBpmValue.value=157;topBpmValue.dispatchEvent(new Event('change'))");
  await run("withRhythmLock(CUSTOM_PATTERN_KEY, () => {})");
  assert.equal((await stored("Voice")).bpm,157);
  await run("document.querySelector('#sampleChips [data-kit=Vinyl]').click()");
  await until("!isLoadingAudio && JSON.parse(localStorage.getItem(CUSTOM_PATTERN_KEY)).Voice.kit==='Vinyl'");
  assert.equal((await stored("Voice")).kit,"Vinyl");
  await select("Rock");
  await select("Voice");
  assert.ok(await run("currentKit==='Vinyl' && bpm===157"));
  await select("Rock Drive");
  await run("setBank(1);ensureAudio()");
  await run("start()");
  await until("isPlaying");
  await run("restartBtn.click()");
  assert.ok(await run("currentBank===1 && !seqPlayArrangement"));
  await run("stop()");
  console.log("BPM, kit and restart scope passed");

  await select("House");
  await select("Techno");
  assert.ok(await run("sampleBuffers.Conga?.[1] && sampleBuffers.Rim?.[0]"), "same-kit alternate and default");
  await run("selectRhythm(CUSTOM_BLANK_NAME)");
  await run("pads[0][1].click();document.querySelector('[data-rhythm=Rock]').click()");
  await until("currentRhythm==='Rock' && !isLoadingAudio");
  assert.ok(await run("!draftSaved.hidden && customPatterns[t('newRhythm')+' 1'].banks[0][0][0][0]===1"));
  console.log("Switching from an edited preset saves the draft");

  // The scheduler queues the next bar before the listener hears it. A second
  // occurrence of the same bank swaps kick for snare using two local edits.
  await run(`(async () => {
    await selectRhythm(CUSTOM_BLANK_NAME);
    setKit("Acoustic");await ensureAudio();
    bankStates[0][7][0]=1;
    sequence = [{bank:0,repeat:1},{bank:0,repeat:999,changes:{112:0,96:1}},{bank:1,repeat:1}];
    bankStates[1][3][0]=1;
    setBpm(180);onBankingChanged();
    dpArrangePlayBtn.click();
  })()`);
  await until("isPlaying && notesInQueue.some(n=>n.songEntry?.slotIdx===1)");
  assert.deepEqual(await run(`[sequence.indexOf(editingSlot),layerAt(0,7,0),songSeek.value,
    [...activeSources].some(src=>src.buffer===sampleBuffers.Snare[0])]`),[0,1,"1",true]);
  await until("sequence.indexOf(editingSlot)===1");
  assert.deepEqual(await run("[layerAt(0,7,0),layerAt(0,6,0),songSeek.value]"),[0,1,"2"]);
  await run("window.oldNotes=[...activeSources];songSeek.value='1000';songSeek.oninput()");
  assert.ok(await run("!oldNotes.some(s=>activeSources.has(s)) && soundingBar.left===1 && songSeek.value==='1000'"));
  await run("songSeek.value=songSeek.max;songSeek.oninput()");
  assert.ok(await run("currentBank===1 && songSeek.value==='1001' && songSeek.style.getPropertyValue('--song-track').length<300"));
  await until("currentBank===0 && songSeek.value==='1'");
  await run("stop()");
  console.log("Lookahead, local notes, repeated bars, live seek and wrap passed");

  await select("Voice");
  const old = await names();
  await run(`window.writeStorage=Storage.prototype.setItem;
    Storage.prototype.setItem=function(key,value){
      if(key===CUSTOM_PATTERN_KEY) throw new DOMException("Test quota","QuotaExceededError");
      return writeStorage.call(this,key,value);
    }`);
  for (const operation of ["saveCurrentRhythm('Quota')","renameCurrentRhythm('Quota')","deleteCurrentRhythm()"]) {
    await run(operation);
    assert.equal(await run("!dialogModal.hidden && currentRhythm==='Voice'"),true);
    assert.deepEqual(await names(),old);
    assert.equal(await stored("Quota"),undefined);
    await run("dialogConfirmBtn.click()");
  }
  await run("pads[1][1].click()");
  await until("!rhythmStorageNotice.hidden");
  await run("Storage.prototype.setItem=writeStorage;autoSaveCustomRhythm()");
  assert.ok(await run("rhythmStorageNotice.hidden"));
  await run("void renameCurrentRhythm(CUSTOM_BLANK_NAME)");
  assert.ok(await run("!dialogModal.hidden"));
  await run("dialogConfirmBtn.click()");
  assert.deepEqual(await names(),old);
  await run("localStorage.setItem(CUSTOM_PATTERN_KEY,'null')");
  await open({});
  assert.ok(await run("!!appEl && currentRhythm==='Rock'"));
  await run(`localStorage.setItem(CUSTOM_PATTERN_KEY, JSON.stringify({
    broken:null, legacy:{kit:"Vinyl",pattern:[[[4,1]]]}, badRows:{banks:[[42]], accents:2}
  }));loadCustomPatterns()`);
  await select("badRows");
  await select("legacy");
  assert.ok(await run("currentKit==='Vinyl' && bankStates[0][0][4]===1"));
  assert.deepEqual(await names(),["badRows","legacy"]);
  await run(`localStorage.setItem(CUSTOM_PATTERN_KEY, JSON.stringify({
    "Rock":{pattern:[[[1,1]]]}, "Rock (2)":{pattern:[[[2,1]]]}, __custom__:{pattern:[[[3,1]]]}
  }));loadCustomPatterns()`);
  assert.equal((await names()).length,3);
  assert.ok(await run("customPatterns['Rock (3)'].pattern[0][0][0]===1 && !customPatterns[CUSTOM_BLANK_NAME]"));
  assert.deepEqual(warnings,[]);
  console.log("Quota errors, reserved names, malformed storage and legacy data passed");
}).catch(error => {console.error(error);process.exitCode=1;});
