// Copy the analysis signal before transferring it. The original AudioBuffer
// stays intact for playback. Multichannel recordings can have drums only in
// the center or surround channels, so include them in the mono sum.
function drumAnalysisChannels(buffer) {
  const channels = buffer.numberOfChannels;
  const mono = buffer.getChannelData(0).slice();
  if (channels === 1) return {mono};
  const side = new Float32Array(mono.length);
  const right = buffer.getChannelData(1);
  let leftSum = 0, rightSum = 0;
  for (let i = 0; i < mono.length; i++) {
    leftSum += Math.abs(mono[i]);
    rightSum += Math.abs(right[i]);
    side[i] = (mono[i] - right[i]) / 2;
    mono[i] = (mono[i] + right[i]) / 2;
  }
  const levels = [leftSum, rightSum];
  for (let ch = 2; ch < channels; ch++) {
    const data = buffer.getChannelData(ch);
    let total = 0;
    for (let i = 0; i < mono.length; i++) {
      total += Math.abs(data[i]);
      mono[i] += (data[i] - mono[i]) / (ch+1);
    }
    levels.push(total);
  }
  let level = 0;
  for (let i = 0; i < mono.length; i++) level += Math.abs(mono[i]);
  // Use the strongest original channel if the downmix cancels.
  if (level * channels < .1 * levels.reduce((a,b)=>a+b)) {
    mono.set(buffer.getChannelData(levels.indexOf(Math.max(...levels))));
    return {mono};
  }
  return {mono, side};
}

// Reuse the detector FFT. Each row holds roughly logarithmic frequency bands
// from 22 Hz to 10.55 kHz. At the five-minute limit this takes under 5 MiB,
// local to the worker. Only short onset descriptors leave the worker.
function drumToneFrames(frames) {
  const edges = [1,2,3,4,5,7,9,12,16,21,27,34,44,57,74,96,125,162,210,260,318,385,442,490];
  const n = edges.length - 1, rows = new Float32Array(frames*n);
  function add(f, spectrum) {
    for (let j=0; j<n; j++) {
      let power = 0;
      for (let k=edges[j]; k<edges[j+1]; k++) power += spectrum[k] ** 2;
      rows[f*n+j] = Math.sqrt(power);
    }
  }
  function describe(f) {
    const tone = new Float32Array(n*2);
    for (let j=0; j<n; j++) {
      let bed = 0, peak = 0, tail = 0;
      for (let i=Math.max(0,f-12); i<f-5; i++) bed += rows[i*n+j] / 7;
      for (let i=Math.max(0,f-2); i<Math.min(frames,f+6); i++) peak = Math.max(peak,rows[i*n+j]);
      for (let i=f+8; i<Math.min(frames,f+16); i++) tail += rows[i*n+j] / 8;
      // Suppress the preceding musical bed and compress the level range.
      // Keep the 46–93 ms decay relative to the attack in the same vector.
      tone[j] = Math.sqrt(Math.max(0,peak-bed));
      tone[n+j] = Math.sqrt(Math.max(0,tail-bed));
    }
    return tone;
  }
  return {add,describe};
}

