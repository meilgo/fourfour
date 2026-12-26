const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.resolve(__dirname, "../script.js"), "utf8");
const loadChannel = source.slice(source.indexOf("async function loadChannelBuffers("),source.indexOf("async function loadSamples("));
const resetKit = source.slice(source.indexOf("function resetKitAudio("),source.indexOf("function setKit("));

function fixture(decodeSample) {
  const context = vm.createContext({
    sampleBuffers:Object.create(null),pendingDecodes:new WeakMap(),
    audioCtx:{},AbortController,kitLoadController:new AbortController(),loadPromise:null,
    sampleLoadRetry:{hidden:true},failedSampleChannels:new Set(),
    decodeSample,resolveSampleRef:url=>url,console:{warn(){}},
  });
  vm.runInContext(loadChannel+resetKit,context);
  return context;
}

test("concurrent channel reads await the same decode, even before the first layer is ready", async () => {
  const requests = [];
  const app = fixture(url => new Promise(resolve => requests.push(() => resolve(url))));
  const channel = {key:"Kick", samples:["first","second"]};
  const first = app.loadChannelBuffers(channel);
  let secondDone = false;
  const second = app.loadChannelBuffers(channel).then(ok => {secondDone = ok});
  assert.equal(requests.length,2);
  requests[1]();
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(secondDone,false);
  requests[0]();
  await Promise.all([first,second]);
  assert.equal(secondDone,true);
  assert.deepEqual([...app.sampleBuffers.Kick],channel.samples);
});

test("failed first and last layers keep their indices and only gaps retry",async () => {
  const requests = [];
  const app = fixture(async url => {
    requests.push(url);
    if (requests.length<=3 && url!=="mid") throw Error("simulated read failure");
    return url;
  });
  const channel = {key:"Snare", samples:["low","mid","high"]};
  assert.equal(await app.loadChannelBuffers(channel),false);
  assert.equal(app.sampleLoadRetry.hidden,false);
  assert.deepEqual([...app.failedSampleChannels],["Snare"]);
  assert.deepEqual([...app.sampleBuffers.Snare],[undefined,"mid",undefined]);
  assert.equal(await app.loadChannelBuffers(channel),true);
  assert.equal(app.sampleLoadRetry.hidden,true);
  assert.equal(app.failedSampleChannels.size,0);
  await app.loadChannelBuffers(channel);
  assert.deepEqual(requests,["low","mid","high","low","high"]);
  assert.deepEqual([...app.sampleBuffers.Snare],channel.samples);
});

test("stale reads cannot replace the current kit or a reconfigured channel",async () => {
  const pending = {};
  const app = fixture(url => new Promise(resolve => pending[url]=resolve));
  const read = samples => app.loadChannelBuffers({key:"Kick",samples});
  const first = read("oldKit");
  app.sampleBuffers = Object.create(null);
  const second = read("oldChannel");
  delete app.sampleBuffers.Kick;
  const third = read("newChannel");
  pending.newChannel("current");
  await third;
  pending.oldKit("wrongKit");
  pending.oldChannel("wrongChannel");
  await Promise.all([first,second]);
  assert.deepEqual([...app.sampleBuffers.Kick],["current"]);
});

test("an entirely failed channel is removed and can be retried",async () => {
  const app = fixture(async () => {throw Error("network")});
  const channel = {key:"Ride",samples:["ride"]};
  assert.equal(await app.loadChannelBuffers(channel),false);
  assert.equal(app.sampleBuffers.Ride,undefined);
  app.decodeSample = async url => url;
  assert.equal(await app.loadChannelBuffers(channel),true);
  assert.equal(app.sampleBuffers.Ride[0],"ride");
});

test("switching kits aborts all outstanding layers without surfacing stale errors", async () => {
  const signals=[], warnings=[];
  const app=fixture((url,context,signal)=>{
    if (url==="new") return Promise.resolve(url);
    signals.push(signal);
    return new Promise((resolve,reject)=>{
      signal.addEventListener("abort",()=>reject(signal.reason),{once:true});
    });
  });
  app.console.warn=(...args)=>warnings.push(args);
  const old=app.loadChannelBuffers({key:"Kick",samples:["old","old alternative"]});
  assert.equal(signals.length,2);
  app.resetKitAudio();
  assert.ok(signals.every(signal=>signal.aborted));
  assert.equal(app.kitLoadController.signal.aborted,false);
  const current=app.loadChannelBuffers({key:"Kick",samples:["new"]});
  assert.deepEqual(await Promise.all([old,current]),[false,true]);
  assert.deepEqual([...app.sampleBuffers.Kick],["new"]);
  assert.deepEqual(warnings,[]);
  assert.equal(app.sampleLoadRetry.hidden,true);
  assert.equal(app.failedSampleChannels.size,0);
});
