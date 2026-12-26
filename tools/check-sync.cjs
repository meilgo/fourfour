// node tools/check-sync.cjs [--standalone] [--stress]
const assert = require("node:assert/strict");
const path = require("node:path");
const {pathToFileURL} = require("node:url");
const {withBrowser} = require("./browser.cjs");

async function openLibrary({open, run, call, wait}) {
  const standalone = process.argv.includes("--standalone")
    ? pathToFileURL(path.resolve(__dirname, "../../../FourFour.html")).href : undefined;
  await open({url:standalone});
  const url = await run("location.href");
  return async function newTab() {
    const {targetId} = await call("Target.createTarget", {url:"about:blank", background:true});
    const {sessionId} = await call("Target.attachToTarget", {targetId, flatten:true});
    const send = (method, params={}) => call(method, params, sessionId);
    async function evaluate(expression) {
      const response = await send("Runtime.evaluate", {
        expression, awaitPromise:true, userGesture:true, returnByValue:true, timeout:8000,
      });
      if (response.exceptionDetails) {
        throw Error(response.exceptionDetails.exception?.description || response.exceptionDetails.text);
      }
      return response.result.value;
    }
    await send("Runtime.enable");
    await send("Network.enable");
    await send("Network.setBlockedURLs", {urls:["*cdn.jsdelivr.net*"]});
    await send("Page.navigate", {url});
    // Background tabs can defer the loader's animation until activation.
    for (let n=0; n<200; n++) {
      await wait(50);
      if (await evaluate("document.readyState==='complete' && typeof selectRhythm==='function'")) return evaluate;
    }
    throw Error("App did not load in a second tab");
  };
}