// The scanner is also run in a Blob worker in the offline, single-file app.
// Input is the mid signal and optionally the stereo difference at 22050 Hz.
function scanDrumAudio(samples, side, withTones = false) {
  const rate = 22050, size = 1024, hop = 128, frames = Math.ceil(samples.length / hop);
  const tones = withTones && drumToneFrames(frames);
  function finish(events) {
    if (tones) for (const hit of events) hit.tone = tones.describe(Math.round(hit.time*rate/hop));
    return events;
  }
  const re = new Float32Array(size), im = new Float32Array(size);
  const reverse = new Uint16Array(size), window = new Float32Array(size);
  const cos = new Float32Array(size), sin = new Float32Array(size);
  for (let i = 0; i < size; i++) {
    reverse[i] = (reverse[i >> 1] >> 1) | ((i & 1) * size / 2);
    cos[i] = Math.cos(2 * Math.PI * i / size);
    sin[i] = -Math.sin(2 * Math.PI * i / size);
    window[i] = (1 - cos[i]) / size;
  }
  function spectrum(center) {
    im.fill(0);
    for (let i = 0; i < size; i++) {
      re[reverse[i]] = (samples[center + i - size / 2] || 0) * window[i];
    }
    for (let half = 1; half < size; half *= 2) {
      const stride = size / (2 * half);
      for (let start = 0; start < size; start += 2 * half) {
        for (let i = start, k = 0; i < start + half; i++, k += stride) {
          const j = i + half;
          const x = cos[k] * re[j] - sin[k] * im[j];
          const y = cos[k] * im[j] + sin[k] * re[j];
          re[j] = re[i] - x;
          im[j] = im[i] - y;
          re[i] += x;
          im[i] += y;
        }
      }
    }
  }

  // Rising energy in six bands. Subtract a short history to suppress sustained
  // bass notes, vocals and cymbal tails. Zero padding retains hits at time 0.
  const edges = [2, 7, 16, 55, 205, 330, 490];
  const rise = edges.slice(1).map(() => new Float32Array(frames));
  const regions = [1, 4, 7, 9, 12, 16, 25, 60, 205, 490];
  const energy = regions.slice(1).map(() => new Float32Array(frames));
  const history = Array.from({ length: 9 }, () => new Float32Array(size / 2));
  const peaks = [];
  for (let f = 0; f < frames; f++) {
    spectrum(f * hop);
    const current = history[f % 9];
    const prev = history[(f+5) % 9], older = history[(f+3) % 9], oldest = history[(f+1) % 9];
    for (let j = 0; j < energy.length; j++) {
      let power = 0;
      for (let k = regions[j]; k < regions[j+1]; k++) {
        const square = re[k] ** 2 + im[k] ** 2;
        current[k] = Math.sqrt(square);
        power += square;
      }
      energy[j][f] = Math.sqrt(power);
    }
    if (tones) tones.add(f, current);
    for (let b = 0; b < rise.length; b++) {
      let sum = 0;
      for (let k = edges[b]; k < edges[b + 1]; k++) {
        const delta = current[k] - 1.15 * Math.max(prev[k], older[k], oldest[k]);
        if (delta > 0) sum += delta * delta;
      }
      rise[b][f] = Math.sqrt(sum);
    }
  }
  // Full mixes have a sustained mid/high bed between attacks. Keep the
  // original sparse detector for isolated drum loops with quiet gaps.
  function sustained(band, ratio) {
    const levels = energy[band].slice().sort();
    return levels[Math.floor(frames * .5)] > Math.max(.0001, ratio * levels[Math.floor(frames * .93)]);
  }
  if (frames > 200 && sustained(7, .22) && sustained(6, .28) && sustained(3, .19)) {
    return finish(scanMixedDrums(energy, samples, side, hop, hop / rate));
  }
  // Find independent attacks so a kick and hat on the same beat both survive.
  for (const band of [0, 1, 3, 4, 5]) {
    const values = rise[band];
    for (let i = 0; i < frames; i++) {
      if (values[i] < 0.00008 || values[i] <= values[i-1] || values[i] < values[i+1]) continue;
      let max = 0;
      for (let j = Math.max(0, i-8); j <= Math.min(frames-1, i+8); j++) max = Math.max(max, values[j]);
      if (max === values[i]) peaks.push(i);
    }
  }
  peaks.sort((a, b) => a-b);
  const events = [];
  for (let i = 0; i < peaks.length;) {
    const first = peaks[i++];
    while (i < peaks.length && peaks[i] <= first + 6) i++;
    const strength = rise.map(values => {
      let max = 0;
      for (let j = Math.max(0, first-2); j <= Math.min(frames-1, first+6); j++) max = Math.max(max, values[j]);
      return max;
    });
    // Relative evidence, not mutually exclusive labels. Bass-heavy attacks
    // have harmonics in the body band. Snare wires also spill into the hats.
    const [low, body, mid, snap, high, top] = strength;
    const air = Math.hypot(high, top);
    const kick = Math.max(0, low - .72 * body - .32 * mid - .45 * snap);
    const noise = Math.max(0, snap - .56 * air - .13 * low);
    const snareBody = Math.max(0, Math.min(body + mid + snap, 2.2 * mid + 2 * snap)
      - .73 * low - 1.65 * air);
    const snareRatio = Math.max(snap + .13 * mid, .48 * mid) / (air || .00001);
    const snare = Math.min(12 * snap, snareBody + 2 * noise)
      * Math.min(1, Math.max(0, 4 * (snareRatio - .76)));
    // Compared with a hat, a snare often rolls off sharply above 7 kHz.
    const wires = Math.min(1.15 * snap, 4 * (high - top));
    const hat = Math.max(0, air - Math.max(.68 * snap, wires));
    events.push({ time: Math.max(0, (first - .65) * hop / rate), scores: [kick, snare, hat] });
  }
  return finish(events);
}

