// Node 22+ and Chrome. Use --standalone to check the bundled ../../FourFour.html.
// Counts reflect actual DOM and canvas calls at synthetic refresh rates, not hardware FPS.
const assert = require("node:assert/strict");
const path = require("node:path");
const {pathToFileURL} = require("node:url");
const { withBrowser } = require("./browser.cjs");

// Advance only the visualizer, without depending on headless Chrome's wall-clock frame rate.
function sceneProbe(hz) {
  const raf = window.requestAnimationFrame, cancel = window.cancelAnimationFrame;
  const clock = audioCtx, playing = isPlaying, callbacks = new Map();
  const ctx = sceneCanvas.getContext("2d");
  const methods = ["fillRect", "lineTo", "stroke", "drawImage"];
  const radii = [];
  let id = 0, frames = 0, calls = 0, first = 0;
  try {
    visualizer.clear();
    window.requestAnimationFrame = fn => { callbacks.set(++id, fn); return id; };
    window.cancelAnimationFrame = key => callbacks.delete(key);
    for (const key of methods) {
      const original = ctx[key];
      ctx[key] = function (...args) { calls++; return original.apply(this, args); };
    }
    const arc = ctx.arc;
    ctx.arc = function(...args) { radii.push(args[2]); return arc.apply(this,args); };
    isPlaying = true;
    audioCtx = { currentTime:0, state:"running" };
    visualizer.wake();
    visualizer.note(7, .1, 1);
    for (let i = 0; i < hz; i++) {
      audioCtx.currentTime = i / hz;
      const current = [...callbacks.values()];
      callbacks.clear();
      const before = calls;
      for (const fn of current) fn(1000 + 1000 * i / hz);
      if (before !== calls) {
        frames++;
        if (frames === 1) first = calls;
      }
    }
    const result = { hz, frames, callsPerFrame: Math.round((calls-first)/Math.max(1,frames-1)) };
    if (document.documentElement.dataset.theme === "real" && sceneCanvas.dataset.i18nAttr.endsWith("_scope")) {
      result.kick = radii.filter((r,i) => i % 8 === 7).map(r=>Number(r.toFixed(3)));
    }
    return result;
  } finally {
    for (const key of methods) delete ctx[key];
    delete ctx.arc;
    isPlaying = playing;
    audioCtx = clock;
    visualizer.clear();
    window.requestAnimationFrame = raf;
    window.cancelAnimationFrame = cancel;
  }
}

// Exercise the actual transport callback, including a long interruption and sustained lag.
function frameProbe() {
  const raf = window.requestAnimationFrame, draw = drawRaf, clock = audioCtx, playing = isPlaying;
  try {
    window.requestAnimationFrame = () => 1;
    isPlaying = true;
    audioCtx = { currentTime:0, state:"running" };
    let time = 1000;
    drawLoop(time);
    for (let i=0;i<60;i++) drawLoop(time+=i===28?5000:16);
    const healthy = lightingTier;
    for (let i=0;i<60;i++) drawLoop(time+=50);
    return {healthy, overloaded:lightingTier};
  } finally {
    window.requestAnimationFrame = raf;
    drawRaf = draw;
    audioCtx = clock;
    isPlaying = playing;
  }
}

async function revealProbe() {
  const rect = Element.prototype.getBoundingClientRect;
  const write = CSSStyleDeclaration.prototype.setProperty;
  const refresh = refreshSelectedCenters;
  let reads = 0, writes = 0, refreshes = 0;
  const settle = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  await settle();
  try {
    Element.prototype.getBoundingClientRect = function () {
      if (this.matches(".pad,.dp-pad")) reads++;
      return rect.call(this);
    };
    CSSStyleDeclaration.prototype.setProperty = function (name, ...args) {
      if (name.startsWith("--h-")) writes++;
      return write.call(this, name, ...args);
    };
    refreshSelectedCenters = function () { refreshes++; return refresh(); };
    window.dispatchEvent(new Event("touchend"));
    window.dispatchEvent(new Event("mouseup"));
    const unrelatedRefreshes = refreshes;
    reads = writes = 0;
    for (let i=0; i<4; i++) refreshRevealEls();
    await new Promise(requestAnimationFrame);
    const lit = pads.flat().filter(pad => pad.style.getPropertyValue("--h-edge")).length;
    return {reads,writes,lit,unrelatedRefreshes,mask:getComputedStyle(pads[0][0],"::after").maskImage};
  } finally {
    Element.prototype.getBoundingClientRect = rect;
    CSSStyleDeclaration.prototype.setProperty = write;
    refreshSelectedCenters = refresh;
  }
}

