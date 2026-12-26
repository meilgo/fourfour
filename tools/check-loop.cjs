// node tools/check-loop.cjs [--standalone]  (Node 22+, Chrome)
const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { withBrowser } = require("./browser.cjs");
const entry = process.argv.includes("--standalone")
  ? {url:pathToFileURL(path.resolve(__dirname,"../../../FourFour.html")).href} : {};

withBrowser(async ({ open, run, until, warnings, wait, call }) => {
  await open(entry);
  // An immediate second press must also cancel a pending initial sample decode.
  await run(`switchView("pad"); dpSetLoopMode("free");
    dpLoopBtn.click(); dpLoopBtn.click();`);
  await until("!isLoadingAudio");
  await wait(100);
  assert.deepEqual(await run("[isPlaying,dpLoopRecording,dpLoopLayers.length]"), [false,false,0]);
  assert.deepEqual(await run(`(async () => {
    dpSetLoopMode("locked",1); await dpToggleLoopRecord();
    const click = [...activeSources].some(src => src instanceof OscillatorNode);
    dpToggleLoopRecord();
    return [click,isPlaying,activeSources.size,dpLoopLayers.length];
  })()`),[true,false,0,0]);

  await run(`setKit("808"); dpSetLoopMode("free"); dpLoopBtn.click()`);
  await until("isPlaying && dpLoopRecording");
  await run(`dpPadLayers[0]=3; dpHitPad(0); dpPadLayers[0]=1; dpLoopBtn.click()`);
  // Capture is synchronous even when the pad changes before the JS job completes.
  assert.deepEqual(await run("[isPlaying,dpLoopRecording,dpLoopLayers[0].grid[7][0]]"), [false,false,3]);

  await run('selectChannel(7,"Conga")');
  await run(`(async () => {
    dpSetLoopMode("locked",3); await dpToggleLoopRecord();
    dpPadLayers[0]=2; dpHitPad(0); dpSaveLoopBtn.click();
  })()`);
  assert.deepEqual(await run("[dpBanks[0].length,dpBanks[0].layers.length,dpLoopLayers.length]"), [48,2,0]);
  await run(`dpSetSeqBank(-2,0); dpAddSeqRestSlot(); dpLoadBank(0);
    dpSaveBtn.click(); dialogInput.value="Test take"; dialogConfirmBtn.click()`);
  await until('dpCurrentRhythm==="Test take"');
  await run("dpLoopClearBtn.click()");
  assert.equal(await run('dpRhythms["Test take"].layers.length'),2);

  // Reload from disk and confirm the switch from the sequencer.
  await open(entry);
  await run(`document.querySelector('[data-dp-rhythm]').click(); dialogConfirmBtn.click()`);
  await until("dpPadModeActive && !isLoadingAudio");
  assert.deepEqual(await run(`[dpCurrentRhythm,currentKit,dpLoopMode,dpLoopBars,dpLoopLayers.length,
    getActiveChannel(7).key,dpPadLayers[0],dpBanks.length,dpSeq.length]`),
    ["Test take","808","locked",3,2,"Conga",2,1,2]);

  // The Kick channel is not currently assigned. Check it was loaded for the old take,
  // and inspect actual AudioBufferSourceNode identities, including the chosen layers.
  const samples = await run(`(async () => {await start();
    return [dpLastNote, ...notesInQueue].filter(Boolean).flatMap(n =>
    n.hits.map(h=>h.source.buffer===sampleBuffers.Kick?.[2] ? "Kick 3" :
      h.source.buffer===sampleBuffers.Conga?.[1] ? "Conga 2" : "wrong layer"));})()`);
  assert.deepEqual(samples, ["Kick 3","Conga 2"]);
  await run(`window.loopMeter = audioCtx.createAnalyser();
    loopMeter.fftSize=32768; masterOut.connect(loopMeter); restartBtn.click()`);
  await wait(280);
  const peak = await run(`(()=>{const a=new Float32Array(loopMeter.fftSize);
    loopMeter.getFloatTimeDomainData(a); return a.reduce((p,x)=>Math.max(p,Math.abs(x)),0)})()`);
  assert.ok(peak > .001, "Loop playback was silent");

  await run("dpAccentBtn.click()");
  assert.ok(await run("dpAccentMode && !dpLoopRecording"));
  await run("dpLoopBtn.click()");
  assert.ok(await run("!dpAccentMode && dpLoopRecording"));
  await run("dpAccentBtn.click()");
  await until("isPlaying && dpAccentMode && !dpLoopRecording");
  assert.equal(await run("dpLoopLayers.length"),2,"an empty take created an extra layer");

  // Replace only the second layer, and verify both stored snapshots are separate.
  await run(`stop(); dpSelectReRecord(1); dpLoopBtn.click()`);
  await until("isPlaying && dpLoopRecording");
  assert.equal(await run("[dpLastNote,...notesInQueue].filter(Boolean).flatMap(n=>n.hits).some(h=>h.layer===dpLoopLayers[1])"), false);
  await run("dpHitPad(1); playBtn.click()");
  assert.deepEqual(await run(`[dpLoopLayers.length,dpLoopLayers[1].length,
    dpLoopLayers[1].grid[6].some(Boolean),dpBanks[0].layers[1].grid[7].some(Boolean),
    dpRhythms["Test take"].layers[1].grid[7].some(Boolean)]`), [2,48,true,true,true]);

  await run("dpArrangePlayBtnEl.click()");
  await until("isPlaying && dpPlayArrangement");
  assert.ok(await run("[dpLastNote,...notesInQueue].filter(Boolean).flatMap(n=>n.hits).every(h=>dpBanks[0].layers.includes(h.layer))"));
  await run("dpLoopBtn.click()");
  await until("isPlaying && dpLoopRecording && !dpPlayArrangement");
  await run('switchView("seq")');
  assert.deepEqual(await run("[isPlaying,dpLoopRecording,dpAccentMode,activeSources.size]"), [false,false,false,0]);
  console.log("Verified pad recording, save/reload, playback, re-record and arrangement", {samples, peak});

  // Real pointer events catch replacement of the target node between clicks.
  await run(`switchView("pad");
    if (document.documentElement.dataset.theme==="real") themeButton.click();
    dpCurrentRhythm=null;
    dpBanks.push({name:"B",length:48,layers:dpCloneLayers(dpLoopLayers)});
    dpSeq=Array.from({length:48},(_,i)=>({type:"bank",bank:i%2,repeat:1}));
    buildDpArrangement(); renderDpBankList(); renderDpSeqSlots();`);
  for (const expected of ["studio","real"]) {
    await wait(380);
    const [theme, width, scroll, visible] = await run(`(() => {
      dpUpdateSeqSlotHighlight(0); dpUpdateSeqSlotHighlight(46);
      const rail=seqSlotsEl.getBoundingClientRect(), slot=seqSlotsEl.children[46].getBoundingClientRect();
      return [document.documentElement.dataset.theme,rail.width,seqSlotsEl.scrollLeft,
        rail.left <= slot.left + 2 && slot.right <= rail.right + 2];
    })()`);
    assert.equal(theme,expected);
    assert.ok(width>0 && scroll>0 && visible, theme+" did not follow slot 47");
    await run("themeButton.click()");
  }
  await wait(380);
  const point = i => run(`(()=>{const r=seqSlotsEl.children[${i}].getBoundingClientRect();
    return {x:r.x+r.width/2,y:r.y+r.height/2}})()`);
  const mouse = (type,p,clickCount=1) => call("Input.dispatchMouseEvent", {
    type,...p,clickCount,button:"left",buttons:type==="mouseReleased" ? 0 : 1
  });
  await run("dpUpdateSeqSlotHighlight(0);dpUpdateSeqSlotHighlight(46)");
  assert.ok(await run("seqSlotsEl.scrollLeft>0 && seqSlotsEl.children[46].classList.contains('playing-current')"));
  const position = await point(46);
  for (const n of [1,2]) {
    await mouse("mousePressed",position,n);
    await mouse("mouseReleased",position,n);
  }
  assert.deepEqual(await run("[dpSeq.length,dpPickingSlot,seqSlotsEl.scrollLeft>0]"),[47,-1,true]);
  await run("dpAddSeqRestSlot()");
  assert.ok(await run("seqSlotsEl.lastElementChild.getBoundingClientRect().right<=seqSlotsEl.getBoundingClientRect().right+1"));

  // A successful drag should scroll at the edge and move the original slot.
  await run("dpUpdateSeqSlotHighlight(0);window.dragItem=dpSeq[1]");
  const edge = await run(`(()=>{const r=seqSlotsEl.getBoundingClientRect();
    return {x:r.right-3,y:r.top+r.height/2}})()`);
  await mouse("mousePressed",await point(1));
  await until("!!_circleDragState?.active");
  await mouse("mouseMoved",edge);
  await wait(300);
  assert.ok(await run("seqSlotsEl.scrollLeft>0"),"drag edge did not scroll");
  const dropSlot = await run(`Array.from(seqSlotsEl.children).findIndex(el => {
    const rail=seqSlotsEl.getBoundingClientRect(),r=el.getBoundingClientRect();
    return r.left>rail.left+40 && r.right<rail.right-30;
  })`);
  assert.ok(dropSlot>1);
  const target = await point(dropSlot);
  await mouse("mouseMoved",target);
  await mouse("mouseReleased",target);
  assert.equal(await run("dpSeq.indexOf(dragItem)"),dropSlot);
  await run("dpUpdateSeqSlotHighlight(46)");

  // A cancelled drag or mode change must never write to either timeline.
  const original = await run("JSON.stringify([dpSeq,sequence])");
  await mouse("mousePressed",await point(46));
  await until("!!_circleDragState?.active");
  await mouse("mouseMoved",await point(45));
  await run('window.dispatchEvent(new PointerEvent("pointercancel",{pointerId:_circleDragState.pointerId}))');
  await mouse("mouseReleased",await point(45));
  assert.equal(await run("JSON.stringify([dpSeq,sequence])"),original);
  await mouse("mousePressed",await point(46));
  await until("!!_circleDragState?.active");
  await mouse("mouseMoved",await point(45));
  await run('switchView("seq")');
  await mouse("mouseReleased",position);
  assert.equal(await run("JSON.stringify([dpSeq,sequence])"),original);
  assert.ok(await run("!_circleDragState && !document.querySelector('.dp-drag-ghost')"));

  await run('switchView("pad"); dpToggleArrangePlay()');
  await until("isPlaying && dpPlayArrangement");
  await run("dpEnterPicking(42);dpDeleteBank(0);dialogConfirmBtn.click()");
  await until("dpBanks.length===1");
  assert.ok(await run(`isPlaying && dpPickingSlot===-1 && dpSeq.length===25 &&
    dpSeq.every(s=>s.type==="rest" || s.bank===0) &&
    notesInQueue.every(n=>n.hits.every(h=>dpBanks[0].layers.includes(h.layer)))`),
    "Removing A should leave the 24 B slots and the final rest, with no queued A audio");
  await run("dpDeleteBank(0);dialogConfirmBtn.click()");
  await until("!dpBanks.length");
  assert.ok(await run("dpSeq.length===1 && dpSeq[0].type==='rest' && !activeSources.size"));
  await run("dpClearSeqSlot(0)");
  assert.ok(await run("!isPlaying && !dpPlayArrangement && !notesInQueue.length"));
  console.log("Verified long-chain scroll, double-click, pointer cancellation and live bank deletion");

  await open({...entry,width:1024,height:768,touch:true});
  await run(`switchView("pad"); dpLoadRhythm("Test take"); dpCurrentRhythm=null;
    dpSeq=Array.from({length:24},()=>({type:"bank",bank:0,repeat:1}));
    buildDpArrangement(); renderDpSeqSlots(); window.dragItem=dpSeq[1]`);
  await wait(420);
  const touch = (type,point) => call("Input.dispatchTouchEvent", {
    type:"touch"+type, touchPoints:point ? [point] : []
  });
  const from = await point(1), to = await point(2);
  await touch("Start",from);
  await until("!!_circleDragState?.active");
  for (let i=1; i<=4; i++) await touch("Move",{x:from.x+(to.x-from.x)*i/4,y:from.y});
  await touch("End");
  assert.deepEqual(await run("[dpSeq.indexOf(dragItem),seqSlotsEl.scrollLeft,!!_circleDragState]"),[2,0,false]);
  await touch("Start",to);
  await touch("Move",from);
  await touch("Move",await point(0));
  await touch("End");
  await wait(180);
  assert.ok(await run("dpSeq.indexOf(dragItem)===2 && seqSlotsEl.scrollLeft>0 && !_circleDragState"),
    "A short horizontal swipe should only scroll");
  assert.deepEqual(warnings, []);
  console.log("Verified tablet long-press reorder and short swipe scroll");
}).catch(error => { console.error(error); process.exitCode = 1; });
