// node tools/prepare-commons.cjs <folder of extracted CC0 kits>
// Re-create only the selected, redistributable, single drum strikes. See samples/Commons/SOURCES.md.
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
const source = process.argv[2];
assert.ok(source && fs.statSync(source).isDirectory(), "Supply the unpacked drum kit folder");
const folders = {
  Rock:"Big Rusty", Jazz:"Virtuosity Jazz", Brush:"Swirly Brushes",
  Latin:"Virtuosity Percussion", Seventies:"Gogodze Seventies", Analog:"SynthesizerPercussion-SFZ-20220718"
};
const targets = {Kick:.18, Snare:.144, "Hi-Hat":.057, "Tom Hi":.14, Rim:.11, Perc:.082, Ride:.065, Crash:.077};

function prepare(file, instrument) {
  const wav = fs.readFileSync(file);
  assert.equal(wav.toString("ascii",8,12), "WAVE");
  let fmt, start, end;
  for (let offset=12; offset+8<=wav.length;) {
    const size = wav.readUInt32LE(offset+4);
    const type = wav.toString("ascii",offset,offset+4);
    if (type === "fmt ") fmt = offset + 8;
    if (type === "data") { start = offset+8; end = start+size; break; }
    offset += 8 + size + (size & 1);
  }
  assert.ok(fmt && start && end <= wav.length, file);
  const channels = wav.readUInt16LE(fmt+2), rate = wav.readUInt32LE(fmt+4);
  assert.ok(wav.readUInt16LE(fmt) === 1 && wav.readUInt16LE(fmt+14) === 24 && rate === 48000);
  assert.ok(channels === 1 || channels === 2);
  const mono = new Float32Array((end-start)/(3*channels));
  let peak = 0;
  for (let i=0,p=start; i<mono.length; i++,p+=3*channels) {
    const left = wav.readIntLE(p,3);
    mono[i] = (channels === 1 ? left : (left+wav.readIntLE(p+3,3))/2) / 8388608;
    peak = Math.max(peak,Math.abs(mono[i]));
  }
  assert.ok(peak > .0001, file);
  const first = Math.max(0, mono.findIndex(x => Math.abs(x) > peak*.012) - 96);
  let last = mono.length;
  while (last>first && Math.abs(mono[last-1]) < peak*.001) last--;
  const limit = ["Crash","Ride"].includes(instrument) ? 3 : instrument === "Hi-Hat" ? 1.4 : 1.8;
  const count = Math.min(mono.length-first, last-first+1200, rate*limit);
  let sum = 0;
  const span = Math.min(count, rate*.1);
  for (let i=first;i<first+span;i++) sum += mono[i]*mono[i];
  const gain = Math.min(.94/peak,targets[instrument]/Math.sqrt(sum/span));
  const fade = Math.min(Math.floor(count*.15),Math.floor(rate*.12));
  const out = Buffer.alloc(44+2*count);
  out.write("RIFF"); out.writeUInt32LE(out.length-8,4); out.write("WAVEfmt ",8);
  out.writeUInt32LE(16,16); out.writeUInt16LE(1,20); out.writeUInt16LE(1,22);
  out.writeUInt32LE(rate,24); out.writeUInt32LE(rate*2,28); out.writeUInt16LE(2,32);
  out.writeUInt16LE(16,34); out.write("data",36); out.writeUInt32LE(count*2,40);
  for (let i=0;i<count;i++) {
    const release = Math.min(1,(count-1-i)/fade);
    const level = Math.min(1,i/8)*(.5-.5*Math.cos(Math.PI*release));
    out.writeInt16LE(Math.round(mono[first+i]*gain*level*32767),44+2*i);
  }
  return out;
}

global.window = {};
require(path.join(root, "data.js"));
const seen = new Set();
for (const [kit, pack] of Object.entries(folders)) {
  const folder = path.join(source, kit === "Analog" ? pack : pack+" - Audizer Free Drum Kit");
  const files = fs.readdirSync(folder,{recursive:true}).map(name=>path.join(folder,name));
  for (const [key, layers] of Object.entries(window.FOURFOUR_PRESETS.kits[kit].samples)) {
    for (const url of layers) {
      const dest = decodeURIComponent(url);
      if (!dest.startsWith("samples/Commons/"+kit+"/") || seen.has(dest)) continue;
      const name = path.basename(dest,".wav");
      const stem = kit === "Analog" ? name : pack+" - "+name;
      const file = files.find(f=>[stem+" (hard).wav",stem+".wav"].includes(path.basename(f)));
      assert.ok(file,stem);
      const audio = prepare(file,key);
      fs.mkdirSync(path.join(root,path.dirname(dest)),{recursive:true});
      fs.writeFileSync(path.join(root,dest),audio);
      seen.add(dest);
    }
  }
}
console.log("Prepared",seen.size,"mono WAV one-shots at 48 kHz");
