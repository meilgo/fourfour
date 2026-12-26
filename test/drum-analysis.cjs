// node --test test/drum-analysis.cjs
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { scanDrumAudio, estimateDrumTiming, quantizeDrums, trackDrumPulses,
  arrangeDrumBars, repeatedDrumParts, drumBarCount, drumSourceTime,
  drumAnalysisChannels, drumSampleTone, drumToneExamples, matchDrumKit } = require("../drum-analysis.js");
global.window = {};
require("../data.js");
const { kits, instruments, patterns, patternSettings } = window.FOURFOUR_PRESETS;
const rate = 22050;
const lanes = ["Kick", "Snare", "Hi-Hat"];

// Average PCM over each output frame, including fractional boundaries for
// 48 kHz one-shots. The production importer uses the browser's resampler.
function sample(url) {
  const file = fs.readFileSync(path.resolve(__dirname, "..", decodeURIComponent(url)));
  const fmt = file.indexOf("fmt ") + 8, start = file.indexOf("data") + 8;
  assert.equal(file.readUInt16LE(fmt), 1);
  const ratio = file.readUInt32LE(fmt + 4) / rate;
  const channels = file.readUInt16LE(fmt + 2), bytes = file.readUInt16LE(fmt + 14) / 8;
  const stride = channels * bytes;
  const length = Math.floor(file.readUInt32LE(start - 4) / stride);
  const frames = Math.floor(length / ratio);
  return Float32Array.from({length: frames}, (_, i) => {
    let sum = 0;
    const lo = i*ratio, hi = Math.min(length,(i+1)*ratio);
    for (let k=Math.floor(lo); k<hi; k++) {
      const fraction = Math.min(hi,k+1)-Math.max(lo,k);
      for (let j=0; j<stride; j+=bytes) sum += fraction * file.readIntLE(start + k*stride + j, bytes);
    }
    return sum / (2 ** (bytes * 8 - 1) * channels * ratio);
  });
}

function mix(kit, grid, bpm, bars, offset = 0) {
  const audio = new Float32Array(Math.ceil(rate * (bars * 240 / bpm + offset)));
  for (const [lane, key] of lanes.entries()) {
    const sound = sample(kit.samples[key][0]);
    for (let bar = 0; bar < bars; bar++) {
      for (const step of grid[lane]) {
        const start = Math.round(rate * (offset + (bar * 16 + step) * 15 / bpm));
        for (let i = 0; i < sound.length && i + start < audio.length; i++) {
          audio[i + start] += sound[i] * .6 * (kit.channelGains?.[key] ?? 1);
        }
      }
    }
  }
  return audio;
}

function referenceKits() {
  return Object.entries(kits).filter(([name]) => name !== "Latin").map(([name,kit]) => ({
    name, tones:lanes.map(key => drumSampleTone(sample(kit.samples[key][0])))
  }));
}

function examples(events, options) {
  const tones = [[],[],[]];
  quantizeDrums(events, options, tones);
  return drumToneExamples(tones);
}

test("kit matching follows real attack spectra in overlapping, gain-scaled drum recordings", () => {
  const refs = referenceKits();
  const grid = [[0,6,8],[4,12],[0,2,4,6,8,10,12,14]];
  const options = {start:0,bpm:120,bars:4};
  for (const {name,tones} of refs) {
    assert.ok(tones.every(Boolean), name + " has three measurable voices");
    const audio = mix(kits[name],grid,120,4);
    for (let k=0; k<audio.length; k++) {
      // Same grid and backing for every kit, no filename, tempo or genre cues.
      audio[k] = .37 * (audio[k]+.055*Math.sin(k*.06)+.034*Math.sin(.31*k)*Math.sin(k*.0008));
    }
    const events = scanDrumAudio(audio,null,true);
    const result = matchDrumKit(examples(events,options),refs);
    assert.equal(result?.name,name);
    assert.ok(result.lanes.length >= 2);
  }
});