// Track slow low-end pulses separately from sharp drumhead and cymbal
// attacks. A vocal or guitar chord can otherwise trigger all three lanes.
function scanMixedDrums(energy, samples, side, hop, sec) {
  const [sub, low, mid, body, high, , guitar, hard] = energy;
  const frames = sub.length;
  const curve = fn => Float32Array.from({length:frames}, (_, i) => fn(i));
  function peak(x, start, end) {
    let value = 0;
    for (let k = Math.max(0, start); k < Math.min(frames, end); k++) value = Math.max(value, x[k]);
    return value;
  }
  function mean(x, start, end) {
    let sum = 0;
    for (let k = Math.max(0, start); k < Math.min(frames, end); k++) sum += x[k];
    return sum / (end - start);
  }
  const rise = (x, i) => x[i] - mean(x, i-18, i-6);
  const kick = curve(i => {
    const base = mean(sub, i-22, i-10);
    return Math.min(sub[i] - .6 * base + .1 * peak(low, i-12, i+1), 2.5 * (sub[i] - base));
  });
  // The low end of a pitched kick can peak well after the attack.
  // Estimate its rise time so fast attacks aren't shifted a full 64 ms.
  function kickLag(i) {
    let base = sub[i];
    for (let k = Math.max(0, i-14); k < i; k++) base = Math.min(base, sub[k]);
    let half = 0;
    while (half < 14 && i > half && sub[i-half] > (sub[i]+base)/2) half++;
    // Allow three hops for the analysis window's own rise time.
    return Math.min(11, half + 2 * Math.max(0, half-3));
  }
  const snare = curve(i => {
    const resonance = Math.max(
      Math.min(body[i] - .68 * mean(body, i-17, i-5) - .23 * mid[i], 2.5 * rise(body,i)),
      .72 * rise(high,i) - .22 * body[i],
      .58 * rise(mid,i) - .35 * low[i]
    );
    const attack = resonance - .33 * peak(sub, i, i+13) + .26 * rise(hard,i) + .2 * rise(high,i);
    const rim = Math.min(rise(high,i) * 2.3, rise(hard,i), rise(guitar,i));
    const background = mean(guitar, i-17, i-5) + mean(hard, i-17, i-5);
    return Math.max(attack, 2.95 * rim - 2 * background);
  });

  // Short high-pass RMS keeps cymbal transients that disappear in a mono
  // downmix. The mid component also covers centered hats and mono sources.
  function treble(x, i) {
    let sum = 0;
    for (let k = i*hop+3; k < Math.min(x.length, (i+1)*hop); k++) {
      const y = x[k] - 3*x[k-1] + 3*x[k-2] - x[k-3];
      sum += y * y;
    }
    return Math.sqrt(sum / hop) / 5;
  }
  const bright = curve(i => .17 * Math.max(0, treble(samples,i) - .11 * hard[i])
    + (side ? treble(side,i) : 0));
  const hat = curve(i => mean(bright, i-1, i+2)
    - .75 * mean(bright, i-16, i-4) - .25 * mean(bright, i+5, i+16));
  const events = [];
  const quantile = (x, fraction) => x[Math.floor(x.length * fraction)] || 0;
  for (const [lane, values] of [kick, snare, hat].entries()) {
    const candidates = [];
    const radius = lane === 2 ? 11 : 15;
    for (let i = 0; i < frames; i++) {
      const v = values[i];
      if (v > .0001 && v >= peak(values, i-radius, i+radius+1)) candidates.push({i, v});
    }
    const levels = candidates.map(p => p.v).sort((a,b) => a-b);
    const floor = Math.max(.00025, quantile(levels,.95) * [.30,.30,.085][lane]);
    // Compare to nearby attacks, with a floor from the whole recording.
    // This prevents quiet sections from turning into dense false rolls.
    let left = 0, right = 0;
    for (const {i, v} of candidates) {
      while (candidates[left].i < i-380) left++;
      while (right < candidates.length && candidates[right].i <= i+380) right++;
      const local = candidates.slice(left,right).map(p => p.v).sort((a,b) => a-b);
      const reference = quantile(local, lane === 2 ? .81 : .9);
      const background = lane === 2 ? .32 * mean(bright,i-16,i-4) : .25 * mean(hard,i-17,i-5);
      const strength = v / Math.max(floor, background, reference * [.52,.47,.46][lane]);
      // The peak of a low-frequency envelope lags the stick attack.
      const lag = lane === 0 ? kickLag(i) : lane === 1 ? 3 : 0;
      const time = Math.max(0, (i - lag) * sec);
      if (strength >= .15) events.push({time, lane, strength});
    }
  }
  return events.sort((a,b) => a.time-b.time);
}

