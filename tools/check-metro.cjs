// node tools/check-metro.cjs [--standalone] with Node 22+ and Chrome.
// Measure rendered PCM on a silent branch of the master
// output. AudioWorklet timestamps stay on the audio clock even if the UI lags.
const assert = require("node:assert/strict");
const path = require("node:path");
const {pathToFileURL} = require("node:url");
const {withBrowser} = require("./browser.cjs");

function probeModule() {
  registerProcessor("meter-probe", class extends AudioWorkletProcessor {
    process(inputs) {
      let peak = 0;
      for (const channel of inputs[0]) {
        for (let i=0; i<channel.length; i++) peak = Math.max(peak, Math.abs(channel[i]));
      }
      this.port.postMessage([currentFrame/sampleRate, peak]);
      return true;
    }
  });
}

async function attachProbe(source) {
  await ensureAudio();
  // file:// pages have opaque origins, so their blob: modules fail CORS.
  await audioCtx.audioWorklet.addModule("data:text/javascript," + encodeURIComponent(source));
  const probe = new AudioWorkletNode(audioCtx, "meter-probe");
  masterOut.connect(probe).connect(audioCtx.destination);
  const blocks = [];
  probe.port.onmessage = ({data}) => blocks.push(data);
  window.meterTest = {
    get through() { return blocks.at(-1)?.[0] || 0; },
    events(from, to) {
      const notes = [];
      let last = -Infinity, peak = 0;
      for (const [time, value] of blocks) {
        if (time < from || time >= to) continue;
        peak = Math.max(peak, value);
        if (value < .001) continue;
        if (time - last > .015) notes.push({time, peak:value});
        else notes.at(-1).peak = Math.max(notes.at(-1).peak, value);
        last = time;
      }
      return {notes, peak};
    },
    mode(name) { document.querySelector('[data-mode="' + name + '"]').click(); },
    tempo(n) {
      topBpmValue.value = n;
      topBpmValue.dispatchEvent(new Event("change"));
    },
    choose(group, name) { [...group.children].find(b=>b.textContent===name).click(); },
    labels:[],
    // Act while a previously scheduled tick is still in the lookahead window.
    changeAhead(kind) {
      return new Promise((resolve, reject) => {
        const start = performance.now();
        const timer = setInterval(() => {
          const now = audioCtx.currentTime;
          const entry = metro.queue.find(q => q.time > now);
          if (performance.now()-start > 6000) {
            clearInterval(timer);
            return reject(Error("No future " + kind + " pulse to edit"));
          }
          if (!entry || entry.time-now <= .05) return;
          if (kind === "mute" && (entry.beat !== 1 || entry.part)) return;
          if (kind === "faster" && entry.part !== 1) return;
          clearInterval(timer);
          const beat = entry.beat, remaining = entry.time-now;
          if (kind === "mute") metroBeats.children[1].click();
          else this.tempo(kind === "faster" ? 220 : 40);
          resolve({now, beat, remaining});
        }, 4);
      });
    }
  };
  new MutationObserver(() => {
    const current = metroBeats.querySelector(".now");
    if (current) meterTest.labels.push([Number(metroBeat.textContent), Number(current.textContent)]);
  }).observe(metroBeat, {childList:true});
}

// A = accented click, n = normal click, s = subdivision, - = silence.
function expectPattern(signal, step, pattern) {
  assert.ok(signal.notes.length, "No sound at the master output");
  const first = signal.notes[0].time;
  const events = signal.notes.filter(n => n.time < first + (pattern.length-.5)*step);
  const actual = events.map(n => [(n.time-first).toFixed(4), n.peak.toFixed(4)]);
  const trace = pattern + " at " + step.toFixed(4) + " s: " + JSON.stringify(actual);
  let index = 0;
  for (let i=0; i<pattern.length; i++) {
    if (pattern[i] === "-") continue;
    const note = events[index++];
    assert.ok(note && Math.abs(note.time-first-i*step) < .009, trace);
    const level = note.peak > .105 ? "A" : note.peak > .045 ? "n" : "s";
    assert.equal(level, pattern[i], trace);
  }
  assert.equal(events.length, index, trace);
  return actual;
}