test("kit evidence follows the selected bars and mutes, uncertain or tied matches abstain", () => {
  const refs = referenceKits();
  const grid = [[0,6,8],[4,12],[0,2,4,6,8,10,12,14]];
  const audio = new Float32Array(8*rate);
  audio.set(mix(kits.Vinyl,grid,120,2));
  audio.set(mix(kits.Acoustic,grid,120,2),4*rate);
  const events = scanDrumAudio(audio,null,true);
  const options = {start:0,bpm:120,bars:2};
  assert.deepEqual(quantizeDrums(events,options),quantizeDrums(scanDrumAudio(audio),options));
  const first = examples(events,options);
  assert.equal(matchDrumKit(first,refs).name,"Vinyl");
  assert.equal(matchDrumKit(examples(events,{...options,start:4}),refs).name,"Acoustic");
  assert.equal(matchDrumKit(examples(events,{...options,sensitivity:[50,0,0]}),refs),null);
  const choices = [];
  assert.equal(matchDrumKit(first,refs.slice(0,1),choices),null);
  assert.deepEqual(choices,[]);
  assert.equal(matchDrumKit(first,[...refs, {...refs.find(r=>r.name==="Vinyl"),name:"Twin"}],choices),null);
  assert.deepEqual(choices,["Vinyl","Twin"]);
  assert.equal(matchDrumKit(first,[{name:"Broken",tones:[null,null,null]}]),null);
  assert.equal(drumSampleTone(new Float32Array(rate)),null);
});

// Use only the three supported lanes and layer 1 from each included kit.
for (const name of ["Rock", "Funk", "Techno", "House", "Hip-Hop", "Trap", "Drum & Bass", "Reggaeton"]) {
  test(name + " · tempo and four banks with overlapping hits", () => {
    const { kit, bpm } = patternSettings[name];
    const grid = lanes.map(key => patterns[name][instruments.indexOf(key)].map(hit => hit[0] ?? hit));
    const events = scanDrumAudio(mix(kits[kit] || kits.Acoustic, grid, bpm, 4));
    const timing = estimateDrumTiming(events, 100);
    assert.equal(timing.bpm, bpm);
    assert.equal(timing.start, 0);
    assert.deepEqual(quantizeDrums(events, {...timing, bars:4}), Array(4).fill(grid));
  });
}

test("leading silence, background tones and independent lane thresholds", () => {
  const grid = [[0,6,8], [4,12], [0,2,4,6,8,10,12,14]];
  const audio = mix(kits.Acoustic, grid, 127, 2, .32);
  for (let i = 0; i < audio.length; i++) {
    audio[i] += .15 * Math.sin(i * .06) + .05 * Math.sin(i * .3) * Math.sin(i * .0008);
  }
  const events = scanDrumAudio(audio);
  const timing = estimateDrumTiming(events, 100);
  assert.equal(timing.bpm, 127);
  assert.ok(Math.abs(timing.start - .32) < .02);
  assert.deepEqual(quantizeDrums(events, {...timing, bars:2}), [grid, grid]);
  const muted = quantizeDrums(events, {...timing, bars:1, sensitivity:[50,50,0]});
  assert.deepEqual(muted, [[grid[0],grid[1],[]]]);
});

test("silence, coincident attacks, rests, and the end of bank H", () => {
  const silent = scanDrumAudio(new Float32Array(rate));
  assert.deepEqual(estimateDrumTiming(silent, 97), {start:0, bpm:97});
  assert.deepEqual(quantizeDrums(silent, {start:0, bpm:97, bars:1}), [[[],[],[]]]);
  const events = [0, 1, 1.01, 16.875, 17].map(time => ({time, scores:[1,0,0]}));
  const banks = quantizeDrums(events, {start:1, bpm:120, bars:8});
  assert.equal(banks.length, 8);
  assert.deepEqual(banks[0][0], [0]);
  assert.deepEqual(banks[7][0], [15]);
  assert.equal(banks.flat(2).length, 2);
});

test("mono, antiphase stereo and center-only drums retain source channels for preview", () => {
  const grid = [[0,8], [4,12], [0,2,4,6,8,10,12,14]];
  const center = mix(kits.Acoustic, grid, 120, 2);
  const silence = new Float32Array(center.length);
  const original = center.slice();
  for (const channels of [
    [center],
    [center, center.map(v => -v)],
    [silence, silence, center, silence, silence, silence]
  ]) {
    const input = {numberOfChannels:channels.length, getChannelData:i=>channels[i]};
    const {mono, side} = drumAnalysisChannels(input);
    const events = scanDrumAudio(mono, side);
    assert.deepEqual(quantizeDrums(events, {start:0,bpm:120,bars:2}), [grid, grid]);
    structuredClone(mono, {transfer:[mono.buffer]});
    assert.deepEqual(center, original);
    assert.ok(silence.every(x => x===0));
  }
});