// Scale each lane independently within the chosen passage. Use a minimum
// relative to the loudest instrument to avoid amplifying leakage in empty lanes.
function drumHits(events, start, end, sensitivity = [50, 50, 50]) {
  const passage = events.filter(e => e.time >= start - .03 && e.time < end);
  const levels = sensitivity.map((_, lane) => {
    const sorted = passage.map(e => e.scores[lane]).sort((a, b) => b - a);
    if (!sorted.length) return 0;
    return Math.max(.62 * sorted[0], sorted[Math.min(3, Math.floor(sorted.length * .05))]);
  });
  const peak = Math.max(.001, ...levels);
  const hits = [];
  for (const { time, scores, tone } of passage) {
    const weights = scores.map((score, lane) => {
      const threshold = Math.max(levels[lane] * .28, peak * .045, .0005)
        * 2 ** ((50 - sensitivity[lane]) / 23);
      return sensitivity[lane] && score >= threshold ? Math.min(1, score / (threshold * 3)) : 0;
    });
    if (weights.some(Boolean)) hits.push({time, weights, tone});
  }
  return hits;
}

// Score tempo candidates by how often attacks recur on the same subdivision.
// Give the backbeat and the pulse more weight than simple 16th-note alignment
// so double-time and half-time candidates don't automatically win.
function estimateDrumTiming(events, fallback, from = 0, bars = 8) {
  if (events[0]?.lane != null) return mixedTiming(events, fallback, from, bars);
  const firstEvent = events.find(e => e.time >= from - .03 && e.scores.some(s => s >= .0005));
  const hits = drumHits(events, from, (firstEvent?.time ?? from) + 24);
  if (!hits.length) return { start: from, bpm: fallback };
  const first = hits[0].time;
  const anchor = hits.find(hit => hit.weights[0] > .5 && hit.time < first + .65) || hits[0];
  const start = anchor.time < .03 ? 0 : Math.round(anchor.time * 100) / 100;
  if (hits.length < 3 || hits.at(-1).time - first < .45) return { start, bpm: fallback };
  const pairs = [];
  for (let i = 0; i < hits.length; i++) {
    const a = hits[i];
    for (let j = i + 1; j < hits.length; j++) {
      const b = hits[j], dt = b.time - a.time;
      if (dt > 4.5) break;
      if (dt < .09) continue;
      const shared = a.weights.map((w, lane) => w * b.weights[lane]);
      pairs.push({ dt, shared });
    }
  }
  let best = 0, bpm = fallback;
  for (let tempo = 40; tempo <= 220; tempo++) {
    let score = 0;
    for (const { dt, shared } of pairs) {
      const steps = dt * tempo / 15;
      const n = Math.round(steps);
      const error = Math.abs(steps - n) * 15 / tempo;
      if (!n || error > .05) continue;
      const [kick, snare, hat] = shared;
      const weight = .15 + (n % 2 ? 0 : .1 + hat * .4)
        + (n % 4 ? 0 : .05 + kick + snare)
        + (n === 2 ? 1.6 * hat : 0) + (n === 8 ? 6 * snare : 0) + (n === 16 ? .3 : 0);
      score += weight / (1 + (error / .018) ** 2);
    }
    // Denser grids have more chances to match unrelated attacks by accident.
    score *= (115 / tempo) ** .16 * (1 - .21 * Math.abs(Math.log2(tempo / 115)));
    if (score > best) { best = score; bpm = tempo; }
  }
  return { start, bpm };
}

