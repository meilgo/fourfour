// Measure PCM at the speakers' input with device output muted.
const {withBrowser} = require("./browser.cjs");
const path = require("node:path");
const {pathToFileURL} = require("node:url");
const assert = require("node:assert/strict");
const app = path.resolve(__dirname, "..");

// Exercise HTTP fetch as well as file:// without relying on an existing server.
// Only serve the entry page, its static files and the built-in kit samples.
async function serveApp() {
  const fs = require("node:fs");
  const http = require("node:http");
  const files = new Map([["/","index.html"]]);
  const types = {js:"text/javascript",css:"text/css",html:"text/html; charset=utf-8",wav:"audio/wav",mp3:"audio/mpeg"};
  const html = fs.readFileSync(path.join(app,"index.html"),"utf8");
  for (const [,file] of html.matchAll(/(?:href|src)="([\w-]+\.(?:css|js))[?"]/g)) files.set("/"+file,file);
  global.window = {};
  require(path.join(app,"data.js"));
  for (const url of JSON.stringify(window.FOURFOUR_PRESETS).match(/samples[^"]*?\.(?:wav|mp3)/gi)) {
    const file = decodeURIComponent(url);
    files.set("/"+file,file);
  }
  const server = http.createServer((req,res) => {
    let file;
    try { file = files.get(decodeURIComponent(req.url.split("?")[0])); } catch {}
    if (!file) { res.writeHead(404).end(); return; }
    res.setHeader("Content-Type",types[path.extname(file).slice(1).toLowerCase()]);
    fs.createReadStream(path.join(app,file)).on("error",()=>res.destroy()).pipe(res);
  });
  await new Promise((resolve,reject) => {
    server.once("error",reject);
    server.listen(0,"127.0.0.1",resolve);
  });
  return server;
}

function measureOutput() {
  const connect = AudioNode.prototype.connect;
  let analyser;
  AudioNode.prototype.connect = function (to, ...args) {
    if (to === this.context.destination) {
      if (!analyser || analyser.context !== this.context) {
        analyser = this.context.createAnalyser();
        analyser.fftSize = 32768;
      }
      connect.call(this, analyser);
    }
    return connect.call(this, to, ...args);
  };
  window.outputPeak = () => {
    if (!analyser) return 0;
    const samples = new Float32Array(analyser.fftSize);
    analyser.getFloatTimeDomainData(samples);
    return samples.reduce((peak, x) => Math.max(peak, Math.abs(x)), 0);
  };
}

withBrowser(async ({call, run, until, wait, size, screenshot, warnings}) => {
  async function signal(label) {
    await wait(500);
    const state = await run(`({ctx:audioCtx.state, buffers:Object.values(sampleBuffers).flat().filter(Boolean).length,
      playing:isPlaying, step:currentStep, peak:outputPeak()})`);
    console.log(label, state, {warnings:warnings.length});
    assert.ok(state.peak > .0001, label + " is silent");
  }
  await call("Page.addScriptToEvaluateOnNewDocument", {source:"(" + measureOutput + ")()"});
  if (process.argv.includes("--song")) {
    const song = path.resolve(process.argv[process.argv.indexOf("--song")+1]);
    await size(1440,900);
    await call("Page.navigate", {url:pathToFileURL(path.join(app, "index.html")).href});
    await wait(500);
    await until("!!document.querySelector('.app.loaded')");
    await run("drumImportBtn.click()");
    await screenshot("choose");
    const {root} = await call("DOM.getDocument");
    const {nodeId} = await call("DOM.querySelector", {nodeId:root.nodeId,selector:"#diFile"});
    await call("DOM.setFileInputFiles", {nodeId, files:[song]});
    await until("!diEditor.hidden && !diApply.disabled && diBanks.children.length > 0");
    await wait(250);
    const order = await run("Array.from(diBanks.children,b=>Number(b.dataset.bank))");
    const suggested = await run("[diKit.value,diKit.selectedOptions[0].text,diKitInfo.textContent]");
    console.log("Suggested kit",suggested,"auditions",await run("diKitChoices.hidden?[]:[...diKitChoices.children].map(key=>key.dataset.kit)"));
    console.log("Bars",order.length,await run("[diBpm.value,diSummary.textContent,diMergeInfo.textContent,diHits.textContent]"));
    console.log(order.join(" "));
    console.log("Phrases",await run("diRepeats.innerText"));
    await screenshot("editor");
    for (const expected of ["studio","real"]) {
      const theme = await run("document.documentElement.dataset.theme");
      assert.equal(theme,expected);
      const fits = await run("drumImport.scrollWidth <= drumImport.clientWidth+1 && diEditor.scrollWidth <= diEditor.clientWidth+1");
      assert.ok(fits, theme + " editor overflow");
      assert.ok(await run("getComputedStyle(drumImport).backgroundImage.includes('gradient')"), theme + " case");
      await screenshot("import-" + theme);
      await run("themeButton.click()");
      await wait(160);
    }
    const notes = await run(`Array.from(diBanks.children,b=>{
      b.click();
      return Array.from(diLanes.querySelectorAll(".di-lane[data-lane]")).reverse()
        .map(lane=>Array.from(lane.querySelectorAll(".di-cells i"),key=>Number(key.classList.contains("on"))));
    })`);
    await run("diHome.click()");
    const grid = `["Kick","Snare","Hi-Hat"].map(name=>Array.from({length:16},(_,col)=>layerAt(currentBank,instruments.indexOf(name),col)))`;
    for (const mode of ["compact","exact","separate","smart"]) {
      const count = await run("diMode.querySelector('input[value="+mode+"]').click();new Set(Array.from(diBanks.children,b=>b.dataset.bank)).size");
      console.log(mode,count);
      if (mode==="separate") assert.equal(count,order.length);
      if (mode==="compact") assert.ok(count<=4);
      if (mode==="smart") assert.ok(count<=8);
    }
    const shared = order.findIndex((b,i)=>order.indexOf(b)!==i);
    if (shared>=0) {
      await run("diBanks.children["+shared+"].click();diDetach.click()");
      assert.equal(await run("diBanks.querySelectorAll('.linked').length"),1);
      await run("diDetach.click();diMatches.click()");
      assert.ok(await run("diBanks.querySelectorAll('.linked').length")>1);
    }
    await size(390,844);
    await wait(350);
    await screenshot("mobile");
    console.log("Mobile width",await run("[drumImport.scrollWidth,drumImport.clientWidth]"));
    assert.ok(await run("drumImport.scrollWidth<=drumImport.clientWidth+1"));
    await run("setLanguage('en')");
    await wait(100);
    await screenshot("mobile-en");
    assert.ok(await run("diSummary.textContent.includes('bars')"));
    await size(320,640);
    await wait(170);
    await screenshot("narrow");
    assert.ok(await run("drumImport.scrollWidth<=drumImport.clientWidth+1"));
    await size(1024,768);
    await wait(200);
    await screenshot("tablet-en");
    await run("setLanguage('zh')");
    await size(1440,900);
    await run("diHome.click();diCompare.click()");
    await signal("Overlay");
    assert.equal(await run("diPlay.ariaPressed"),"true");
    await run("diPlay.click()");
    assert.equal(await run("diPlay.ariaPressed"),"false");
    await run("diPlay.click()");
    assert.equal(await run("diPlay.ariaPressed"),"true");
    await run("diApply.click()");
    await until("!drumImport.open && isCustomRhythm(currentRhythm)");
    await wait(900);
    console.log("Imported kit",await run("currentKit"));
    console.log("Saved",await run("[bankCount,sequence.length,sequence.filter(s=>s?.repeat>1).map(s=>[bankName(s.bank),s.repeat])]"));
    assert.deepEqual(await run("playOrder.flatMap(s=>Array(s.repeat).fill(s.bank))"),order);
    await screenshot("arranged");
    await run("dpArrangePlayBtn.click()");
    await until("isPlaying && seqPlayArrangement");
    await signal("Arrangement");
    await run("stop()");
    const played = await run(`(()=>{
      const result=[];
      seqPlayArrangement=true;
      resetPlayheadSeq();
      for(let i=0;i<=${order.length}*16;i++){
        advanceStep();
        if(currentStep===0) result.push([currentBank,${grid}]);
      }
      stop();
      return result;
    })()`);
    assert.deepEqual(played.map(s=>s[0]),[...order,order[0]]);
    assert.deepEqual(played.map(s=>s[1]),[...notes,notes[0]]);
    console.log("Verified hits", notes.flat(2).reduce((a,b)=>a+b,0));
    if(order.length>8) {
      await run("songSeek.value=songSeek.max;songSeek.oninput()");
      assert.deepEqual(await run(grid),notes.at(-1));
    }
    await run("setBank(bankCount-1)");
    for(const expected of ["studio","real"]){
      await wait(380);
      const rect=await run(`(()=>{
        const r=bankTabs.getBoundingClientRect(), m=document.querySelector('.main-area').getBoundingClientRect();
        const btn=dpArrangePlayBtn.getBoundingClientRect(), active=bankListEl.querySelector('.active').getBoundingClientRect();
        const toggle=document.querySelector('#panelToggle').getBoundingClientRect();
        return [document.documentElement.dataset.theme,Math.round(r.width),toggle.left-btn.right,active.left>=r.left && active.right<=r.right];
      })()`);
      console.log("Layout",rect);
      assert.equal(rect[0],expected);
      await screenshot("theme-"+expected);
      assert.ok(rect[2]>=-1 && rect[3]);
      await run("themeButton.click()");
    }
    await run("window.songName=currentRhythm;selectRhythm('Rock')");
    assert.ok(await run("bankCount<=8"));
    await run("loadCustomPatterns();selectRhythm(window.songName)");
    assert.deepEqual(await run("playOrder.flatMap(s=>Array(s.repeat).fill(s.bank))"),order);
    const restored = await run(`playOrder.flatMap(s=>{
      setBank(s.bank,sequence[s.slotIdx]);
      return Array(s.repeat).fill(${grid});
    })`);
    assert.deepEqual(restored,notes);
    await run("seqSlotsEl.querySelector('.filled').click()");
    const base = await run("bankStates[currentBank][0][0]");
    await run("pads[0][0].click()");
    await wait(80);
    assert.notEqual(await run("layerAt(currentBank,0,0)"),base);
    assert.equal(await run("bankStates[currentBank][0][0]"),base);
    await run("loadCustomPatterns();selectRhythm(window.songName)");
    await run("seqSlotsEl.querySelector('.filled').click()");
    assert.notEqual(await run("layerAt(currentBank,0,0)"),base);
    await run("bankListEl.querySelector('.active').click()");
    assert.equal(await run("layerAt(currentBank,0,0)"),base);
    await run("dpSetMode(true);dpSetMode(false)");
    assert.deepEqual(await run("playOrder.flatMap(s=>Array(s.repeat).fill(s.bank))"),order);
    assert.equal(warnings.length,0);
    return;
  }
  const entries = [pathToFileURL(path.join(app, "index.html")).href,
    pathToFileURL(path.resolve(app, "../../FourFour.html")).href];
  if (process.argv.includes("--web")) entries.push("http://127.0.0.1:4173/");
  const server = process.argv.includes("--local-web") ? await serveApp() : null;
  if (server) entries.push("http://127.0.0.1:" + server.address().port + "/");
  try {
    for (const url of entries) {
      console.log(decodeURI(url));
      warnings.length = 0;
      await call("Page.navigate", {url});
      await wait(450);
      await until("!!document.querySelector('.app.loaded')");
      await run("playBtn.click()");
      await until("isPlaying");
      await signal("Main");
      if (url.startsWith("http:")) {
        assert.ok(await run("!window.FOURFOUR_AUDIO && performance.getEntriesByType('resource').some(r=>r.name.includes('/samples/'))"));
      }
      await run("stop()");
      for (const kit of ["808", "Vinyl", "Rock", "Analog", "Latin", "Acoustic"]) {
        await wait(850);
        await run("setKit(" + JSON.stringify(kit) + "); ensureAudio()");
        await run("playBtn.click()");
        await until("isPlaying");
        await signal(kit);
        await run("stop()");
      }
      await wait(850);
      await run("drumImportBtn.click()");
      const {root} = await call("DOM.getDocument");
      const {nodeId} = await call("DOM.querySelector", {nodeId:root.nodeId, selector:"#diFile"});
      await call("DOM.setFileInputFiles", {nodeId, files:[path.join(app, "samples/Acoustic/20 Inch Kick4.wav")]});
      await until("!diEditor.hidden && !diApply.disabled");
      assert.ok(await run("diParts.hidden && !diParts.getClientRects().length"), "No repeated phrases for a single hit");
      for (const button of ["diOriginal", "diPreview", "diCompare"]) {
        await run(button + ".click()");
        await signal(button);
        await run("if (diPlay.ariaPressed==='true') diPlay.click()");
        await wait(850);
      }
      await run("diApply.click()");
      await until("!drumImport.open && isCustomRhythm(currentRhythm)");
      await run("playBtn.click()");
      await until("isPlaying");
      await signal("Imported");
      await run("stop()");
      assert.equal(warnings.length, 0);
    }
  } finally {
    server?.close();
  }
}).catch(e => { console.error(e); process.exitCode=1; });
