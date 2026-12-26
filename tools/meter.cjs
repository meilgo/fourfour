// Test-only PCM probe. Pull an all-zero output so this branch cannot double
// the audible mix. Keep measuring while the page thread is busy or reflowing.
function registerMeter() {
  registerProcessor("fourfour-test-meter",class extends AudioWorkletProcessor {
    process([channels]) {
      let peak=0;
      for (const samples of channels) {
        for (let i=0;i<samples.length;i++) peak=Math.max(peak,Math.abs(samples[i]));
      }
      this.port.postMessage([currentFrame/sampleRate,peak]);
      return true;
    }
  });
}

async function installMeter(source) {
  await ensureAudio();
  await audioCtx.audioWorklet.addModule("data:text/javascript,"+encodeURIComponent(source));
  const node=new AudioWorkletNode(audioCtx,"fourfour-test-meter");
  const meter=window.testMasterMeter={from:Infinity,through:-1,peak:0};
  node.port.onmessage=({data:[time,peak]})=>{
    if (time<meter.from) return;
    meter.through=time;
    meter.peak=Math.max(meter.peak,peak);
  };
  masterOut.connect(node).connect(audioCtx.destination);
}

// Attach once per fresh page. Trigger playback in the same JS job as the
// start marker and wait on the audio clock, including async preview setup.
async function attachMasterMeter(run,until) {
  await run("("+installMeter+")("+JSON.stringify("("+registerMeter+")()")+")");
  return async (trigger,duration=.2,ready)=>{
    await run("testMasterMeter.from=audioCtx.currentTime;testMasterMeter.peak=0;"+trigger);
    if (ready) await until(ready);
    const end=await run("audioCtx.currentTime");
    await until("testMasterMeter.through>="+(end+duration));
    return run("testMasterMeter.peak");
  };
}

module.exports={attachMasterMeter};
