// node --test test/loop.cjs
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

// The app is a single classic browser script. Run its actual recorder functions
// with a controllable clock, without starting the UI or decoding any samples.
const script = fs.readFileSync(path.resolve(__dirname, "../script.js"), "utf8");
const functions = `
  dpNearestStep dpFixedLen dpStartLoopRecord dpStopLoopRecord dpRecordHitToGrid
  dpEmptyGrid dpNewAccents dpCancelLayer stopSource dpDeleteLayer dpUndoLoopLayer
  dpPlayheadLoopLength dpLayersLength dpCloneLayers dpNoteChannel playLayersAt
  dpAccentNearestNote dpApplyAccentAt dpRestoreBanksSeq dpSnapshotRhythm
  dpSerializeSeq dpSerializeBanks buildDpArrangement advanceStep scheduleAudioStep
  playStep dpUpdateSoundingPads dpResetPlayhead saveDpLoopPref loadDpLoopPref
  dpRestartPlayback dpSyncArrangement
`.trim().split(/\s+/).map(name => {
  const body = script.match(new RegExp("^function " + name + "\\(.*?^\\}", "ms"));
  assert.ok(body, "Cannot find " + name);
  return body[0];
}).join("\n");

function machine() {
  const noop = () => {};
  const storage = new Map();
  const s = vm.createContext({
    STEPS:16, DP_ACCENT_SNAP_WIN:2, DP_LOOP_PREF_STORAGE_KEY:"pref",
    instruments:["Perc","Crash","Ride","Hi-Hat","Rim","Tom Hi","Snare","Kick"],
    audioCtx:{currentTime:0}, performance:{now:()=>s.audioCtx.currentTime * 1000},
    currentBank:0, currentKit:"808", mergedTimeline:false, bpm:120, nextNoteTime:0,
    dpPadModeActive:true, isPlaying:true, dpPlayArrangement:false, dpLoopRecording:false,
    dpLoopMode:"free", dpLoopBars:1, dpLoopLayers:[], dpReRecordIdx:-1, dpAccentMode:false,
    dpLoopCurrent:null, dpLastNote:null, dpNextTick:0, dpBanks:[], dpSeq:[],
    notesInQueue:[], activeSources:new Set(), sampleBuffers:{Kick:[], Conga:[], Snare:[]},
    dpUpdateLoopUI:noop, dpShowLoopHint:noop, dpShowHint:noop, dpClick:noop,
    dpSnapshotPads:()=>({}), dpSaveToRhythmSilent:noop, lightingScheme:"off",
    localStorage:{setItem:(k,v)=>storage.set(k,v),getItem:k=>storage.get(k)},
    getActiveChannel:()=>({key:"Rim"}), t:key=>key,
    stop:()=>{s.isPlaying=false; s.dpPlayArrangement=false;}, bankName:i=>"ABCDEFGH"[i],
    schedulerTimer:null,drawRaf:null,visualizer:{clear:noop},drawLoop:noop,
    scheduler:()=>{s.advanceStep(); s.scheduleAudioStep(s.currentStep,s.nextNoteTime);},
    openDialogModal:()=>{s.dialog=true;},
    emitted:[], playInstrument(name,when,layer,key,step,accent) {
      const source = {name,when,layer,key,accent,stop(){this.stopped=true;},disconnect:noop};
      s.activeSources.add(source);
      s.emitted.push(source);
      return source;
    },
  });
  vm.runInContext(functions,s);
  s.layer = (length=16,offset=0) => ({length,offset,grid:s.dpEmptyGrid(length),accents:s.dpNewAccents(length)});
  // Simulate the drawing cursor, plus lookahead crossing a loop boundary.
  s.at = (tick,fraction=0) => {
    const dt = 15/s.bpm;
    const note = i => ({tick:i,step:i%s.dpPlayheadLoopLength(),time:i*dt,hits:[]});
    s.dpLastNote = note(tick);
    s.notesInQueue = [1,2,3].map(d=>note(tick+d));
    s.audioCtx.currentTime = (tick+fraction)*dt;
  };
  return s;
}

test("free first take starts at the first hit, grows by bars and replaces same-cell hits", () => {
  const s = machine();
  s.dpStartLoopRecord();
  s.audioCtx.currentTime = 60;
  s.dpRecordHitToGrid(7,3,"Kick");
  s.audioCtx.currentTime += .02;
  s.dpRecordHitToGrid(7,1,"Conga");
  s.audioCtx.currentTime += 9;
  s.dpRecordHitToGrid(7,2,"Kick");
  s.dpStopLoopRecord();
  const [layer] = s.dpLoopLayers;
  assert.equal(layer.length,80);
  assert.equal(layer.accents[7].length,80);
  assert.equal(layer.grid[7][0],1);
  assert.equal(layer.grid[7][72],2);
  assert.equal(layer.channels[7][0],"Conga");
  assert.equal(layer.channels[7][72],"Kick");
  assert.equal(layer.grid.flat().filter(Boolean).length,2);
  assert.ok(!("rawHits" in layer));
});