async function checkSync(browser) {
  const {run, call, wait, until, warnings} = browser;
  const newTab = await openLibrary(browser);
  // Writes here are sequential. Wait for Chrome to propagate localStorage
  // between renderers, leaving each editor's in-memory library untouched.
  async function waitForStorage(writer, reader, key = "CUSTOM_PATTERN_KEY") {
    const query = "localStorage.getItem(" + key + ")";
    const expected = await writer(query);
    for (let n=0; n<100; n++) {
      if (await reader(query) === expected) return;
      await wait(25);
    }
    throw Error("The other tab did not receive " + key);
  }

  const grid = "({banks:serializeAllBanks(),sequence,bpm,kit:currentKit,accents:accentSteps})";
  const stored = "JSON.parse(localStorage.getItem(CUSTOM_PATTERN_KEY))";
  const names = (tab=run) => tab("Object.keys(" + stored + ").sort()");
  const tempo = speed => `(async () => {
    topBpmValue.value = ${speed};
    topBpmValue.dispatchEvent(new Event("change"));
    await withRhythmLock(CUSTOM_PATTERN_KEY, () => {});
    return bpm;
  })()`;
  const select = name => "selectRhythm(" + JSON.stringify(name) + ")";

  assert.ok(await run("saveCurrentRhythm('First')"));
  const first = await run(grid);
  const other = await newTab();
  await other("selectRhythm(CUSTOM_BLANK_NAME)");
  await other("pads[0][3].click()");
  assert.ok(await other("saveCurrentRhythm('Second')"));
  assert.deepEqual(await names(other), ["First","Second"]);
  await waitForStorage(other,run);
  assert.deepEqual(await names(), ["First","Second"]);

  // The first tab started before Second was saved. Importing must keep it.
  await run("drumImportBtn.click()");
  const {root} = await call("DOM.getDocument");
  const {nodeId} = await call("DOM.querySelector", {nodeId:root.nodeId, selector:"#diFile"});
  const file = path.resolve(__dirname, "../samples/Acoustic/20 Inch Kick4.wav");
  await call("DOM.setFileInputFiles", {nodeId, files:[file]});
  await until("!diEditor.hidden && !diApply.disabled && diBanks.childElementCount>0");
  await run(`diBpm.value=126;diBpm.dispatchEvent(new Event("change"));
    diName.value="Imported";diName.dispatchEvent(new Event("input"));diApply.click()`);
  await until("!drumImport.open && currentRhythm==='Imported'");
  const imported = await run(grid);
  assert.equal(imported.bpm,126);
  assert.ok(imported.banks[0][7].length);
  const expected = ["First","Imported","Second"];
  assert.deepEqual(await names(), expected, "import overwrote the other tab's song");
  await waitForStorage(run,other);
  assert.equal(await other(tempo(132)),132);
  const second = await other(grid);
  assert.deepEqual(second.banks[0][0], [[3,1]]);
  assert.deepEqual(await names(other), expected, "autosave dropped the import in the writing tab");
  assert.equal(await other(stored + ".Second.bpm"),132);
  await waitForStorage(other,run);
  assert.deepEqual(await names(), expected, "autosave dropped the import");

  // Verify a real fresh load and the selected notes, not just cached objects.
  const third = await newTab();
  for (const [name, value] of [["First",first],["Imported",imported],["Second",second]]) {
    await third(select(name));
    assert.deepEqual(await third(grid),value,name + " on a fresh tab");
  }
  console.log("Import and autosave in separate tabs preserve all three songs on fresh load");

  // Both tabs now have Second open at 132. The later editor must still be
  // able to save its own version without undoing the other tab's change.
  assert.equal(await other(tempo(154)),154);
  assert.equal(await other(stored + ".Second.bpm"),154);
  await waitForStorage(other,third);
  assert.equal(await third(tempo(178)),178);
  assert.equal(await third(stored + ".Second.bpm"),154, "conflict in writing tab");
  await waitForStorage(third,run);
  assert.equal(await run(stored + ".Second.bpm"),154, "stale edit overwrote the first edit");
  assert.ok(await third("!rhythmStorageNotice.hidden && rhythmStorageNotice.dataset.i18n==='rhythmConflict' && bpm===178"));
  assert.ok(await third("saveCurrentRhythm('Copy')"));
  assert.equal(await third(stored + ".Copy.bpm"),178);
  assert.equal(await third("customPatterns.Second.bpm"),154, "Save As kept a stale original in memory");
  await waitForStorage(third,run);
  assert.ok(await third("rhythmStorageNotice.hidden && currentRhythm==='Copy'"));
  const fresh = await newTab();
  for (const [name, value] of [["Imported",imported], ["Second",{...second,bpm:154}], ["Copy",{...second,bpm:178}]]) {
    await fresh(select(name));
    assert.deepEqual(await fresh(grid), value, name + " after conflict recovery");
  }
  console.log("Conflicting edit stays in memory and can be saved separately");

  // Both tabs started with an empty pad library. Exercise the same
  // save-then-adopt contract as dpSaveToRhythm with distinct pad hits.
  const savePad = (name, speed, step, source) => `withRhythmLock(DP_RHYTHM_STORAGE_KEY, () => {
    const grid = instruments.map(() => Array(16).fill(0));
    grid[7][${step}] = 1;
    const layers = dpCloneLayers([{length:16,grid}]);
    const entry = {...dpSnapshotRhythm(),layers,bpm:${speed}};
    const next = {...dpRhythms,[${JSON.stringify(name)}]:entry};
    if (!saveDpRhythmsToStorage(next,${JSON.stringify(source)})) return false;
    dpRhythms = next;
    return true;
  })`;
  const pads = `(loadDpRhythms(),Object.fromEntries(Object.entries(dpRhythms).map(
    ([name,entry]) => [name,[entry.bpm,entry.layers[0].grid[7].indexOf(1)]]
  )))`;
  assert.ok(await run(savePad("LoopA",96,2)));
  await waitForStorage(run,other,"DP_RHYTHM_STORAGE_KEY");
  assert.ok(await other(savePad("LoopB",108,4)));
  await waitForStorage(other,third,"DP_RHYTHM_STORAGE_KEY");
  await waitForStorage(other,run,"DP_RHYTHM_STORAGE_KEY");
  assert.deepEqual(await third(pads), {LoopA:[96,2],LoopB:[108,4]});
  assert.ok(await run(savePad("LoopA",112,6)));
  await waitForStorage(run,third,"DP_RHYTHM_STORAGE_KEY");
  assert.equal(await third(savePad("LoopA",125,9)), false);
  assert.ok(await third(`(() => {
    const hint = document.getElementById("dpLoopHint");
    return hint.classList.contains("show") && hint.textContent===t("rhythmConflict");
  })()`));
  await waitForStorage(third,fresh,"DP_RHYTHM_STORAGE_KEY");
  assert.deepEqual(await fresh(pads), {LoopA:[112,6],LoopB:[108,4]});
  assert.ok(await third(savePad("LoopC",125,9,"LoopA")));
  await waitForStorage(third,fresh,"DP_RHYTHM_STORAGE_KEY");
  assert.deepEqual(await fresh(pads), {LoopA:[112,6],LoopB:[108,4],LoopC:[125,9]});
  assert.deepEqual(await names(), ["Copy","First","Imported","Second"]);
  console.log("Pad library preserves separate loops, reports conflicts and supports a copy");

  if (await run("typeof navigator.locks?.request==='function'")) {
    // Fire both writes without an intervening storage event or test-side lock.
    const expectedSongs = {Copy:178,First:first.bpm,Imported:126,Second:154};
    for (let i=0; i<20; i++) {
      const [left,right] = await Promise.all([
        run(`saveCurrentRhythm("Left${i}")`),
        other(`saveCurrentRhythm("Right${i}")`),
      ]);
      assert.ok(left && right, "simultaneous save pair " + i);
      expectedSongs["Left"+i] = imported.bpm;
      expectedSongs["Right"+i] = 154;
    }
    const reopened = await newTab();
    assert.deepEqual(await reopened(`Object.fromEntries(Object.entries(customPatterns)
      .map(([name,entry])=>[name,entry.bpm]))`), expectedSongs);
    console.log("20 simultaneous save pairs survive a fresh load with Web Locks");

    // Simulate a renderer whose localStorage cache remains stale even after
    // acquiring the lock. A new name must not replace the rest of the library.
    assert.ok(await reopened(`idbReadValue('revision:'+CUSTOM_PATTERN_KEY).then(Boolean)`));
    assert.deepEqual(await reopened(`(async () => {
      const read = Storage.prototype.getItem;
      const previous = localStorage.getItem(CUSTOM_PATTERN_KEY);
      Storage.prototype.getItem = function(key) {
        return key === CUSTOM_PATTERN_KEY ? "{}" : read.call(this, key);
      };
      let saved;
      try { saved = await saveCurrentRhythm("Blocked"); }
      finally { Storage.prototype.getItem = read; }
      dialogConfirmBtn.click();
      return [saved, previous === localStorage.getItem(CUSTOM_PATTERN_KEY),
        !isCustomRhythm("Blocked"), await saveCurrentRhythm("Recovered")];
    })()`), [false,true,true,true]);
    console.log("Stale renderer cannot overwrite a recent write, retry works");
  } else console.log("Skipping simultaneous saves because Web Locks is unavailable");
  assert.deepEqual(warnings, []);
}

