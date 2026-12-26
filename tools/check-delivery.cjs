// node tools/check-delivery.cjs — no live site or cloud service required.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const {withBrowser} = require("./browser.cjs");
const root = path.resolve(__dirname, "..");
const cos = "https://fourfour-samples-1333371641.cos.ap-guangzhou.myqcloud.com";
global.window = {};
require("../data.js");
const presets = window.FOURFOUR_PRESETS.kits;

function paths(kit) {
  const extra = Object.values(kit.channels || {}).flat().flatMap(ch => ch.samples);
  return [...new Set([...Object.values(kit.samples).flat(), ...extra])].sort();
}

// Chromium resolves *.localhost to loopback. The app treats that subdomain
// as a public host, so both URL policies can run against the same local files.
async function serve() {
  const files = new Map([["/","index.html"]]);
  const page = fs.readFileSync(path.join(root,"index.html"),"utf8");
  for (const [,file] of page.matchAll(/(?:href|src)="([\w-]+\.(?:js|css))[?"]/g)) files.set("/"+file,file);
  for (const ref of Object.values(presets).flatMap(paths)) {
    const file = decodeURIComponent(ref);
    files.set("/"+file,file);
  }
  const types = {".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript",".wav":"audio/wav"};
  const server = http.createServer((req,res) => {
    let file;
    try { file = files.get(decodeURIComponent(req.url.split("?")[0])); } catch {}
    if (!file) return res.writeHead(404).end();
    res.setHeader("Content-Security-Policy","default-src 'self' blob: data:; style-src 'self' 'unsafe-inline'");
    res.setHeader("Content-Type",types[path.extname(file).toLowerCase()]);
    fs.createReadStream(path.join(root,file)).on("error",()=>res.destroy()).pipe(res);
  });
  await new Promise((resolve,reject) => {
    server.once("error",reject);
    server.listen(0,"127.0.0.1",resolve);
  });
  return server;
}

// Record the requested origin *before* redirecting COS to the local WAV.
// The real fetch, response reader, decoder and kit cache stay in use.
function intercept(cos) {
  const fetchLocal = window.fetch.bind(window);
  const state = window.delivery = {
    calls:[], mode:"ok", target:"",
    reset(mode="ok", target="") {
      this.mode=mode;
      this.target=target;
      this.calls.length=0;
    }
  };
  window.fetch = async (url,options={}) => {
    const u = new URL(url,location.href);
    if (u.protocol === "data:" || u.protocol === "blob:") {
      state.calls.push({url:u.protocol});
      return fetchLocal(url,options);
    }
    const cloud = u.origin === cos;
    if ((!cloud && u.origin !== location.origin) || !u.pathname.startsWith("/samples/")) {
      throw Error("Unexpected request " + u.href);
    }
    const call = {url:u.href,cache:options.cache};
    state.calls.push(call);
    if (!state.target || u.pathname === state.target) {
      if (state.mode === "offline") return new Response("",{status:503});
      if (cloud) {
        if (state.mode === "http") return new Response("",{status:404});
        if (state.mode === "network") throw TypeError("Network unavailable");
        if (state.mode === "invalid") return new Response("<html>error</html>",{status:200});
        if (state.mode === "slow") {
          const data = new Uint8Array(await (await fetchLocal(u.pathname)).arrayBuffer());
          return new Response(new ReadableStream({
            async start(output) {
              output.enqueue(data.slice(0,128));
              await new Promise(resolve=>setTimeout(resolve,1700));
              output.enqueue(data.slice(128,256));
              await new Promise(resolve=>setTimeout(resolve,1700));
              output.enqueue(data.slice(256));
              output.close();
            }
          }));
        }
        if (state.mode === "stall") {
          // Headers arrived, but reading the response body hangs.
          options.signal.addEventListener("abort", () => { call.aborted=true; }, {once:true});
          return {ok:true, arrayBuffer:()=>new Promise(()=>{})};
        }
      }
    }
    return fetchLocal(u.pathname+u.search,options);
  };
}