test("free overdub follows the whole master span even after stop and a tempo change", () => {
  const s = machine();
  s.dpLoopLayers = [s.layer(),s.layer(16,16)];
  s.dpStartLoopRecord();
  s.at(20,.4);
  s.dpRecordHitToGrid(7,2,"Kick");
  s.at(31,.6);
  s.dpRecordHitToGrid(6,1,"Snare");
  s.bpm = 180;
  s.isPlaying = false;
  s.dpStopLoopRecord();
  const layer = s.dpLoopLayers[2];
  assert.equal(layer.length,32);
  assert.equal(layer.grid[7][20],2);
  assert.equal(layer.grid[6][0],1);
  assert.equal(layer.grid[7][0],0);
});

test("locked first take uses the scheduled click, including decode latency and rollover", () => {
  const s = machine();
  s.dpLoopMode = "locked";
  s.dpStartLoopRecord();
  s.notesInQueue = [{time:3,step:0,tick:0}, {time:3.125,step:1,tick:1}];
  s.audioCtx.currentTime = 3.015;
  s.dpRecordHitToGrid(7,3,"Kick");
  s.at(15,.51);
  s.dpRecordHitToGrid(7,2,"Kick");
  s.dpStopLoopRecord();
  assert.equal(s.dpLoopLayers[0].grid[7][0],2);
  assert.equal(s.dpLoopLayers[0].grid.flat().filter(Boolean).length,1);
});

test("locked overdub entered mid-bar preserves phase and can span multiple old cycles", () => {
  const s = machine();
  s.dpLoopMode = "locked";
  s.dpLoopBars = 3;
  s.dpLoopLayers = [s.layer(32)];
  s.at(21);
  s.dpStartLoopRecord();
  for (const tick of [21,36,59]) {
    s.at(tick);
    s.dpRecordHitToGrid(6,1,"Snare");
  }
  s.dpStopLoopRecord();
  const layer = s.dpLoopLayers[1];
  assert.equal(layer.offset,16);
  assert.equal(layer.length,48);
  assert.deepEqual(Array.from(layer.grid[6].keys()).filter(i=>layer.grid[6][i]),[5,20,43]);
  assert.equal(s.dpPlayheadLoopLength(),64);
});

test("re-record cancels only the selected queued source and keeps its offset and length", () => {
  const s = machine();
  const a = s.layer(64), b = s.layer(16,16);
  a.grid[7][16] = b.grid[7][0] = 1;
  s.dpLoopLayers = [a,b];
  s.at(15);
  s.notesInQueue[0].hits = s.playLayersAt(s.dpLoopLayers,16,2);
  s.dpReRecordIdx = 1;
  s.dpStartLoopRecord();
  assert.equal(s.emitted[0].stopped,undefined);
  assert.equal(s.emitted[1].stopped,true);
  assert.equal(s.notesInQueue[0].hits.length,1);
  s.at(21);
  s.dpRecordHitToGrid(6,2,"Snare");
  s.dpStopLoopRecord();
  const replacement = s.dpLoopLayers[1];
  assert.equal(s.dpLoopLayers[0],a);
  assert.equal(replacement.offset,16);
  assert.equal(replacement.length,16);
  assert.equal(replacement.grid[6][5],2);
  assert.equal(replacement.grid[7][0],0);
  s.dpReRecordIdx = 1;
  s.dpStartLoopRecord();
  s.dpStopLoopRecord();
  assert.equal(s.dpLoopLayers[1],replacement,"empty take erased an existing layer");
});

test("saved snapshots isolate accents, layers, channels and arrangement from subsequent edits", () => {
  const s = machine();
  s.dpStartLoopRecord();
  s.dpRecordHitToGrid(7,3,"Kick");
  s.dpStopLoopRecord();
  s.dpBanks = [{name:"A",length:16,layers:s.dpCloneLayers(s.dpLoopLayers)}];
  s.dpSeq = [{type:"bank",bank:0,repeat:2},{type:"rest",bars:1,repeat:1}];
  const snapshot = s.dpSnapshotRhythm();
  s.dpApplyAccentAt(7);
  assert.equal(s.emitted.at(-1).key,"Kick");
  assert.equal(s.emitted.at(-1).layer,3);
  assert.equal(s.dpLoopLayers[0].accents[7][0],1);
  s.dpLoopLayers[0].grid[7][0] = 1;
  s.dpBanks[0].layers[0].channels[7][0] = "Conga";
  s.dpSeq[0].repeat = 5;
  assert.equal(snapshot.layers[0].grid[7][0],3);
  assert.equal(snapshot.layers[0].accents[7][0],0);
  assert.equal(snapshot.banks[0].layers[0].channels[7][0],"Kick");
  assert.equal(snapshot.seq[0].repeat,2);
  s.dpRestoreBanksSeq(JSON.parse(JSON.stringify(snapshot)));
  s.dpBanks[0].layers[0].channels[7][0] = "Conga";
  assert.equal(snapshot.banks[0].layers[0].channels[7][0],"Kick");
  assert.equal(s.dpArrTotal,48);
});