test("sustained backing, short kick attacks and hats only in the stereo difference", () => {
  const grid = [[0,6,8], [4,12], [0,2,4,6,8,10,12,14]];
  const bars = 4, bpm = 128, offset = .26;
  const tone = (hz, t) => Math.sin(2 * Math.PI * hz * t);
  const mid = new Float32Array(rate * (offset + bars * 240 / bpm));
  const side = new Float32Array(mid.length);
  for (let i = 0; i < mid.length; i++) {
    const t = i / rate;
    mid[i] = .08 * tone(205,t) + .049 * tone(745,t) + .018 * tone(1771,t);
  }
  // A held chord may have an onset at the boundary, but no repeated hits.
  const steady = quantizeDrums(scanDrumAudio(mid), {start:1, bpm, bars:3});
  assert.equal(steady.flat(2).length, 0);
  for (let bar = 0; bar < bars; bar++) {
    for (const [lane, row] of grid.entries()) {
      for (const step of row) {
        const start = Math.round((offset + 15 * (bar*16 + step) / bpm) * rate);
        for (let k = 0; k < rate*.2 && k+start < mid.length; k++) {
          const t = k / rate;
          if (lane === 0) mid[start+k] += .48 * tone(58,t) * Math.exp(-12*t);
          if (lane === 1) mid[start+k] += (.48 * tone(222,t) + .23 * tone(2210,t)) * Math.exp(-25*t);
          if (lane === 2) side[start+k] += .17 * tone(7000,t) * Math.exp(-65*t);
        }
      }
    }
  }
  for (const difference of [side, undefined]) {
    const events = scanDrumAudio(mid, difference);
    const timing = estimateDrumTiming(events, 100, 0, bars);
    assert.ok(Number.isFinite(timing.phase));
    assert.ok(Math.abs(timing.start - offset) < .025);
    assert.equal(timing.bpm, bpm);
    const expected = difference ? grid : [grid[0],grid[1],[]];
    assert.deepEqual(quantizeDrums(events, {...timing, bars}), Array(bars).fill(expected));
  }
});

test("live tempo drift, weak snare leakage, manual grid and muting", () => {
  const events = [], grid = [[0,6,8,14], [4,12], [0,2,4,6,8,10,12,14]];
  const bars = 8, start = 12, bpm = 137;
  for (let i = 0; i < bars * 16; i++) {
    const time = start + i*15/bpm + .068 * Math.sin(2 * Math.PI * i / 128);
    for (const [lane, row] of grid.entries()) {
      if (row.includes(i%16)) events.push({time, lane, strength:1.9});
    }
    if (i%2) events.push({time, lane:1, strength:.95});
  }
  const timing = estimateDrumTiming(events, 95, start-.1, bars);
  assert.ok(Math.abs(timing.bpm - bpm) <= 1);
  assert.deepEqual(quantizeDrums(events, {...timing, bars}), Array(bars).fill(grid));
  const manual = quantizeDrums(events, {start, bpm, bars, sensitivity:[50,0,50]});
  assert.notDeepEqual(manual[2][0], grid[0]);
  assert.ok(manual.every(bank => !bank[1].length));
});

test("a long accelerando stays aligned after the first eight bars", () => {
  const events = [], bars = 72;
  const grid = [[0,6,8],[4,12],[0,2,4,6,8,10,12,14]];
  let time = .4;
  for (let bar = 0; bar < bars; bar++) {
    for (let col = 0; col < 16; col++) {
      grid.forEach((row,lane) => {
        if (row.includes(col)) events.push({time,lane,strength:1.8});
      });
      time += 15/(125+bar*.2);
    }
  }
  const timing = estimateDrumTiming(events, 110);
  const pulses = trackDrumPulses(events, timing, time);
  assert.ok(Math.abs(pulses[2*bars-1] - (time - 120/139.2)) < .04);
  assert.deepEqual(quantizeDrums(events,{...timing, pulses, bars}), Array(bars).fill(grid));
});

