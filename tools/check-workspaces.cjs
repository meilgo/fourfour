// Exercise actual Chrome touch events, mode isolation and layout at tablet zoom.
const assert = require("node:assert/strict");
const {withBrowser} = require("./browser.cjs");

withBrowser(async ({call,run,until,wait,open,size,screenshot,warnings}) => {
  const mode = name => run(`document.querySelector('[data-mode="${name}"]').click()`);
  const rect = selector => run(`(() => {
    const r=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();
    return {x:r.x+r.width/2, y:r.y+r.height/2, width:r.width, height:r.height};
  })()`);
  const touch = (type,...points) => call("Input.dispatchTouchEvent", {
    type:"touch"+type, touchPoints:points.map(({x,y},id) => ({id,x,y})),
  });
  async function tap(selector) {
    await touch("Start",await rect(selector));
    await touch("End");
    await wait(80);
  }

  await open({width:1024,height:768,touch:true});
  assert.equal(await run("pointerCoarse"),true);
  await run("setLanguage('zh');setBpm(131);setTrackVolume(7,.35);toggleTrackMute(7);toggleTrackSolo(2);selectDialTrack(3)");
  await run("bankStates[0][7][0]=2; bankStates[1][7][0]=2; syncDomToBank(); ensureAudio()");
  const song = "JSON.stringify({bankStates,sequence,currentRhythm,currentBank,bpm,currentKit,trackVolumes,mutedTracks,soloTracks,dialTrack,kitChannelAssignments})";
  const before = await run(song);
  await run("playBtn.click()");
  await until("isPlaying");
  await mode("pad");
  await wait(500);
  assert.ok(await run("!isPlaying && !activeSources.size && !seqPlayArrangement && !mutedTracks.some(Boolean) && !soloTracks.some(Boolean)"));
  assert.ok(await run(`clearBtn.disabled && ['rhythmActions','rhythmGroup','rhythmNew','drumImportBtn','sequencerArea'].every(id=>!document.getElementById(id).getClientRects().length)`));
  assert.equal(await run("document.querySelectorAll('#rhythmChips .chip:not(.dp-rhythm-chip)').length"),0);
  await run("clearBtn.click(); saveRhythmBtn.click(); setBpm(93); setTrackVolume(7,.62);selectChannel(7,'Ride')");
  assert.ok(await run("clearConfirmModal.hidden && dialogModal.hidden && getActiveChannel(7).key==='Ride'"));
  await screenshot("pads-empty");

  await run("window.playedPads=[];window.hitOriginal=dpHitPad;dpHitPad=i=>{playedPads.push(i);hitOriginal(i)}");
  const first = await rect('[data-dp="0"]'), second = await rect('[data-dp="1"]');
  await touch("Start", first,second);
  await touch("End");
  await wait(150);
  assert.deepEqual(await run("playedPads.slice().sort()"),[0,1]);
  await touch("Start",first);
  await touch("Cancel");
  await touch("Start",second);
  await wait(570);
  await touch("End");
  assert.equal(await run("dpEditing?.index"),1);
  assert.deepEqual(await run("playedPads"),[0,1]);
  await tap(".dp-edit-layers button:nth-of-type(3)");
  assert.equal(await run("dpPadLayers[1]"),3);
  await screenshot("pads-edit");
  const grip = await rect(".editing .dp-handle.se");
  await touch("Start",grip);
  await touch("Move",{x:grip.x-32,y:grip.y-23});
  await touch("End");
  const smaller = await rect('[data-dp="1"]');
  assert.ok(Math.abs(second.width-smaller.width-32)<2 && Math.abs(second.height-smaller.height-23)<2,
    JSON.stringify({second,smaller}));
  await touch("Start",smaller);
  await touch("Move",{x:smaller.x+15,y:smaller.y+12});
  await touch("End");
  const moved = await rect('[data-dp="1"]');
  assert.ok(Math.abs(moved.x-smaller.x-15)<2 && Math.abs(moved.y-smaller.y-12)<2);
  await tap('.dp-edit-bar .primary');
  assert.ok(await run("!dpEditing && JSON.stringify(dpLayout)===JSON.stringify(dpLoadLayout())"));
  await run("dpHitPad=hitOriginal;dpLoopMode='locked';dpLoopBars=1;dpLoopBtn.click()");
  await until("dpLoopRecording && isPlaying");
  await touch("Start",first,moved);
  assert.ok(await run("!!dpLoopCurrent"),"record on touch down");
  await touch("End");
  await mode("metro");
  assert.ok(await run("!isPlaying && !dpLoopRecording && metro.active && clearBtn.disabled && gainDial.disabled && channelDial.disabled"));
  await mode("seq");
  assert.ok(await run("!clearBtn.disabled && !rhythmActions.hidden"));
  assert.equal(await run(song),before);
  await mode("pad");
  assert.ok(await run(`dpLoopLayers.length===1 && dpLoopLayers[0].grid[6].includes(3) &&
    getActiveChannel(7).key==='Ride' && bpm===93 && trackVolumes[7]===.62`));
  console.log("Two fingers, cancel, layer selection, drag, resize, recording and draft isolation passed");
  await run(`dpLoopLayers=Array.from({length:8},()=>dpCloneLayers(dpLoopLayers)[0]);
    dpBanks=Array.from({length:8},(_,i)=>({layers:dpCloneLayers(dpLoopLayers),length:16,name:bankName(i)}));
    dpSeq=Array.from({length:24},(_,i)=>({type:"bank",bank:i%8,repeat:1}));
    dpUpdateLoopUI();renderBankList();renderSeqSlots();dpShowLoopHint();setLanguage('en')`);
  for (const expected of ["studio","real"]) {
    await wait(420);
    const theme = await run("document.documentElement.dataset.theme");
    assert.equal(theme,expected);
    const bounds = await run(`(()=> {
      const area=document.querySelector('.main-area').getBoundingClientRect();
      const r=dpArrangePlayBtn.getBoundingClientRect();
      return [document.documentElement.scrollWidth,document.documentElement.scrollHeight,
        Math.round(area.right-r.right), padMode.scrollWidth-padMode.clientWidth,
        Math.round(padStage.getBoundingClientRect().bottom)];
    })()`);
    console.log(theme, bounds);
    await screenshot("pads-"+theme);
    assert.ok(bounds[0]<=1025 && bounds[2]>=-1 && bounds[3]<=1 && bounds[4]<=768);
    await run("themeButton.click()");
  }
  await size(768,1024);
  for (const expected of ["studio","real"]) {
    await wait(740);
    const theme = await run("document.documentElement.dataset.theme");
    assert.equal(theme,expected);
    if (await run("appEl.classList.contains('collapsed')")) await run("panelToggle.click()");
    await wait(350);
    for (const name of ["pad","seq","metro"]) {
      await mode(name);
      await wait(400);
      const stats = await run(`[document.documentElement.scrollWidth,document.documentElement.scrollHeight,
        Math.round(settingsPanel.getBoundingClientRect().right),
        Math.round(panelToggle.getBoundingClientRect().right),
        Math.round(document.querySelector('.main-area').getBoundingClientRect().right)]`);
      console.log("Portrait",theme,name,stats);
      await screenshot("portrait-"+theme+"-"+name);
      assert.ok(stats[0]<=769 && stats[2]<=769 && stats[3]<=769 && stats[4]<=769);
    }
    await mode("pad");
    await run("themeButton.click()");
  }
  await open({});
  await mode("pad");
  await wait(500);
  await screenshot("pads-desktop");
  await run("dpPadEls[0].dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,clientX:95,clientY:260}))");
  assert.ok(await run("!!dpMenu && !!dpMenu.querySelector('.dp-layer-num')"));
  await mode("seq");
  assert.ok(await run("!dpMenu && !dpPadModeActive"));
  assert.deepEqual(warnings,[]);
  console.log("Pad controls, long chains and all themes passed");
}).catch(error => { console.error(error); process.exitCode=1; });