// Joint tempo and phase search. Score the two-beat pulse, quarter notes
// and eighth notes separately. Snares on the backbeat vote in opposition
// to kicks, while cymbals can support either beat without moving beat one.
function mixedTiming(events, fallback, from, bars) {
  const strong = events.filter(e => e.time >= from-.04 && e.strength >= 1.1);
  const first = strong.find(e => e.lane !== 2 && e.time < strong[0].time + .65)?.time ?? strong[0]?.time;
  if (first == null) return {start:from, bpm:fallback};
  const anchor = strong.find(e => e.lane === 0 && e.time <= first+.65)?.time ?? first;
  const weights = [[.7,.28,.38], [-1.6,.42,.4], [0,0,.55]];
  let best;
  for (let pass = 0; pass < 2; pass++) {
    const length = pass === 0 ? 10 : Math.max(5, bars*240/best.tempo);
    const hits = strong.filter(e => e.time >= first-.35 && e.time < first+length);
    if (hits.length < 5) return {start:anchor, bpm:fallback};
    let maxScore = -Infinity;
    const lo = pass === 0 ? 45 : Math.max(40, best.tempo-5);
    const hi = pass === 0 ? 215 : Math.min(220, best.tempo+5);
    for (let t = lo*10; t <= hi*10; t += pass === 0 ? 10 : 1) {
      const tempo = t/10;
      const re = [0,0,0], im = [0,0,0];
      for (const {time, lane, strength} of hits) {
        const angle = (time-anchor) * tempo * Math.PI / 60;
        for (let j = 0; j < 3; j++) {
          const weight = weights[lane][j] * Math.min(1, strength/2);
          re[j] += Math.cos(angle * (1<<j)) * weight;
          im[j] += Math.sin(angle * (1<<j)) * weight;
        }
      }
      for (let bin = -80; bin < 80; bin++) {
        let score = 0;
        for (let j = 0; j < 3; j++) {
          const angle = bin * Math.PI / 80 * (1<<j);
          score += re[j] * Math.cos(angle) + im[j] * Math.sin(angle);
        }
        score *= 1 - .22 * Math.abs(Math.log2(tempo/116));
        if (score > maxScore) {
          maxScore = score;
          best = {tempo, phase:anchor + bin/160 * 120/tempo};
        }
      }
    }
  }
  const period = 120 / best.tempo;
  while (best.phase < from-.055) best.phase += period;
  while (best.phase > first+period*.9 && best.phase-period >= from-.055) best.phase -= period;
  const attack = strong.find(e => Math.abs(e.time-best.phase) < Math.min(.09, period/10));
  const downbeat = attack?.time ?? best.phase;
  const start = Math.max(0, Math.round((downbeat-.009)*100)/100);
  // Playback has a fixed start and integer BPM. Fit the straight line
  // through the actual preview start that minimizes squared error to the grid
  // over the fitted interval. Quantization keeps the unrounded grid.
  const span = Math.max(5, bars*240/best.tempo);
  const playback = best.tempo / (1 + 1.5 * (best.phase-start) / span);
  const bpm = Math.min(220, Math.max(40, Math.round(playback)));
  return {start, bpm, tempo:best.tempo, phase:best.phase};
}

// A long performance can drift by several whole beats. Track two beats at a
// time. Sparse loops often have syncopated sixteenths and fractional BPM,
// while a dense mix has a more dependable eighth-note pulse.
function trackDrumPulses(events, timing, duration) {
  const sparse = !!events[0]?.scores;
  if (sparse) {
    if (duration - timing.start <= 8*240/timing.bpm) return null;
    events = drumHits(events, timing.start, duration).map(({time, weights}) =>
      ({time, strength:2*Math.max(...weights)}));
    if (events.length < 3) return null;
  } else if (timing.phase == null) return null;
  const divisions = sparse ? 8 : 4;
  const initial = 120 / (timing.tempo ?? timing.bpm);
  const pulses = [timing.phase ?? timing.start];
  let period = initial, left = 0;
  while (pulses.at(-1) < duration) {
    const predicted = pulses.at(-1) + period;
    const step = period / divisions;
    while (left < events.length && events[left].time < predicted - period) left++;
    let re = 1, im = 0;
    for (let j = left; j < events.length && events[j].time < predicted + period; j++) {
      const {time, strength, lane} = events[j];
      if (strength < 1) continue;
      const delta = (time - predicted) / step;
      const weight = (1 - Math.abs(delta) / divisions) * Math.min(2, strength) * (lane === 2 ? .7 : 1);
      re += weight * Math.cos(delta * 2 * Math.PI);
      im += weight * Math.sin(delta * 2 * Math.PI);
    }
    // Coast through rests. Clamp the rate change so a fill can't halve the tempo.
    const drift = Math.atan2(im, re) / (2 * Math.PI) * step;
    pulses.push(predicted + .78 * drift);
    period = Math.max(120/220, initial*.84, Math.min(120/40, initial*1.16, period + .28 * drift));
  }
  return pulses;
}