withBrowser(async ({run, open, until, warnings}) => {
  const url = process.argv.includes("--standalone")
    ? pathToFileURL(path.resolve(__dirname, "../../../FourFour.html")).href : undefined;
  await open({url});
  await run("(" + attachProbe + ")(" + JSON.stringify("(" + probeModule + ")()") + ")");
  const stamp = code => run("(()=>{const t=audioCtx.currentTime;" + code + ";return t})()");
  async function read(from, length, skip=0) {
    await until("meterTest.through >= " + (from+length));
    return run("meterTest.events(" + (from+skip) + "," + (from+length) + ")");
  }
  async function silence(from, label, length=.4) {
    const {peak} = await read(from, length, .02);
    assert.ok(peak < 1e-6, label + " peak " + peak);
  }
  const stopped = "!isPlaying && !metro.output && !metro.queue.length && !metro.last && !metro.pulse" +
    " && !metroBeats.querySelector('.now') && !metroArm.hasAttribute('transform') && metroBeat.textContent==='1'";
  const mode = name => "meterTest.mode('" + name + "')";
  const select = (meter, div, tempo) =>
    "meterTest.choose(metroSigs,'" + meter + "'); meterTest.choose(metroDivs,'×" + div + "'); meterTest.tempo(" + tempo + ")";
  const song = "JSON.stringify({bankStates,sequence,currentBank,currentRhythm,currentKit,accentSteps})";
  const before = await run(song);
  await run(mode("metro"));
  assert.ok(await run("metro.active && clearBtn.disabled && !dpPadModeActive && !bankTabs.getClientRects().length"));
  assert.deepEqual(await run("[metroMeter.textContent,metroDivs.querySelector('.active').textContent]"), ["4/4","×1"]);
  const meters = {"2/4":"21", "3/4":"211", "4/4":"2111", "5/4":"21111",
    "6/8":"211211", "7/8":"2111111", "9/8":"211211211", "12/8":"211211211211"};
  for (const [name, levels] of Object.entries(meters)) {
    await run("meterTest.choose(metroSigs,'" + name + "')");
    assert.deepEqual(await run(`[metroMeter.textContent,metroSigs.querySelectorAll('[aria-pressed=true]').length,
      [...metroBeats.children].map(b=>b.dataset.level).join("")]`), [name,1,levels]);
  }
  const tapped = await run(`(async()=>{
    const t=performance.now(); metroTap.click();
    await new Promise(resolve=>setTimeout(resolve,400));
    const interval=performance.now()-t; metroTap.click();
    return [bpm,Math.round(60000/interval),+metroTempo.textContent,+topBpmValue.value];
  })()`);
  assert.ok(Math.abs(tapped[0]-tapped[1])<=1 && tapped[0]===tapped[2] && tapped[0]===tapped[3]);
  await run(select("6/8", 2, 200));
  assert.deepEqual(await run(`Array.from({length:3},()=>{
    metroBeats.children[0].click();
    return metroBeats.children[0].dataset.level;
  })`), ["1","0","2"]);
  await run("metroBeats.children[1].click(); meterTest.labels.length=0");
  let mark = await stamp("playBtn.click()");
  const compound = await read(mark, 2.12);
  const trace = expectPattern(compound, .15, "As--nsAsnsnsA");
  assert.deepEqual(await run("meterTest.labels.slice(0,7)"), [1,2,3,4,5,6,1].map(n=>[n,n]));
  console.log("Eight meters, TAP, 6/8 ×2 and silent beat OK. Measured time and peak", trace);

  mark = await stamp("volumeIconBtn.click()");
  await silence(mark, "Master mute", .55);
  assert.ok(await run("isPlaying && isMuted"));
  mark = await stamp("volumeIconBtn.click()");
  assert.ok((await read(mark, .58)).peak > .01, "Unmute did not restore clicks");
  mark = await stamp(select("3/4", 3, 180));
  expectPattern(await read(mark, 1.25, .02), 1/9, "AssnssnssA");
  mark = await stamp("restartBtn.click()");
  expectPattern(await read(mark, .61, .02), 1/9, "Assn");
  mark = await stamp("playBtn.click()");
  await silence(mark, "Pause");
  assert.ok(await run(stopped));
  console.log("Master mute, live meter change, triplets, restart and pause OK");

  await run(select("4/4", 1, 180) + "; playBtn.click()");
  const mute = await run("meterTest.changeAhead('mute')");
  await silence(mute.now, "Upcoming beat muted", .22);
  assert.ok(await run("metroBeats.children[1].dataset.level==='0'"));
  await run("playBtn.click();" + select("2/4", 4, 40) + "; playBtn.click()");
  const change = await run("meterTest.changeAhead('faster')");
  const accelerated = await read(change.now, .76);
  expectPattern(accelerated, 60/220/4, change.beat === 0 ? "sssnsssA" : "sssAsssn");
  assert.deepEqual(await run("[bpm,+metroTempo.textContent,+topBpmValue.value]"), [220,220,220]);
  // The previous pulse can decay until 35 ms after this change. An uncancelled
  // click would arrive after 50–68 ms, well before the retimed one.
  const slower = await run("meterTest.changeAhead('slower')");
  const slow = await read(slower.now, .94, .04);
  assert.equal(slow.notes.length, 2, JSON.stringify(slow.notes));
  const [a,b] = slow.notes;
  assert.ok(Math.abs(a.time-slower.now-slower.remaining*220/40) < .03);
  assert.ok(Math.abs(b.time-a.time-.375) < .009);
  await run("meterTest.tempo(220)");
  console.log("Edited queued beat and live 40 → 220 → 40 BPM ×4 OK");

  for (const name of ["pad", "seq"]) {
    mark = await stamp(mode(name));
    await silence(mark, "Mode change to " + name);
    assert.ok(await run(stopped + " && !metro.active"));
    await run(mode("metro"));
    assert.ok(await run("metro.active && !metro.taps.length && !isPlaying"));
    if (name === "pad") {
      mark = await stamp("playBtn.click()");
      expectPattern(await read(mark, .58), 60/220/4, "Asssn");
    }
  }
  mark = await stamp("playBtn.click();" + mode("seq"));
  await silence(mark, "Mode switch during start");
  assert.ok(await run(stopped));
  assert.equal(await run(song), before);
  assert.deepEqual(warnings, []);
  console.log("Both mode switches, cancelled start, no remaining output or sequencer changes");
}).catch(error => { console.error(error); process.exitCode = 1; });
