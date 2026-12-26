// Opt in to a live, cold-browser check of the public test site. No local profile or account.
const {withBrowser} = require("./browser.cjs");
const assert = require("node:assert/strict");
withBrowser(async ({call,run,wait,until,errors,warnings})=>{
  await call("Page.addScriptToEvaluateOnNewDocument",{source:`{
    const request = window.fetch, network = window.__soundRequests = [];
    window.fetch = async function(url,opts){
      if(!String(url).includes("samples/")) return request(...arguments);
      const item={url:String(url),start:performance.now()};
      network.push(item);
      try {
        const res = await request(...arguments);
        item.code=res.status;
        item.type=res.headers.get("content-type");
        return res;
      } catch(e){item.error=e.message;throw e}
    };
  }`});
  await call("Page.navigate",{url:"https://beta.fourfour.cn/"});
  await wait(800);
  await until("!!document.querySelector('.app.loaded')");
  console.log(await run("[location.host, document.querySelector('script[src^=\"script.js\"]').src, currentKit]"));
  const incomplete=[], primary=new Set();
  for (const name of ["Rock","Jazz","Analog","Brush","Latin","Seventies","808","Vinyl","Acoustic","Rock"]) {
    const start=Date.now(), before=warnings.length;
    await run(`window.__soundRequests.length=0;setKit(${JSON.stringify(name)})`);
    for(let i=0;i<200 && await run("isLoadingAudio");i++) await wait(100);
    const state=await run(`(()=>{
      const missing=instruments.flatMap(k=>kits[currentKit].samples[k].filter((url,i)=>!sampleBuffers[k]?.[i]?.duration));
      const bad=__soundRequests.filter(r=>r.code!==200 || /^text/.test(r.type));
      const loaded=Object.values(sampleBuffers).flat().filter(buf=>buf?.duration>0).length;
      const primary=__soundRequests.filter(r=>r.url.startsWith(SAMPLE_COS+"/samples/")).map(r=>r.url);
      return {kit:currentKit,loading:isLoadingAudio,primary,requests:__soundRequests.length,loaded,missing:missing.length,bad:bad.slice(0,2)};
    })()`);
    for(const url of state.primary)primary.add(url);
    console.log(name,Date.now()-start+"ms",state.primary.length+" COS requests,",state.requests-state.primary.length+" retries,",state.loaded+" decoded");
    if(state.bad.length)console.log(state.bad);
    if(warnings.length>before)console.log(warnings.slice(before,before+1));
    if(state.kit!==name || state.loading || state.missing || !state.primary.length || !state.loaded) incomplete.push(name);
    if(state.loading)break;
  }
  assert.deepEqual(incomplete,[]);
  assert.equal([...primary].filter(url=>url.includes("/samples/Commons/")).length,82);
  assert.deepEqual(errors,[]);
}).catch(e=>{console.error(e);process.exitCode=1});