withBrowser(async ({call,run,open:openPage,wait,until,screenshot}) => {
  const url = process.argv.includes("--standalone")
    ? pathToFileURL(path.resolve(__dirname, "../../../FourFour.html")).href : undefined;
  const open = options => openPage({...options,url});
  await call("Page.addScriptToEvaluateOnNewDocument", {source:`
    localStorage.setItem("fourfour_theme", "studio");
    localStorage.setItem("fourfour_studio_scene", "scope");
    Object.defineProperty(navigator, "hardwareConcurrency", {value:8});
    Object.defineProperty(navigator, "deviceMemory", {value:4});
  `});
  const motion = value => call("Emulation.setEmulatedMedia", {
    media:"screen", features:[{name:"prefers-reduced-motion",value}]
  });
  await motion("no-preference");
  const probe = (fn,...args) => run("(" + fn.toString() + ")(..." + JSON.stringify(args) + ")");
  async function scene(name) {
    await run("scenePicker.click()");
    await until("activeChannelMorph?.dataset.open === 'true'");
    await run(`activeChannelMorph.querySelector('[data-key="${name}"]').click()`);
    assert.equal(await run("sceneCanvas.dataset.i18nAttr"),"aria-label:scene_"+name);
  }
  const stable = () => run(`new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))))`);
  await open({width:1024,height:768,touch:true});
  await call("Emulation.setDeviceMetricsOverride", {width:1024,height:768,deviceScaleFactor:2,mobile:false});
  await run("visualizer.resize()");
  await wait(950);
  const tablet = await run("({pointerCoarse,lightingTier,theme:document.documentElement.dataset.theme,canvas:[sceneCanvas.width,sceneCanvas.height]})");
  assert.ok(tablet.pointerCoarse);
  assert.equal(tablet.lightingTier, "reduced");
  const reveal = await probe(revealProbe);
  const normal = await probe(sceneProbe,100);
  console.log({tablet,reveal,normal});
  assert.ok(reveal.reads>0 && reveal.reads<=128, "layout refreshes must be batched");
  assert.equal(reveal.unrelatedRefreshes,0);
  assert.equal(reveal.writes,0);
  assert.equal(reveal.mask,"none");
  assert.ok(reveal.lit>0, "nearby pads retain static directional reflections");
  assert.equal(normal.frames,30);
  assert.ok(normal.callsPerFrame<1600);
  assert.ok(await run(`(() => {
    const r=lightingToggle.getBoundingClientRect();
    return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===lightingToggle && r.bottom<=innerHeight;
  })()`), "lighting switch is in reach");
  await screenshot("touch-scope");
  await run("lightingToggle.click()");
  assert.ok(await run("!lightingEnabled && !lightingToggle.checked && !revealItems.length && appEl.classList.contains('lighting-off')"));
  await open({width:1024,height:768,touch:true});
  assert.ok(await run("!lightingEnabled && !lightingToggle.checked"),"remember lighting on reload");
  await run("lightingToggle.focus()");
  for (const type of ["keyDown","keyUp"]) {
    await call("Input.dispatchKeyEvent", {type,key:" ",code:"Space",windowsVirtualKeyCode:32});
  }
  await stable();
  assert.ok(await run("lightingEnabled && !isPlaying && lightingToggle.checked && revealItems.length>0"),"checkbox keeps Space");
  await run("start()");
  await until("isPlaying && lastDrawnStep>=0");
  // A headless tab is foreground by default. Simulate its visibility signal so
  // that a backgrounded app cannot accumulate a queue of decorative hits.
  await run(`Object.defineProperty(document,'hidden',{configurable:true,value:true});
    document.dispatchEvent(new Event('visibilitychange'));
    window.hiddenCanvas=sceneCanvas.toDataURL();true`);
  await wait(220);
  assert.ok(await run("isPlaying && !revealItems.length && sceneCanvas.toDataURL()===hiddenCanvas"));
  await run("delete document.hidden; document.dispatchEvent(new Event('visibilitychange'))");
  await until("revealItems.length>0 && sceneCanvas.toDataURL()!==hiddenCanvas");
  await motion("reduce");
  await until("reducedMotion");
  assert.deepEqual(await run("[isPlaying,lightingEnabled,reducedMotion,accentAnimations.size,revealItems.length]"),
    [true,true,true,0,0]);
  await run("window.frozenCanvas = sceneCanvas.toDataURL();true");
  await wait(270);
  assert.ok(await run("sceneCanvas.toDataURL() === frozenCanvas && audioCtx.state==='running'"));
  await run("stop()");
  const reduced = await probe(sceneProbe,100);
  assert.equal(reduced.frames,0);
  await run("switchView('pad');dpPadEls[0].classList.add('hit','sounding')");
  assert.deepEqual(await run("dpPadEls[0].getAnimations({subtree:true}).map(a=>a.animationName).filter(Boolean)"),[]);
  await run("switchView('seq');panelToggle.click()");
  assert.ok(await run("!settingsPanel.getClientRects().length"),"reduced-motion panel closes");
  await run("panelToggle.click()");
  assert.ok(await run("!!settingsPanel.getClientRects().length"),"reduced-motion panel reopens");
  await screenshot("reduced-motion");
  await open({width:1024,height:768,touch:true});
  assert.ok(await run("reducedMotion && lightingToggle.checked && !revealItems.length"),"initial reduced-motion preference");
  assert.equal((await probe(sceneProbe,60)).frames,0);
  await motion("no-preference");
  await until("!reducedMotion");
  await stable();
  const frameGuard = await probe(frameProbe);
  assert.deepEqual(frameGuard,{healthy:"reduced",overloaded:"minimal"});
  assert.equal((await probe(sceneProbe,120)).frames,20);
  console.log({reduced,frameGuard});

  await open();
  const desktop = await probe(sceneProbe,144);
  assert.equal(desktop.frames,60);
  await run(`const rect=pads[3][5].getBoundingClientRect();
    document.dispatchEvent(new MouseEvent("mousemove",{clientX:rect.x+10,clientY:rect.y+8}))`);
  await until("Number(pads[3][5].style.getPropertyValue('--h-opacity'))>.25");
  assert.ok(await run("pads[3][5].style.getPropertyValue('--h-grad').includes('conic-gradient')"));
  const highlights = `pads.flat().map(p=>p.style.getPropertyValue("--h-opacity")+"|"+p.style.getPropertyValue("--h-grad"))`;
  await run("document.dispatchEvent(new MouseEvent('mouseleave'))");
  await wait(140);
  assert.ok(await run(`(() => {
    const cached=${highlights};
    refreshSelectedCenters();
    return ${highlights}.every((v,i)=>v===cached[i]);
  })()`),"cursor leaves no stale reflections");
  assert.ok(await run("triggerAccentPadHit(accentSteps[0]);accentAnimations.size>0"));
  await run("lightingToggle.click()");
  assert.ok(await run("!accentAnimations.size && !revealItems.length"),"turning off the lights cancels an active accent");
  await run("lightingToggle.click()");
  console.log({desktop});
  for (const name of ["tape","press","scope"]) {
    await scene(name);
    assert.equal((await probe(sceneProbe,120)).frames,60);
  }
  await run("themeButton.click()");
  for (const name of ["train","pond","band","highway","visitors"]) {
    await scene(name);
    assert.equal((await probe(sceneProbe,90)).frames,30);
  }
  if (process.argv.includes("--screens")) {
    await wait(400);
    await screenshot("toy-scene");
  }
  await run("themeButton.click()");
  await stable();
  assert.equal(await run("revealItems.length"),0);
  const pulse = (await probe(sceneProbe,120)).kick;
  assert.deepEqual(pulse,(await probe(sceneProbe,60)).kick,"audio envelope at equal audio times");
  assert.ok(pulse[0]===pulse[6] && pulse[7]<pulse[8] && pulse[8]>pulse[20] && pulse.at(-1)===pulse[0]);
  await screenshot("hardware-scope");
  await run("lightingToggle.click()");
  assert.ok(await run(`(() => {
    const s=getComputedStyle(document.querySelector(".pad.active"),"::after");
    return s.display!=="none" && s.boxShadow==="none";
  })()`), "turning off halos keeps the hardware step lamps");
  await run("lightingToggle.click()");
  await run("switchView('metro');start()");
  for (const name of ["pulse","bounce"]) {
    await scene(name);
    await until("!!metro.last");
    await wait(100);
    assert.ok(await run("isPlaying && metro.active"));
  }
  await run("stop();switchView('seq')");
  console.log("All scene families, transport, lighting persistence and motion preferences passed");
}).catch(error => {console.error(error); process.exitCode=1;});