// Keep the comparison, the waveform and both detectors on the same clock.
// A partial last bar extends the final interval past the end of the file.
function drumSourceTime({start, bpm, pulses}, step) {
  if (!step || !pulses) return start + step * 15/bpm;
  const k = Math.min(pulses.length-2, Math.floor(step/8));
  return pulses[k] + (step/8-k) * (pulses[k+1]-pulses[k]);
}

function drumPulseStep(pulses, time) {
  let left = 0, right = pulses.length-1;
  while (right > left+1) {
    const mid = Math.floor((left+right)/2);
    if (pulses[mid] <= time) left = mid;
    else right = mid;
  }
  return 8 * (left + (time-pulses[left]) / (pulses[right]-pulses[left]));
}

function drumBarCount(events, options, duration) {
  const {start, bpm, pulses} = options;
  const count = Math.ceil(pulses ? (pulses.length-1)/2 : (duration-start)*bpm/240);
  if (count <= 1) return 1;
  // A recording or its fitted grid may end a few ms past the downbeat.
  // Skip only a tiny empty tail, never a hit or an intentional rest.
  const col = (count-1)*16;
  const tail = drumSourceTime(options, col);
  const half = tail - drumSourceTime(options, col-.5);
  if (duration - tail < 1/22050 ||
      (duration - tail < half && !(events.at(-1)?.time >= tail-half))) return count-1;
  return count;
}

function quantizeMixed(events, options, banks, tones) {
  const {start, bpm, bars, sensitivity = [50,50,50], phase = start, tempo = bpm} = options;
  const step = 15/tempo;
  const pulses = options.pulses;
  const end = pulses ? pulses[Math.min(pulses.length-1, bars*2)] : phase+bars*16*step;
  const hits = events.filter(e => e.time >= start-.045 && e.time < end+.05);
  // Correct gradual live tempo drift using the local eighth-note phase.
  // Manual BPM/start edits keep the user's fixed grid.
  const offsets = Array(2*bars+1).fill(0);
  if (options.phase != null && !pulses) {
    for (let k = 0; k < offsets.length; k++) {
      let re = 1, im = 0;
      for (const {time, strength} of hits) {
        const delta = (time-phase)/step - 8*k;
        if (Math.abs(delta) > 12 || strength < 1) continue;
        const weight = Math.min(2, strength) * (1-Math.abs(delta)/12);
        re += weight * Math.cos(delta*Math.PI);
        im += weight * Math.sin(delta*Math.PI);
      }
      offsets[k] = Math.atan2(im,re)/Math.PI;
    }
  }
  for (const {time, lane, strength, tone} of hits) {
    if (!sensitivity[lane]) continue;
    const pos = (time-phase)/step;
    const segment = Math.max(0, Math.min(2*bars-1, Math.floor(pos/8)));
    const fraction = Math.max(0, Math.min(1, pos/8-segment));
    const local = pulses ? drumPulseStep(pulses, time)
      : pos - (offsets[segment]*(1-fraction) + offsets[segment+1]*fraction);
    const index = Math.round(local) || 0;
    if (index < 0 || index >= bars*16) continue;
    // Let strong syncopations through. Require more evidence for weak
    // off-grid attacks, particularly in passages with sustained guitars.
    let gate = 1;
    if (lane === 1) gate = index%8 === 4 ? .8 : index%2 ? 1.36 : 1.12;
    if (lane === 2) gate = index%2 ? 1.65 : .72;
    gate *= 2 ** ((50-sensitivity[lane])/23);
    if (strength < gate) continue;
    if (tones && tone) tones[lane][index] ??= tone;
    const row = banks[Math.floor(index/16)][lane];
    if (!row.includes(index%16)) row.push(index%16);
  }
  return banks;
}