test("five minutes of sparse drums keep a fractional tempo through the last sixteenth", () => {
  const bars = 154, bpm = 123.6, start = .33, duration = start + bars*240/bpm;
  const grid = [[0,6,8], [4,12,15], [0,2,4,6,8,10,12,14]];
  const events = [];
  for (let i=0; i<bars*16; i++) {
    const scores = grid.map(row => Number(row.includes(i%16)));
    if (scores.some(Boolean)) events.push({time:start+i*15/bpm, scores});
  }
  const fit = estimateDrumTiming(events, 100);
  assert.equal(fit.bpm, 124);
  const pulses = trackDrumPulses(events, fit, duration);
  const options = {...fit, pulses, bars};
  assert.deepEqual(quantizeDrums(events, options), Array(bars).fill(grid));
  assert.equal(drumBarCount(events, options, duration), bars);
  assert.ok(Math.abs(drumSourceTime(options, bars*16-1) - events.at(-1).time) < .01);
  // A manual override should continue to use the integer grid.
  assert.notDeepEqual(quantizeDrums(events, {...fit, bars}).at(-1), grid);
});

test("end selection ignores a sub-step rounding tail but retains pickups and rests", () => {
  const options = {start:0, bpm:120, pulses:Array.from({length:34}, (_,i)=>i*.9999)};
  const events = [{time:31.87, lane:0, strength:1.9}];
  for (const pulses of [options.pulses, undefined]) {
    const grid = {...options, pulses};
    assert.equal(drumBarCount(events, grid, 32.007), 16);
    assert.equal(drumBarCount(events, grid, 32.4), 17);
    assert.equal(drumBarCount([...events,{time:32.003,lane:0,strength:1.9}], grid, 32.007), 17);
    assert.equal(drumBarCount([], {...grid, pulses:undefined}, .007), 1);
  }
  const seconds = drumSourceTime(options, 32*8);
  assert.equal(drumBarCount(events, options, seconds + Number.EPSILON * seconds), 16);
});

test("exact reuse, run lengths, nonadjacent phrases and independently editable bars", () => {
  const a = [[0,8],[4,12],[0,2,4,6]], b = [[0,10],[4,14],[0,2,4]], rest = [[],[],[]];
  const song = [a,b,a,b,rest,...Array(32).fill(a)];
  const exact = arrangeDrumBars(song,"exact");
  assert.equal(exact.banks.length,3);
  assert.deepEqual(exact.order.slice(0,5),[0,1,0,1,2]);
  assert.deepEqual(exact.sequence.at(-1),{bank:0,repeat:32});
  assert.equal(arrangeDrumBars(song,"separate").banks.length,song.length);
  const split = arrangeDrumBars(song,"smart",new Set([1]));
  assert.notEqual(split.order[1],split.order[3]);
  assert.deepEqual(repeatedDrumParts([a,b,rest,a,b]),[{start:0,other:3,length:2}]);
  assert.deepEqual(repeatedDrumParts([a,b,rest,a,rest]),[]);
  assert.deepEqual(repeatedDrumParts(Array(8).fill(rest)),[]);
});

test("4 and 8 bank arrangements reconstruct every note, rest and variation", () => {
  const song = Array.from({length:90},(_,i) => [
    [0,3+i%11], [4,8+i%7], Array.from({length:i%9},(_,k)=>k*2)
  ]);
  song.splice(8,0,[[],[],[]]);
  song.push(song[0],song[0]);
  const rows = [7,5,3];
  for (const [mode,limit] of [["smart",8],["compact",4]]) {
    const {banks,sequence} = arrangeDrumBars(song,mode,new Set(),rows);
    assert.equal(banks.length,limit);
    const restored = sequence.flatMap(({bank,repeat,changes}) => {
      const bar = banks[bank].map((row,lane) => Array.from({length:16},(_,i)=>i)
        .filter(i=>changes?.[rows[lane]*16+i] ?? row.includes(i)));
      return Array(repeat).fill(bar);
    });
    assert.deepEqual(restored,song);
  }
});
