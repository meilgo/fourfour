// Verify theme migration, the shared switch, key proportions and drawer motion.
const assert = require("node:assert/strict");
const path = require("node:path");
const {pathToFileURL} = require("node:url");
const {withBrowser} = require("./browser.cjs");

function geometry() {
  const box = selector => {
    const r=document.querySelector(selector)?.getBoundingClientRect();
    if(!r) return null;
    return [r.x,r.y,r.width,r.height].map(Math.round);
  };
  return {
    theme:document.documentElement.dataset.theme,
    app:box(".app"),button:box("#themeButton"),panel:box("#settingsPanel"),
    toggle:box("#panelToggle"),play:box("#playBtn"),bank:box("#bankTabs"),
    rail:box(".song-rail"),key:box(".bank-btn"),grid:box(".sequencer-area"),
    slot:box(".seq-slot"),arrange:box("#dpArrangePlayBtn"),tempo:box("#topBpm"),
    volume:box("#volumeControl"),active:box("#rhythmChips .active"),
    transport:box(".top-bar"),overflow:document.documentElement.scrollWidth-innerWidth
  };
}

// Pause actual CSS transitions halfway. This checks geometry in both directions,
// independent of how many frames the host renders while taking screenshots.
function fold() {
  const horizontal=!appEl.classList.contains("tablet-stack");
  const length=()=>settingsPanel.getBoundingClientRect()[horizontal?"width":"height"];
  const before=length();
  panelToggle.click();
  const animations=appEl.getAnimations({subtree:true}).filter(a=>a instanceof CSSTransition);
  const drawer=animations.filter(a=>a.effect.target===settingsPanel);
  for(const animation of animations){
    animation.pause();
    animation.currentTime=animation.effect.getTiming().duration/2;
  }
  return {before,mid:length(),transitions:drawer.map(a=>a.transitionProperty),
    inert:settingsPanel.inert,expanded:panelToggle.getAttribute("aria-expanded")};
}