// Return separate 16-step banks, including rests. Multiple attacks quantized
// onto one cell only contribute one note.
function quantizeDrums(events, options, tones) {
  const {start, bpm, bars, sensitivity} = options;
  const banks = Array.from({length: bars}, () => [[], [], []]);
  if (events[0]?.lane != null) return quantizeMixed(events, options, banks, tones);
  const step = 15 / bpm;
  const end = drumSourceTime(options, bars * 16 - .5);
  for (const hit of drumHits(events, start, end, sensitivity)) {
    const position = options.pulses ? drumPulseStep(options.pulses, hit.time) : (hit.time - start) / step;
    const index = Math.round(position) || 0;
    if (index < 0 || index >= bars * 16) continue;
    const bank = banks[Math.floor(index / 16)];
    hit.weights.forEach((weight, lane) => {
      if (weight && tones && hit.tone) tones[lane][index] ??= hit.tone;
      if (weight && !bank[lane].includes(index % 16)) bank[lane].push(index % 16);
    });
  }
  return banks;
}

// Measure the same attack and decay on a kit's first playable layer. Extra
// silence before the first hit and long reverb tails do not define its tone.
function drumSampleTone(pcm) {
  const head = pcm.subarray(0, 11025);
  let peak = 0;
  for (const v of head) peak = Math.max(peak,Math.abs(v));
  if (peak < .0005) return null;
  const offset = Math.max(0,head.findIndex(v => Math.abs(v) >= peak*.08) - 128);
  const events = scanDrumAudio(pcm.subarray(offset,offset+4096), null, true);
  return events[0]?.tone ?? null;
}

// Focus on the kick's low end, the snare body and wires, and the hat's
// high bands. Normalize both time windows together so gain cancels out.
function drumToneVector(tone, lane) {
  if (!tone) return null;
  const [lo,hi] = [[0,10],[6,18],[17,23]][lane];
  const vector = [];
  for (const offset of [0,tone.length/2]) {
    for (let j=lo; j<hi; j++) vector.push(tone[offset+j]);
  }
  const level = Math.hypot(...vector);
  if (!(level > .001)) return null;
  return {level, values:vector.map(x => x/level)};
}

// Only accepted cells in the selected passage contribute. Prefer isolated
// hats over snare spill, and compare at most 16 examples per instrument.
function drumToneExamples(tones) {
  return tones.map((row,lane) => {
    const hits = [];
    row.forEach((tone,i) => {
      const vector = drumToneVector(tone,lane);
      if (!vector) return;
      const overlap = lane === 2 ? tones[1][i] || tones[0][i] : tones[1-lane][i];
      hits.push({...vector,isolated:!overlap});
    });
    if (hits.length < 2) return [];
    const clear = hits.filter(hit => hit.isolated);
    return (clear.length >= 2 ? clear : hits).sort((a,b) => b.level-a.level)
      .slice(0,16).map(hit => hit.values);
  });
}

function matchDrumKit(examples, candidates, shortlist) {
  const lanes = [0,1,2].filter(i => examples[i].length >= 2);
  if (lanes.length < 2) return null;
  const ranked = [];
  for (const {name,tones} of candidates) {
    const distances = [];
    for (const lane of lanes) {
      const ref = drumToneVector(tones[lane],lane);
      if (!ref) break;
      const errors = examples[lane].map(hit =>
        Math.sqrt(hit.reduce((sum,x,j) => sum + (x-ref.values[j])**2,0))
      ).sort((a,b) => a-b);
      // A lane can contain spill from other instruments and delayed hits
      // from a ringing drum. Require more than one good attack and average
      // the closer half rather than relying on one exceptional hit.
      const repeated = errors.slice(0,Math.max(2,Math.ceil(errors.length/2)));
      distances.push(repeated.reduce((a,b) => a+b,0) / repeated.length);
    }
    if (distances.length !== lanes.length) continue;
    ranked.push({name,distances});
  }
  // Discard a spurious third voice when none of the kits can explain it.
  // Use the same set of rows for every candidate.
  const used = lanes.filter((_,j) => ranked.some(kit => kit.distances[j] < .5));
  if (used.length < 2) return null;
  for (const kit of ranked) {
    kit.error = used.reduce((sum,lane) => sum + kit.distances[lanes.indexOf(lane)],0) / used.length;
  }
  ranked.sort((a,b) => a.error-b.error);
  const [best,second] = ranked;
  // When the two closest kits are hard to separate, let the listener decide.
  // A shortlist needs two usable references, just like automatic selection.
  if (shortlist && second && best.error < .5) {
    shortlist.push(best.name, second.name);
  }
  // An absolute fit and separation from the runner-up are both required.
  if (!second || best.error > .33 || second.error-best.error < .04) return null;
  return {name:best.name,lanes:used};
}