test("arrangement repeats, rests and pad indicators use the audible bank, never the workspace", () => {
  const s = machine();
  const layer = s.layer(16,16);
  layer.grid[7][0] = 3;
  layer.channels = s.instruments.map(()=>({}));
  layer.channels[7][0] = "Conga";
  s.dpBanks = [{name:"A",length:32,layers:[layer]}];
  s.dpSeq = [{type:"bank",bank:0,repeat:2},{type:"rest",bars:1,repeat:1}];
  s.dpLoopLayers = [s.layer()];
  s.dpLoopLayers[0].grid[7].fill(1);
  s.dpPlayArrangement = true;
  s.dpResetPlayhead();
  s.DP_PAD_ROWS = [7];
  const flashes = [];
  s.dpPadEls = [{classList:{toggle:(name,on)=>{if (name==="sounding" && on) flashes.push(s.dpLastNote.tick);}}}];
  for (let i=0; i<100; i++) {
    s.advanceStep();
    s.scheduleAudioStep(s.currentStep,s.nextNoteTime);
    s.dpLastNote = s.notesInQueue.shift();
    s.dpUpdateSoundingPads(s.dpLastNote.step);
  }
  assert.deepEqual(flashes,[16,48,96]);
  assert.deepEqual(s.emitted.map(x=>[x.key,x.layer]),Array(3).fill(["Conga",3]));
});

test("accent chooses a matching voice when two different sounds share a pad and step", () => {
  const s = machine();
  for (const [value,key] of [[3,"Kick"],[1,"Conga"],[2,"Conga"]]) {
    s.dpStartLoopRecord();
    s.dpRecordHitToGrid(7,value,key);
    s.dpStopLoopRecord();
  }
  s.dpApplyAccentAt(7,"Conga",2);
  assert.deepEqual(s.dpLoopLayers.map(layer=>layer.accents[7][0]),[0,0,1]);
  assert.equal(s.emitted[0].key,"Conga");
  assert.equal(s.emitted[0].layer,2);
  assert.equal(s.emitted[0].accent,true);
  // A failed decode should not be heard as the newly assigned instrument.
  delete s.sampleBuffers.Conga;
  s.kits = {"808":{}};
  s.getAllChannelsForKit = () => [{key:"Conga"}];
  assert.equal(s.dpNoteChannel(s.dpLoopLayers[2],7,0),"Conga");
  s.getAllChannelsForKit = () => [];
  assert.equal(s.dpNoteChannel(s.dpLoopLayers[2],7,0),"Rim");
});

test("live arrangement edits keep the next beat and cancel removed bank audio", () => {
  const s = machine();
  const layer = s.layer();
  layer.grid[7].fill(1);
  const slot = {type:"bank",bank:0,repeat:3};
  s.dpBanks = [{name:"A",length:16,layers:[layer]}];
  s.dpSeq = [slot,{type:"rest",bars:1,repeat:1}];
  s.dpPlayArrangement = true;
  s.dpResetPlayhead();
  for (let i=0; i<23; i++) s.scheduler();
  s.audioCtx.currentTime = 2.7;
  const next = s.notesInQueue.find(note=>note.time>=2.7);
  assert.equal(next.repeat,1);
  s.dpSeq.reverse();
  s.dpSyncArrangement();
  const updated = s.notesInQueue[0];
  assert.equal(updated.slot,1);
  assert.equal(updated.time,next.time);
  assert.equal(updated.pos,next.pos);
  assert.equal(updated.repeat,next.repeat);
  assert.equal(updated.step,next.step+16);
  assert.ok(next.hits[0].source.stopped);
  s.dpSeq.pop();
  s.dpSyncArrangement();
  assert.equal(s.notesInQueue[0].hits.length,0);
  assert.equal(s.notesInQueue[0].step,0);
  s.dpSeq.pop();
  s.dpSyncArrangement();
  assert.equal(s.isPlaying,false);
});

test("old recordings still play and all eight selectable bar counts survive reload", () => {
  const s = machine();
  const layer = {length:16,grid:s.dpEmptyGrid(16)};
  layer.grid[7][0] = 1;
  const [copy] = s.dpCloneLayers([layer]);
  s.playLayersAt([copy],0,0);
  assert.equal(s.emitted[0].key,"Rim");
  assert.equal(s.emitted[0].accent,false);
  s.dpLoopMode = "locked";
  for (let bars=1; bars<=8; bars++) {
    s.dpLoopBars = bars;
    s.saveDpLoopPref();
    s.dpLoopBars = 0;
    s.loadDpLoopPref();
    assert.equal(s.dpLoopBars,bars);
  }
  s.dpLoopLayers = Array.from({length:8},()=>s.layer());
  s.dpStartLoopRecord();
  assert.equal(s.dialog,true);
  assert.equal(s.dpLoopRecording,false);
});