withBrowser(async ({call,open,run,until,wait,size,screenshot})=>{
  const url=process.argv.includes("--standalone")
    ? pathToFileURL(path.resolve(__dirname,"../../../FourFour.html")).href : undefined;
  const read=()=>run("("+geometry+")()");
  const motion=value=>call("Emulation.setEmulatedMedia",{
    media:"screen",features:[{name:"prefers-reduced-motion",value}]
  });
  await motion("no-preference");
  const boot=await call("Page.addScriptToEvaluateOnNewDocument",{source:`
    localStorage.setItem("fourfour_theme","toy");
    localStorage.setItem("fourfour_scene","train");
    localStorage.setItem("fourfour_studio_scene","tape");
    localStorage.setItem("fourfour_real_scene","scope");
  `});
  await open({url});
  await call("Page.removeScriptToEvaluateOnNewDocument",{identifier:boot.identifier});
  assert.deepEqual(await run("[document.documentElement.dataset.theme,localStorage.getItem('fourfour_theme'),sceneCanvas.dataset.i18nAttr]"),
    ["studio","studio","aria-label:scene_tape"]);
  await run("setLanguage('zh');selectRhythm('Lo-Fi Hop')");
  await wait(700);

  const settled=()=>run(`Promise.all(appEl.getAnimations({subtree:true})
    .filter(a=>a instanceof CSSTransition).map(a=>{a.play();return a.finished.catch(()=>{})}))
    .then(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true)))))`);
  async function change(expected) {
    const {button:[x,y,w,h]}=await read();
    await run("themeButton.click()");
    await settled();
    const b=await read();
    assert.equal(b.theme,expected);
    assert.ok(await run(`document.elementFromPoint(${x+w/2},${y+h/2})===themeButton`),
      expected+" switch moved from "+[x,y,w,h]+" to "+b.button);
    return b;
  }
  async function toggle(closing,portrait=false,still=false) {
    const state=await run("("+fold+")()");
    assert.equal(state.inert,closing);
    assert.equal(state.expanded,String(!closing));
    assert.deepEqual(state.transitions,still?[]:[portrait?"grid-template-rows":"width"]);
    if(!portrait && closing && !still) await screenshot((await read()).theme+"-fold");
    await settled();
    const b=await read();
    const after=b.panel[portrait?3:2];
    assert.equal(after===0,closing);
    if(!still) assert.ok(state.mid>0 && state.mid<Math.max(state.before,after),JSON.stringify(state));
    if(!closing) assert.ok(await run("!settingsPanel.inert && settingsPanel.clientWidth>0"));
    return b;
  }
  function toolbar(b) {
    assert.ok(b.overflow<=1);
    assert.ok(b.play[2]/b.play[3]>.84 && b.play[2]/b.play[3]<1.18,"square transport keys");
    assert.ok(Math.abs(b.bank[3]-b.arrange[3])<=1);
    assert.ok(Math.abs(b.key[0]-b.slot[0])<=1);
    assert.ok(Math.abs(b.key[2]*4-b.rail[2])<=15,"four keys fill the strip");
    assert.ok(Math.abs(b.tempo[1]+b.tempo[3]-b.play[1]-b.play[3])<=1);
  }
  const studio=await read();
  await screenshot("studio-open");
  const closed=await toggle(true);
  await screenshot("studio-closed");
  const realClosed=await change("real");
  assert.equal(realClosed.panel[2],0);
  toolbar(realClosed);
  await screenshot("real-closed");
  const real=await toggle(false);
  toolbar(real);
  assert.deepEqual(real.button,studio.button);
  assert.deepEqual(realClosed.button,closed.button);
  await screenshot("real-open");
  assert.ok(await run(`Array.from(document.querySelectorAll(".scene-controls button,#settingsPanel .chip,#settingsPanel .sample-manager-btn"))
    .every(b=>getComputedStyle(b).boxShadow==="none" && getComputedStyle(b).backgroundImage==="none")`));
  assert.equal(await run("sceneCanvas.dataset.i18nAttr"),"aria-label:scene_scope");
  console.log("Desktop geometry",{studio:studio.button,real:real.button,closed:closed.button,realClosed:realClosed.button,play:real.play});
  await toggle(true);
  await toggle(false);
  await change("studio");
  // Reverse a closing transition in flight.
  await run("panelToggle.click()");
  await wait(65);
  await run("panelToggle.click()");
  await settled();
  assert.ok(await run("!settingsPanel.inert"));
  assert.equal((await read()).panel[2],studio.panel[2]);
  await change("real");
  await run(`sequence=Array.from({length:48},(_,i)=>({bank:i%4,repeat:i===38?12:1}));
    buildPlayOrder();renderSeqSlots();seekToBar(songBars)`);
  await wait(200);
  const long=await read();
  assert.equal(long.play[1],long.bank[1]);
  assert.equal(long.play[3],long.bank[3]);
  assert.ok(await run("Math.abs(songSeek.offsetWidth-bankTabs.closest('.top-bar').offsetWidth)<2"));
  await screenshot("real-scroll");
  assert.ok(await run(`(()=>{const rail=seqSlotsEl.querySelector('.song-rail');
    return !!document.getElementById('songSeek') && rail.scrollLeft>0 &&
      rail.lastElementChild.getBoundingClientRect().right<=rail.getBoundingClientRect().right+2})()`));
  await run("selectRhythm('Lo-Fi Hop')");
  await motion("reduce");
  await until("reducedMotion");
  for (const mode of ["pad","metro","seq"]) {
    await run(`switchView("${mode}")`);
    for(const expected of ["studio","real"]){
      const b=await change(expected);
      assert.ok(b.app[3]>0 && b.overflow<=1);
      if(mode!=="seq") await screenshot("desktop-"+mode+"-"+expected);
    }
  }
  for(const expected of ["studio","real"]) {
    await change(expected);
    await toggle(true,false,true);
    await toggle(false,false,true);
  }
  await motion("no-preference");
  await open({width:768,height:1024,touch:true,url});
  await run("setLanguage('en');selectRhythm('Lo-Fi Hop')");
  await wait(700);
  assert.equal((await read()).theme,"real");
  for(const expected of ["studio","real"]){
    const b=await change(expected);
    assert.ok(b.overflow<=1);
    assert.ok(await run("Array.from(panelToggle.querySelectorAll('svg')).some(s=>s.getBoundingClientRect().width>0)"));
    await screenshot("portrait-"+expected);
    await toggle(true,true);
    await toggle(false,true);
  }
  for(const mode of ["pad","metro","seq"]){
    await run(`switchView("${mode}")`);
    await wait(400);
    for(const expected of ["studio","real"]) await change(expected);
  }
  await size(1024,768);
  await wait(500);
  await screenshot("landscape-real");
  console.log("Both themes, presets, drawer transitions and reduced motion passed");
}).catch(error=>{console.error(error);process.exitCode=1});