// Exact repeated phrases are measured on the notes, before clustering.
// Look along each diagonal of the bar similarity matrix for matching runs.
function repeatedDrumParts(bars) {
  const keys = bars.map(bar => JSON.stringify(bar));
  const parts = [];
  for (let lag = 2; lag < bars.length; lag++) {
    let run = 0;
    for (let i = 0; i <= bars.length-lag; i++) {
      if (keys[i] === keys[i+lag]) {
        run++;
        continue;
      }
      const length = Math.min(run, lag);
      const start = i-run;
      if (length >= 2 && bars.slice(start,start+length).some(b => b.some(row => row.length))) {
        parts.push({start, other:start+lag, length});
      }
      run = 0;
    }
  }
  const used = new Set();
  return parts.sort((a,b) => b.length-a.length || a.start-b.start).filter(({start, other, length}) => {
    for (let k = 0; k < length; k++) if (used.has(start+k) || used.has(other+k)) return false;
    for (let k = 0; k < length; k++) { used.add(start+k); used.add(other+k); }
    return true;
  });
}

// Pick actual bars as templates. Greedily reduce the total weighted number
// of edits, prioritizing kick/snare over hats. Repeated bars vote repeatedly.
// Each slot keeps its exceptions (including explicit rests), so the sequence
// reconstructs every quantized hit regardless of the bank budget.
function arrangeDrumBars(bars, mode = "smart", detached = new Set(), rows = [0,1,2]) {
  const banks = [], order = [], sequence = [], variations = [];
  const masks = bars.map(bar => bar.map(row => row.reduce((mask, n) => mask | (1 << n), 0)));
  const keys = masks.map(row => row.join("/"));
  const ids = bars.map((_, i) => i).filter(i => !detached.has(i));
  const candidates = [...new Map(ids.map(i => [keys[i], i])).values()];
  const limit = mode === "smart" ? 8 : mode === "compact" ? 4 : Infinity;
  const sources = bars.map((_, i) => i);
  if (mode !== "separate" && candidates.length <= limit) {
    const lookup = new Map(ids.map(i => [keys[i], i]));
    for (const i of ids) sources[i] = lookup.get(keys[i]);
  } else if (mode !== "separate") {
    const distance = candidates.map(j => ids.map(i => {
      let cost = 0;
      for (let lane = 0; lane < 3; lane++) {
        let diff = masks[i][lane] ^ masks[j][lane];
        while (diff) {
          diff &= diff-1;
          cost += [3,4,1][lane];
        }
      }
      return cost;
    }));
    const best = ids.map(() => Infinity);
    for (let pick = 0; pick < limit; pick++) {
      let lowest = Infinity, winner = 0;
      for (let j = 0; j < candidates.length; j++) {
        const cost = distance[j].reduce((sum,d,k) => sum + Math.min(best[k],d), 0);
        if (cost < lowest) { lowest = cost; winner = j; }
      }
      ids.forEach((i,k) => {
        const d = distance[winner][k];
        if (d < best[k]) { best[k] = d; sources[i] = candidates[winner]; }
      });
    }
  }

  const indices = new Map();
  sources.forEach((source, i) => {
    if (!indices.has(source)) {
      indices.set(source, banks.length);
      banks.push(bars[source]);
    }
    const bank = indices.get(source);
    order.push(bank);
    const varied = keys[source] !== keys[i];
    variations.push(varied);
    const previous = sequence.at(-1);
    if (previous?.bank === bank && keys[i] === keys[i-1]) {
      previous.repeat++;
      return;
    }
    const slot = {bank, repeat:1};
    if (varied) {
      slot.changes = {};
      rows.forEach((row, lane) => {
        const diff = masks[i][lane] ^ masks[source][lane];
        for (let col = 0; col < 16; col++) {
          if (diff & (1 << col)) slot.changes[row*16+col] = (masks[i][lane] >> col) & 1;
        }
      });
    }
    sequence.push(slot);
  });
  return {banks, order, sequence, variations};
}

if (typeof module !== "undefined") module.exports = {
  scanDrumAudio, estimateDrumTiming, quantizeDrums, trackDrumPulses, arrangeDrumBars, repeatedDrumParts,
  drumSourceTime, drumBarCount, drumAnalysisChannels, drumSampleTone, drumToneExamples, matchDrumKit
};
