// Check the quick picker and the sixteen-segment hardware light at the audio clock.
const {withBrowser} = require("./browser.cjs");
const assert = require("node:assert/strict");
const path = require("node:path");
const {pathToFileURL} = require("node:url");
withBrowser(async ({run, open, call, wait, until, warnings, screenshot, errors}) => {
  const url = process.argv.includes("--standalone")
    ? pathToFileURL(path.resolve(__dirname,"../../../FourFour.html")).href : undefined;
  await open({width:1520,height:830,url});
  await run("setLanguage('zh'); if(document.documentElement.dataset.theme!=='real')themeButton.click()");
  await wait(550);
  const top = ["Acoustic","808","Vinyl","Rock","Jazz","Analog"];
  const extra = ["Brush","Latin","Seventies"];
  assert.deepEqual(await run("[...sampleChips.children].map(el=>el.dataset.kit)"),top);
  assert.deepEqual(await run("[...kitMore.options].slice(1).map(el=>el.value)"),extra);
  const select = name => run(`kitMore.value=${JSON.stringify(name)};kitMore.dispatchEvent(new Event('change'));ensureAudio()`);
  for (const name of [...top,...extra]) {
    if (top.includes(name)) await run(`document.querySelector('[data-kit="${name}"]').click();ensureAudio()`);
    else await select(name);
    assert.equal(await run("currentKit"),name);
    assert.ok(await run("instruments.every(k=>kits[currentKit].samples[k].every((_,i)=>sampleBuffers[k]?.[i]?.duration>0))"));
    assert.equal(await run("document.querySelectorAll('#sampleChips .active,.kit-more.active').length"),1);
    assert.equal(await run("kitMore.value"),extra.includes(name)?name:"");
  }
  await run("kits['User <kit>']=structuredClone(kits.Rock);renderSampleChips()");
  await select("User <kit>");
  assert.equal(await run("kitMoreLabel.textContent"),"User <kit>");
  await run("setLanguage('en');setLanguage('zh')");
  assert.equal(await run("kitMore.value"),"User <kit>");
  await select("Latin");
  assert.ok(await run("kitMoreLabel.textContent==='拉丁打击乐' && channelDisplayName(getDefaultChannel(7))==='康加鼓'"));
  await screenshot("more-kits");
  await run("selectRhythm('Lo-Fi Hop')");
  assert.equal(await run("currentKit"),"Vinyl");
  await run("setVolume(.8);setScheme('aura');visualizer.clear()");
  const levels = await run(`(async()=>{
    const start = audioCtx.currentTime+.25;
    const levels = [];
    playInstrument('Kick',start,1,'Kick',0,true);
    while(audioCtx.currentTime < start+.42) {
      await new Promise(requestAnimationFrame);
      levels.push([audioCtx.currentTime-start,Number(beatRail.dataset.level)]);
    }
    return levels;
  })()`);
  assert.ok(levels.some(([age,level])=>age<-.05 && level===0));
  assert.ok(levels.every(([age,level])=>age>=0 || level===0),"light anticipated the note");
  assert.ok(levels.some(([age,level])=>age>=0 && level>=6),"no accent");
  assert.equal(levels.at(-1)[1],0);
  await run("start()");
  await until("Number(beatRail.dataset.level)>=4");
  await screenshot("beat-light");
  await run("setVolume(0)");
  await wait(180);
  assert.equal(await run("beatRail.dataset.level"),"0");
  await run("setVolume(.8);setScheme('off')");
  await wait(350);
  assert.equal(await run("beatRail.dataset.level"),"0");
  await run("stop();setScheme('aura');switchView('pad');dpHitPad(0)");
  await until("Number(beatRail.dataset.level)>0");
  await run("switchView('metro')");
  await until("!isLoadingAudio");
  await run("start()");
  await until("isPlaying && Number(beatRail.dataset.level)>0");
  await run("stop()");
  assert.equal(await run("beatRail.dataset.level"),"0");
  await call("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"reduce"}]});
  await until("reducedMotion");
  await run("start()");
  await wait(300);
  assert.equal(await run("beatRail.dataset.level"),"0");
  await run("stop()");
  assert.deepEqual(errors,[]);
  assert.deepEqual(warnings,[]);
  console.log("Quick kits, menu, voices, actual hit timing, decay, mute, pad, metronome and reduced motion passed");
}).catch(e=>{console.error(e);process.exitCode=1});