async function check({open,run,call,until,warnings},port) {
  const site = "http://delivery.localhost:"+port;
  const local = "http://127.0.0.1:"+port;
  const kick = "/"+presets.Rock.samples.Kick[0];
  const source = cos+kick;
  const urls = () => run("delivery.calls.map(c=>c.url)");
  const reset = (mode,target) => run(`delivery.reset(${JSON.stringify(mode)},${JSON.stringify(target)})`);
  await call("Network.setBlockedURLs",{urls:["https://*","*myqcloud.com/*"]});
  await call("Page.addScriptToEvaluateOnNewDocument",{source:"("+intercept+")("+JSON.stringify(cos)+")"});
  await open({url:site+"/"});
  assert.equal(await run("SAMPLE_BASE"),cos);
  const names = ["Rock","Jazz","Analog","Brush","Latin","Seventies","808","Vinyl","Acoustic"];
  assert.deepEqual(await run("Object.keys(kits).sort()"),names.slice().sort());
  const unique = new Set();
  for (const name of names) {
    const missing = await run(`(async () => {
      delivery.reset();
      setKit(${JSON.stringify(name)});
      await ensureAudio();
      const channels = getAllChannelsForKit(kits[currentKit]);
      await Promise.all(channels.map(loadChannelBuffers));
      return channels.flatMap(ch=>ch.samples.filter((_,i)=>!(sampleBuffers[ch.key]?.[i]?.duration>0)));
    })()`);
    assert.deepEqual(missing,[],name+" failed to decode");
    const expected = paths(presets[name]).map(ref => cos+"/"+ref);
    assert.deepEqual((await urls()).sort(),expected,name+" should request every voice from COS");
    expected.forEach(url=>unique.add(url));
  }
  console.log("All nine kits requested and decoded",unique.size,"distinct WAVs from simulated COS");

  for (const mode of ["http","network","invalid","stall"]) {
    await reset(mode);
    const duration = await run("decodeSample(kits.Rock.samples.Kick[0]).then(b=>b.duration)");
    assert.ok(duration>0,mode);
    assert.deepEqual(await urls(),[source,site+kick],mode+" must fall back exactly once");
    if (mode==="stall") assert.ok(await run("delivery.calls[0].aborted"),"stalled request was not cancelled");
  }
  await reset("slow");
  assert.ok(await run("decodeSample(kits.Rock.samples.Kick[0]).then(b=>b.duration>0)"));
  assert.deepEqual(await urls(),[source],"a progressing transfer must not restart at three seconds");
  await reset("stall");
  assert.equal(await run(`(async () => {
    const controller = new AbortController();
    const task = decodeSample(kits.Rock.samples.Kick[0],audioCtx,controller.signal);
    controller.abort();
    try { await task; return "resolved"; } catch (e) { return e.name; }
  })()`),"AbortError");
  assert.deepEqual(await urls(),[source],"a cancelled request must not fall back");
  assert.ok(await run("delivery.calls[0].aborted"));
  await reset();
  assert.equal(await run(`(async () => {
    const controller = new AbortController();
    controller.abort();
    try { await decodeSample(kits.Rock.samples.Kick[0],audioCtx,controller.signal); }
    catch (e) { return e.name; }
  })()`),"AbortError");
  assert.deepEqual(await urls(),[],"a previously cancelled import must not start any fetch");
  assert.equal(await run(`(async () => {
    const controller = new AbortController();
    // AudioContext.decodeAudioData cannot be aborted. Model a caller closing
    // the importer after fetch completed, while native decoding is pending.
    const pending = {decodeAudioData() {
      controller.abort();
      return new Promise(()=>{});
    }};
    try { await decodeSample(kits.Rock.samples.Kick[0],pending,controller.signal); }
    catch (e) { return e.name; }
  })()`),"AbortError");
  assert.deepEqual(await urls(),[source],"cancellation in the decoder must not start a second request");
  assert.deepEqual(warnings,[]);
  console.log("HTTP, network, invalid WAV, stalled body and explicit cancellation passed");

  const click = name => run(`document.querySelector('#sampleChips [data-kit="${name}"]').click()`);
  await run("pads[0][1].click()");
  assert.ok(await run("layerAt(currentBank,0,1)>0"));
  await reset("offline",kick);
  await click("Rock");
  await until("currentKit==='Rock' && !isLoadingAudio");
  assert.ok(await run("!sampleBuffers.Kick?.[0] && sampleBuffers.Snare[0].duration>0 && !loadPromise"));
  assert.ok(await run("!sampleLoadRetry.hidden && !sampleLoadRetry.disabled && layerAt(currentBank,0,1)>0"));
  assert.deepEqual((await urls()).filter(url=>url.endsWith(kick)),[source,site+kick]);
  assert.deepEqual(warnings.splice(0).filter(w=>!w.includes(kick)),[]);
  const snapshot = "JSON.stringify([currentKit,currentRhythm,bpm,serializeAllBanks(),sequence])";
  const before = await run(snapshot);
  await run("delivery.snare = sampleBuffers.Snare[0]; delivery.reset()");
  await click("Rock");
  await until("!isLoadingAudio && !!sampleBuffers.Kick?.[0]");
  assert.deepEqual(await urls(),[source],"retry should request only the missing sample");
  assert.equal(await run("delivery.calls[0].cache"),"reload");
  assert.ok(await run("delivery.snare===sampleBuffers.Snare[0] && sampleLoadRetry.hidden"));
  assert.equal(await run(snapshot),before);
  console.log("Re-selecting a partial kit retries the failed layer and preserves edits");

  // The secondary picker cannot dispatch a change by re-selecting its
  // current value. Exercise its explicit retry button as well.
  const brush = "/"+presets.Brush.samples.Snare[0];
  await reset("offline",brush);
  await run("kitMore.value='Brush';kitMore.dispatchEvent(new Event('change'))");
  await until("currentKit==='Brush' && !isLoadingAudio");
  assert.ok(await run("!sampleBuffers.Snare?.[0] && !sampleLoadRetry.hidden && !sampleLoadRetry.disabled"));
  assert.deepEqual(warnings.splice(0).filter(w=>!w.includes(brush)),[]);
  await reset();
  await run("sampleLoadRetry.click()");
  await until("!isLoadingAudio && !!sampleBuffers.Snare?.[0]");
  assert.deepEqual(await urls(),[cos+brush]);
  assert.ok(await run("sampleLoadRetry.hidden && kitMore.value==='Brush' && layerAt(currentBank,0,1)>0"));

  const jazz = "/"+presets.Jazz.samples.Kick[0];
  await reset("stall",jazz);
  await click("Jazz");
  await until(`delivery.calls.some(c=>c.url===${JSON.stringify(cos+jazz)})`);
  await click("Analog");
  await until("currentKit==='Analog' && !isLoadingAudio");
  const stale = (await run("delivery.calls")).filter(c=>c.url.endsWith(jazz));
  assert.equal(stale.length,1);
  assert.ok(stale[0].aborted,"switching kits must cancel the old request");
  console.log("Secondary picker retry and cancellation on kit switch passed");

  // Simulate an upgrade with a saved custom kit and a real user upload in
  // IndexedDB. Reopen through the normal startup path, including user channels.
  const old = [kick.slice(1),kick,"."+kick,source.replace("https:","http:"),source.slice(6)];
  await run(`(async () => {
    const pulse = encodeWav(new Float32Array(2205).fill(.1),null,22050);
    await idbPutBlob("us7",pulse);
    const samples = ${JSON.stringify(old)};
    const kit = {samples:{Kick:[...samples,"us7"]},channels:{4:[{key:"Extra",samples:[samples[1]]}]}};
    localStorage.setItem(KIT_STORAGE_KEY,JSON.stringify({v:KIT_STORAGE_VERSION,kits:{Saved:kit}}));
    localStorage.setItem(USER_SAMPLE_KEY,JSON.stringify({library:[{id:"us7",name:"pulse.wav"}],
      channels:[{key:"uc7",samples:["us7",samples[0]]}]}));
  })()`);
  await open({url:site+"/"});
  await run("userSamplesReadyPromise");
  assert.deepEqual(await run("kits.Saved.samples.Kick"),[...old.map(()=>source),"us7"]);
  assert.deepEqual(await run("kits.Saved.channels[4][0].samples"),[source]);
  assert.deepEqual(await run("kits.Saved.channels.user[0].samples"),["us7",source]);
  await run("ensureAudio()");
  await reset();
  assert.ok(await run("loadChannelBuffers({key:'Uploaded',samples:['us7']})"));
  assert.deepEqual(await urls(),["blob:"]);
  assert.ok(await run("Math.abs(sampleBuffers.Uploaded[0].duration-.1)<.001"));
  console.log("Saved paths migrated, user-uploaded audio stayed local");

  await open({url:local+"/"});
  assert.equal(await run("SAMPLE_BASE"),"");
  const decodeOld = `decodeSample(${JSON.stringify(source)},new OfflineAudioContext(1,1,22050)).then(b=>b.duration)`;
  await reset();
  assert.ok(await run(decodeOld)>0);
  assert.deepEqual(await urls(),[local+kick]);
  await open();
  await reset();
  assert.ok(await run(decodeOld)>0);
  assert.deepEqual(await urls(),["data:"]);
  assert.deepEqual(warnings,[]);
  console.log("Local HTTP and file pages decoded old COS URLs without cloud requests");
}

async function main() {
  const server = await serve();
  try { await withBrowser(browser=>check(browser,server.address().port)); }
  finally { server.close(); server.closeAllConnections(); }
}
main().catch(error=>{console.error(error);process.exitCode=1;});