// Start from an empty profile. Lighter writes without UI work leave almost
// no time for localStorage changes to travel between the two renderers.
async function stressSync(browser) {
  const {run, warnings} = browser;
  const newTab = await openLibrary(browser);
  assert.ok(await run("typeof navigator.locks?.request==='function'"), "--stress requires Web Locks");
  const other = await newTab();
  const write = name => `withRhythmLock(CUSTOM_PATTERN_KEY, () => {
    const next = {...customPatterns, [${JSON.stringify(name)}]:{banks:[[]], bpm:119}};
    if (saveCustomPatternsToStorage(next)) return false;
    customPatterns = next;
    return true;
  })`;
  const saved = [], rejected = [];
  for (let i=0; i<500; i++) {
    const a = "A"+i, b = "B"+i;
    const [left,right] = await Promise.all([run(write(a)),other(write(b))]);
    (left === true ? saved : rejected).push(a);
    (right === true ? saved : rejected).push(b);
  }
  const fresh = await newTab();
  const songs = await fresh("customPatterns");
  const missing = saved.filter(name => !Object.hasOwn(songs,name));
  const count = Object.keys(songs).length;
  console.log(`500 concurrent save pairs, ${count}/1000 reloaded, ${rejected.length} rejected, ${missing.length} acknowledged but missing`);
  assert.deepEqual(missing, [], "acknowledged writes missing on a fresh load");
  assert.deepEqual(rejected, [], "unique names rejected");
  assert.equal(count, 1000);
  for (const name of saved) assert.deepEqual(songs[name], {banks:[[]],bpm:119}, name);
  assert.ok(await fresh(`(async () => {
    const revision = await idbReadValue("revision:"+CUSTOM_PATTERN_KEY);
    return revision?.hash === await rhythmChecksum(localStorage.getItem(CUSTOM_PATTERN_KEY));
  })()`), "the stored revision must match the reloaded library");
  assert.deepEqual(warnings, []);
}

async function main() {
  await withBrowser(checkSync);
  if (process.argv.includes("--stress")) await withBrowser(stressSync);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
