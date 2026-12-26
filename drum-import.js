// Audio is used only for analysis and comparison. Imports use the same
// sparse [step, layer] cells as rhythms saved from the sequencer.
(() => {
  const dialog = document.getElementById("drumImport");
  const el = key => document.getElementById("di" + key);
  const lanes = ["Kick", "Snare", "Hi-Hat"];
  const sliders = [], cells = [];
  const monitors = [el("Original"), el("Preview"), el("Compare")];
  let monitor = monitors[0];
  let audio, events, worker, cancelProbe, preview, draftName, autoGrid, wave;
  let generation = 0, selected = 0, bars = [], arrangement, options, toEnd;
  const toneCache = new Map(), previewSounds = new Map();
  let examples, references, search, selectedKit, missingVoice;
  const detached = new Set();
  const clock = seconds => {
    const cs = Math.max(0, Math.round(seconds * 100));
    return Math.floor(cs/6000) + ":" + String(Math.floor(cs/100)%60).padStart(2,"0")
      + "." + String(cs%100).padStart(2,"0");
  };

  for (let i = 0; i < STEPS; i++) {
    const mark = document.createElement("span");
    mark.textContent = i%4 === 0 ? i/4+1 : "·";
    mark.dataset.step = i + 1;
    el("Ruler").appendChild(mark);
  }
  for (const [lane, name] of lanes.entries()) {
    const row = document.createElement("div");
    row.className = "di-lane";
    const label = document.createElement("label");
    label.dataset.i18n = name;
    label.textContent = t(name);
    const grid = document.createElement("div");
    grid.className = "di-cells";
    cells[lane] = Array.from({length: STEPS}, () => grid.appendChild(document.createElement("i")));
    const slider = document.createElement("input");
    slider.type = "range";
    slider.id = label.htmlFor = "diLevel" + lane;
    slider.oninput = () => refresh();
    row.dataset.lane = lane;
    label.dataset.number = String(instruments.indexOf(name) + 1).padStart(2, "0");
    sliders.push(slider);
    row.append(label, grid, slider);
    // Match the top-to-bottom order of the sequencer.
    el("Lanes").firstElementChild.after(row);
  }

  function status(message = "", error = false) {
    el("Status").textContent = message;
    el("Status").classList.toggle("di-error", error);
  }

  function cancelRead() {
    generation++;
    stopKitSearch();
    cancelProbe?.();
    worker?.terminate();
    worker = null;
  }

  function release() {
    cancelRead();
    stopPreview();
    audio = events = autoGrid = wave = null;
    examples = references = selectedKit = null;
    previewSounds.clear();
    bars = [];
    arrangement = options = null;
    detached.clear();
    el("Banks").replaceChildren();
    el("Repeats").replaceChildren();
    el("File").value = "";
    el("Choose").hidden = false;
    el("Choose").disabled = false;
    el("Editor").hidden = true;
    el("Info").textContent = t("diInfo");
    dialog.classList.remove("di-drag");
    status();
  }

  document.getElementById("drumImportBtn").onclick = () => {
    if (dpPadModeActive || metro.active || dialog.open) return;
    if (isRecording || recordPending) {
      openDialogModal({title: t("diTitle"), message: t("diRecording"), type: "alert", confirmText: t("ok")});
      return;
    }
    closeChannelMorph();
    metro.viewVersion++; // Invalidate a pending transport start during sample loading.
    if (isPlaying) stop();
    // Native close events are queued. A quick reopen may precede the old
    // event, so clear that session here and never cancel a newer import.
    release();
    draftName = unsavedRhythmEdits ? getUniqueCustomName() : "";
    dialog.dataset.lightingScheme = appEl.classList.contains("lighting-off") ? "off" : appEl.dataset.lightingScheme;
    dialog.scrollTop = 0;
    dialog.showModal();
  };
  dialog.addEventListener("keydown", e => e.stopPropagation());
  dialog.onclose = () => { if (!dialog.open) release(); };
  el("Close").onclick = () => dialog.close();
  el("Choose").onclick = el("Replace").onclick = () => el("File").click();
  el("File").onchange = e => readAudio(e.target.files[0]);
  dialog.ondragover = e => {
    e.preventDefault();
    dialog.classList.add("di-drag");
  };
  dialog.ondragleave = e => {
    if (!dialog.contains(e.relatedTarget)) dialog.classList.remove("di-drag");
  };
  dialog.ondrop = e => {
    e.preventDefault();
    dialog.classList.remove("di-drag");
    readAudio(e.dataTransfer.files[0]);
  };

  function fail(key) {
    cancelRead();
    // Keep the previous file, selection and edits if a replacement fails.
    el("Choose").disabled = false;
    el("Choose").hidden = !!audio;
    el("Editor").hidden = !audio;
    if (audio) {
      updateKit();
      validate();
    }
    status(t(key), true);
  }

  // A small compressed file may still decode to hours of PCM. Probe metadata
  // before allocating it. VBR estimates can be imprecise, so near the limit
  // and for unsupported probes the decoded buffer is the source of truth.
  function probeDuration(file) {
    return new Promise(resolve => {
      const probe = document.createElement("audio");
      const url = URL.createObjectURL(file);
      const timer = setTimeout(finish, 2000);
      function finish() {
        clearTimeout(timer);
        cancelProbe = probe.onloadedmetadata = probe.onerror = null;
        const seconds = probe.duration;
        probe.removeAttribute("src");
        probe.load();
        URL.revokeObjectURL(url);
        resolve(seconds);
      }
      cancelProbe = probe.onloadedmetadata = probe.onerror = finish;
      probe.preload = "metadata";
      probe.src = url;
    });
  }

  async function readAudio(file) {
    if (!file || !dialog.open) return;
    cancelRead();
    stopPreview();
    el("File").value = "";
    if (file.size > 64 * 1024 * 1024) return fail("diLimit");
    if (!file.size) return fail("diDecode");
    const token = generation;
    el("Editor").hidden = true;
    el("Choose").hidden = false;
    el("Choose").disabled = true;
    status(t("diLoading"));
    let buffer;
    try {
      const duration = await probeDuration(file);
      if (token !== generation) return;
      if (Number.isFinite(duration) && duration > 330) return fail("diLimit");
      const bytes = await file.arrayBuffer();
      if (token !== generation) return;
      const decoder = new OfflineAudioContext(1, 1, 22050);
      buffer = await decoder.decodeAudioData(bytes);
      if (token !== generation) return;
      if (buffer.duration > 300) return fail("diLimit");
      if (!buffer.length || !(buffer.duration > 0)) return fail("diDecode");
      const {mono, side} = drumAnalysisChannels(buffer);
      const envelope = waveEnvelope(mono);
      // The same worker code works over HTTP and from a file:// export.
      const url = URL.createObjectURL(new Blob([
        drumToneFrames.toString(), "\n", scanMixedDrums.toString(), "\n", scanDrumAudio.toString(),
        "\nself.onmessage = e => self.postMessage(scanDrumAudio(e.data.mono, e.data.side, true));"
      ], {type: "text/javascript"}));
      try { worker = new Worker(url); }
      finally { URL.revokeObjectURL(url); }
      worker.onerror = worker.onmessageerror = () => { if (token === generation) fail("diError"); };
      worker.onmessage = e => {
        if (token !== generation) return;
        worker.terminate();
        worker = null;
        if (!Array.isArray(e.data)) return fail("diError");
        audio = buffer;
        wave = envelope;
        events = e.data;
        detached.clear();
        try { showEditor(file.name); }
        catch {
          release();
          status(t("diError"), true);
        }
      };
      worker.postMessage({mono, side}, side ? [mono.buffer, side.buffer] : [mono.buffer]);
    } catch {
      if (token === generation) fail(buffer ? "diError" : "diDecode");
    }
  }

  // Keep only a small envelope when the audio samples transfer to the worker.
  function waveEnvelope(samples) {
    const peaks = new Float32Array(2400);
    const scale = peaks.length / samples.length;
    for (let i = 0; i < samples.length; i++) {
      const column = Math.floor(i * scale);
      peaks[column] += samples[i] ** 2;
    }
    return peaks;
  }

  function drawWave() {
    const canvas = el("Canvas");
    if (!wave || !canvas.clientWidth) return;
    const scale = Math.min(3, window.devicePixelRatio || 1);
    const width = canvas.width = Math.round(canvas.clientWidth * scale);
    const height = canvas.height = Math.round(canvas.clientHeight * scale);
    const ctx = canvas.getContext("2d");
    const pitch = Math.max(3, Math.round(3 * scale));
    const peaks = new Float32Array(Math.ceil(width / pitch));
    wave.forEach((v, i) => { peaks[Math.floor(i * peaks.length / wave.length)] += v; });
    const max = Math.max(.001, ...peaks);
    ctx.fillStyle = getComputedStyle(dialog).getPropertyValue("--di-wave").trim();
    peaks.forEach((peak, i) => {
      const h = Math.max(3, height * .78 * Math.sqrt(peak / max));
      ctx.fillRect(i * pitch, (height - h) / 2, pitch - Math.round(scale), h);
    });
  }
  new ResizeObserver(drawWave).observe(el("Wave"));
  new MutationObserver(changes => {
    if (!dialog.open || !arrangement) return;
    drawWave();
    if (changes.some(change => change.attributeName === "lang")) {
      el("Info").textContent = draftName ? t("diDraft", {name:draftName}) : "";
      kitOptions(el("Kit").value);
      updateKit();
      arrange();
    }
  }).observe(document.documentElement, {attributeFilter:["lang","data-theme"]});

  function nameTaken(name) {
    return !name || name === draftName || name === CUSTOM_BLANK_NAME
      || name in patterns || name in customPatterns || name in dpRhythms;
  }

  function showEditor(filename) {
    el("Choose").hidden = true;
    el("Editor").hidden = false;
    el("Filename").textContent = el("Filename").title = filename;
    el("Duration").textContent = clock(audio.duration);
    el("Start").max = Math.max(0, (Math.ceil(audio.duration * 100) - 1) / 100);
    const base = filename.replace(/\.[^.]+$/, "").trim().slice(0, 54).trim() || t("newRhythm");
    let name = base, suffix = 1;
    while (nameTaken(name)) name = base + " (" + ++suffix + ")";
    el("Name").value = el("Name").title = name;
    el("Info").textContent = draftName ? t("diDraft", {name:draftName}) : "";
    sliders.forEach((slider, lane) => {
      slider.value = 50;
      slider.setAttribute("aria-label", t(lanes[lane]) + " · " + t("diSensitivity"));
    });
    toEnd = true;
    references = null;
    previewSounds.clear();
    kitOptions("auto");
    el("Mode").querySelector('[value="smart"]').checked = true;
    selectMonitor(monitors[0]);
    align(0);
    el("Play").focus({preventScroll:true});
  }

  // Imports use the default channel and first layer on each of the three
  // rows. Ignore any custom routing on the song behind the dialog.
  function kitSample(name, key) {
    const refs = kits[name]?.samples?.[key];
    return Array.isArray(refs) ? refs[0] : refs;
  }

  function kitOptions(choice) {
    const menu = el("Kit");
    menu.replaceChildren(new Option("", "auto"),
      new Option(t("diKitKeep", {name:kitDisplayName(currentKit)}), "keep"),
      ...Object.keys(kits).map(name => new Option(kitDisplayName(name), "kit:"+name)));
    menu.value = choice;
  }

  function stopKitSearch() {
    search?.abort();
    search = null;
  }

  // Compare only built-in drum voices. Latin uses conga, timbale and shaker
  // on these rows. It and user kits remain available for manual selection.
  // Cache small descriptors by URL, never retain an entire kit's PCM here.
  function loadKitTones() {
    const groups = BUILTIN_KIT_NAMES.filter(name => name !== "Latin" && kits[name])
      .map(name => ({name,urls:lanes.map(key => kitSample(name,key))}))
      .filter(kit => kit.urls.every(url => typeof url === "string" &&
        (url.startsWith("samples/") || url.startsWith("/samples/") || url.startsWith(SAMPLE_BASE+"/samples/"))));
    const pending = [...new Set(groups.flatMap(group => group.urls))].filter(url => !toneCache.has(url));
    function collect() {
      references = groups.map(({name,urls}) => ({name,tones:urls.map(url => toneCache.get(url))}))
        .filter(kit => kit.tones.every(Boolean));
    }
    if (!pending.length || groups.length < 2) return collect();
    const request = search = new AbortController();
    const decoder = new OfflineAudioContext(1,1,22050);
    async function read() {
      while (pending.length && !request.signal.aborted) {
        const url = pending.shift();
        try {
          const sound = await decodeSample(url,decoder,request.signal);
          if (request.signal.aborted) return;
          const tone = drumSampleTone(drumAnalysisChannels(sound).mono);
          if (tone) toneCache.set(url,tone);
        } catch { /* Skip unavailable kit voices without losing the recording. */ }
      }
    }
    function finish() {
      if (search !== request || !dialog.open) return;
      stopKitSearch();
      collect();
      updateKit();
      validate();
    }
    const timeout = setTimeout(finish,5000);
    request.signal.onabort = () => clearTimeout(timeout);
    Promise.all(Array.from({length:3}, read)).then(finish,finish);
  }

  function updateKit() {
    const menu = el("Kit"), choice = menu.value;
    const suitable = examples.filter(row => row.length).length >= 2;
    if (choice !== "auto" || !suitable) stopKitSearch();
    else if (!references && !search) loadKitTones();
    const shortlist = [];
    const match = references && matchDrumKit(examples,references,shortlist);
    const auto = match?.name ?? currentKit;
    const name = choice === "auto" ? auto : choice === "keep" ? currentKit : choice.slice(4);
    if (name !== selectedKit) previewSounds.clear();
    selectedKit = name;
    menu.options[0].text = search ? t("diKitLoading") : t("diKitAuto",{name:kitDisplayName(auto)});
    menu.title = menu.selectedOptions[0].text;
    missingVoice = lanes.some((key,lane) => {
      if (!bars.some(bar => bar[lane].length)) return false;
      const ref = kitSample(selectedKit,key);
      return !ref || /^us\d+$/.test(resolveSampleRef(ref));
    });
    const info = search ? t("diKitCompare") : missingVoice ? t("diKitMissing")
      : choice !== "auto" ? t("diKitManual")
      : !match ? t(shortlist.length ? "diKitUncertain" : "diKitFallback")
      : t("diKitFound",{lanes:match.lanes.map(i => t(lanes[i])).join(currentLang === "zh" ? "、" : ", ")});
    if (el("KitInfo").textContent !== info) el("KitInfo").textContent = info;
    const choices = el("KitChoices");
    choices.hidden = shortlist.length !== 2;
    choices.setAttribute("aria-label",t("diKitChoices"));
    shortlist.forEach((kit,i) => {
      const key = choices.children[i], label = kitDisplayName(kit);
      key.dataset.kit = kit;
      key.textContent = label;
      key.title = t("diKitAudition",{name:label});
      key.setAttribute("aria-label",key.title);
      key.setAttribute("aria-pressed",String(kit === selectedKit));
    });
  }
  el("KitChoices").onclick = event => {
    const name = event.target.closest("button")?.dataset.kit;
    if (!name || search || el("KitChoices").hidden) return;
    const button = monitor === el("Compare") ? monitor : el("Preview");
    if (selectedKit !== name) {
      // Return to the same starting bar so both sounds can be compared.
      stopPreview();
      el("Kit").value = "kit:" + name;
      updateKit();
      validate();
    }
    if (!button.disabled) listen(button);
  };
  el("Kit").onchange = () => {
    stopPreview();
    if (el("Kit").value === "auto" && references?.length < 2) references = null;
    updateKit();
    validate();
  };

  function align(from) {
    const span = toEnd ? 8 : Math.min(8, +el("Bars").value || 1);
    const fit = estimateDrumTiming(events, bpm, from, span);
    el("Start").value = Math.min(+el("Start").max, fit.start).toFixed(2);
    el("Bpm").value = fit.bpm;
    const pulses = trackDrumPulses(events, fit, audio.duration);
    // An empty object still means automatic timing. Switching from a short
    // sparse excerpt back to "To end" must restore long-form pulse tracking.
    autoGrid = fit.phase == null ? {} : {phase:fit.phase, tempo:fit.tempo};
    if (pulses?.length > 2 && (toEnd || +el("Bars").value > 8)) {
      const count = Math.min(pulses.length-1, toEnd ? Infinity : +el("Bars").value*2);
      if (count > 16) {
        autoGrid.pulses = pulses;
        const meanBpm = 120 * count / (pulses[count] - pulses[0]);
        el("Bpm").value = Math.max(40, Math.min(220, Math.round(meanBpm)));
      }
    }
    selected = 0;
    detached.clear();
    refresh();
  }
  el("Align").onclick = () => align(+el("Start").value);
  function changeTempo(factor) {
    autoGrid = null;
    el("Bpm").value = Math.round(options.bpm * factor);
    el("Bars").value = Math.ceil(options.bars * factor);
    detached.clear();
    refresh();
  }
  el("Half").onclick = () => changeTempo(.5);
  el("Double").onclick = () => changeTempo(2);
  el("All").onclick = () => {
    toEnd = !toEnd;
    if (!toEnd) el("Bars").value = Math.min(8, bars.length);
    if (autoGrid) align(+el("Start").value);
    else refresh();
  };
  el("Bars").oninput = () => {
    stopPreview();
    toEnd = false;
    el("All").setAttribute("aria-pressed", "false");
  };
  el("Bars").onchange = () => {
    toEnd = false;
    el("Bars").value = Math.min(+el("Bars").max, Math.max(1, Math.round(+el("Bars").value)));
    if (autoGrid) align(+el("Start").value);
    else refresh();
  };
  for (const input of [el("Start"), el("Bpm")]) {
    input.oninput = () => { stopPreview(); autoGrid = null; };
    input.onchange = () => {
      autoGrid = null;
      const val = Math.min(+input.max, Math.max(+input.min, +input.value));
      input.value = val.toFixed(input === el("Start") ? 2 : 0);
      detached.clear();
      selected = 0;
      refresh();
    };
  }
  el("Name").oninput = () => {
    el("Name").title = el("Name").value;
    validate();
  };
  function moveStart(e) {
    autoGrid = null;
    const rect = el("Wave").getBoundingClientRect();
    const seconds = audio.duration * (e.clientX - rect.left) / rect.width;
    el("Start").value = Math.max(0, Math.min(+el("Start").max, seconds)).toFixed(2);
    detached.clear();
    selected = 0;
    refresh();
  }
  el("Wave").onpointerdown = e => {
    el("Wave").setPointerCapture(e.pointerId);
    moveStart(e);
  };
  el("Wave").onpointermove = e => {
    if (el("Wave").hasPointerCapture(e.pointerId)) moveStart(e);
  };

  // The comparison follows the recording. Drum-only playback uses the
  // fixed BPM of the destination sequencer.
  function sourceTime(step) {
    if (toEnd && step === options.bars * STEPS) return audio.duration;
    return drumSourceTime(options, step);
  }

  function refresh() {
    stopPreview();
    const start = +el("Start").value, bpm = +el("Bpm").value;
    const max = drumBarCount(events, {...autoGrid, start, bpm}, audio.duration);
    el("Bars").max = max;
    el("Bars").value = toEnd ? max : Math.min(max, Math.max(1, +el("Bars").value));
    el("All").setAttribute("aria-pressed", String(toEnd));
    el("Half").disabled = bpm < 80;
    el("Double").disabled = bpm > 110;
    options = {...autoGrid, start, bpm, bars:+el("Bars").value, sensitivity:sliders.map(s => +s.value)};
    const end = Math.min(audio.duration, sourceTime(options.bars * STEPS));
    el("Range").textContent = clock(start) + " – " + clock(end);
    el("Selection").style.left = start / audio.duration * 100 + "%";
    el("Selection").style.width = (end - start) / audio.duration * 100 + "%";
    const tones = [[],[],[]];
    bars = quantizeDrums(events, options, tones);
    examples = drumToneExamples(tones);
    updateKit();
    const parts = repeatedDrumParts(bars);
    el("Parts").hidden = !parts.length;
    el("Repeats").replaceChildren(...parts.map(({start, other, length}) => {
      const btn = document.createElement("button");
      const range = i => (i+1) + "–" + (i+length);
      const times = i => clock(sourceTime(i*STEPS)) + " – " + clock(Math.min(audio.duration,sourceTime((i+length)*STEPS)));
      btn.textContent = range(start) + " ↔ " + range(other);
      btn.title = times(start) + " / " + times(other);
      btn.onclick = () => jump(selected >= start && selected < start+length ? other : start);
      return btn;
    }));
    sliders.forEach(s => {
      s.title = s.value + "%";
      s.style.setProperty("--level", s.title);
    });
    arrange();
  }

  function arrange() {
    stopPreview();
    const mode = el("Mode").querySelector(":checked").value;
    arrangement = arrangeDrumBars(bars, mode, detached, lanes.map(key => instruments.indexOf(key)));
    const {banks, order, variations} = arrangement;
    const changed = variations.filter(Boolean).length;
    el("Summary").textContent = t("diSummary", {bars:order.length, banks:banks.length});
    el("MergeInfo").textContent = changed ? t("diMerged", {n:changed}) : t("diUnchanged");
    const strip = el("Banks");
    const offset = strip.scrollLeft;
    strip.replaceChildren(...order.map((bank, i) => {
      const btn = document.createElement("button");
      const number = document.createElement("small");
      number.textContent = String(i+1).padStart(2,"0");
      btn.append(number, bankName(bank));
      btn.dataset.bank = bank;
      btn.classList.toggle("varied", variations[i]);
      btn.setAttribute("aria-label", t("diBar", {i:i+1, name:bankName(bank)}));
      btn.title = clock(sourceTime(i*STEPS));
      btn.onclick = () => jump(i);
      return btn;
    }));
    strip.scrollLeft = offset;
    render(Math.min(selected, bars.length-1));
    validate();
  }

  function jump(index) {
    stopPreview();
    render(index);
  }
  el("Home").onclick = () => jump(0);
  el("Mode").onchange = () => { detached.clear(); arrange(); };
  el("Detach").onclick = () => {
    stopPreview();
    if (detached.has(selected)) detached.delete(selected);
    else detached.add(selected);
    arrange();
  };
  el("Matches").onclick = () => {
    const {order} = arrangement;
    const bank = order[selected];
    const next = order.indexOf(bank, selected+1);
    jump(next < 0 ? order.indexOf(bank) : next);
  };
  const strip = el("Banks");
  function scrollState() {
    el("Prev").disabled = strip.scrollLeft < 1;
    el("Next").disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth-1;
  }
  el("Prev").onclick = () => strip.scrollBy({left:-strip.clientWidth*.85, behavior:"smooth"});
  el("Next").onclick = () => strip.scrollBy({left:strip.clientWidth*.85, behavior:"smooth"});
  strip.onscroll = scrollState;
  new ResizeObserver(() => {
    if (arrangement && !preview && strip.clientWidth) render(selected);
    else scrollState();
  }).observe(strip);
  strip.addEventListener("wheel", e => {
    if (e.ctrlKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
    const prev = strip.scrollLeft;
    strip.scrollLeft += e.deltaY;
    if (prev !== strip.scrollLeft) e.preventDefault();
  }, {passive:false});

  function validate() {
    const n = bars.flat(2).length;
    el("Hits").textContent = t("diHits", {n});
    const taken = nameTaken(el("Name").value.trim());
    const error = !n ? "diNone" : taken ? "diDuplicate" : "";
    el("Preview").disabled = el("Compare").disabled = !n || !!search || missingVoice;
    if (monitor.disabled) selectMonitor(monitors[0]);
    el("Apply").disabled = !!error || !!search || missingVoice;
    status(error ? t(error) : "", !!error);
  }

  function render(index, column = -1) {
    const {order} = arrangement;
    const bank = order[index];
    if (selected !== index || column === -1) {
      const start = sourceTime(index * STEPS);
      const end = Math.min(audio.duration, sourceTime((index+1) * STEPS));
      selected = index;
      let count = 0;
      for (let i = 0; i < order.length; i++) {
        const key = strip.children[i];
        key.setAttribute("aria-pressed", String(i === index));
        key.classList.toggle("linked", bank === order[i]);
        if (bank === order[i]) count++;
      }
      const target = strip.children[index];
      if (target.offsetLeft < strip.scrollLeft || target.offsetLeft + target.offsetWidth > strip.scrollLeft + strip.clientWidth) {
        strip.scrollLeft = target.offsetLeft - strip.clientWidth/4;
      }
      scrollState();
      el("BarName").textContent = t("diBar", {i:index+1, name:bankName(bank)});
      el("Time").textContent = clock(start) + " – " + clock(end);
      el("Matches").hidden = count < 2;
      el("Matches").textContent = t("diMatch", {n:count});
      el("Detach").hidden = count < 2 && !detached.has(index);
      el("Detach").textContent = t(detached.has(index) ? "diRelink" : "diDetach");
      el("Play").title = t("diFrom", {n:index+1});
      el("Current").style.left = start/audio.duration*100 + "%";
      el("Current").style.width = (end-start)/audio.duration*100 + "%";
    }
    cells.forEach((row, lane) => row.forEach((cell, col) => {
      cell.classList.toggle("on", bars[index][lane].includes(col));
      cell.classList.toggle("now", column === col);
    }));
    Array.from(el("Ruler").children).forEach((mark, col) => mark.classList.toggle("now", column === col));
  }

  // Queue only the next second of hits, even for a full recording.
  function stopPreview() {
    if (!preview) return;
    const run = preview;
    preview = null;
    run.request.abort();
    cancelAnimationFrame(run.frame);
    clearInterval(run.timer);
    el("Play").setAttribute("aria-pressed", "false");
    for (const source of run.sources) {
      source.onended = null;
      source.stop();
      source.disconnect();
    }
    run.sources.clear();
    el("Cursor").hidden = true;
    render(run.first);
  }

  function selectMonitor(button) {
    monitor = button;
    monitors.forEach(b => b.setAttribute("aria-pressed", String(b === monitor)));
  }

  async function listen(button) {
    const toggle = preview?.button === button;
    stopPreview();
    if (toggle) return;
    validate();
    const run = preview = {button, first:selected, sources:new Set(), request:new AbortController()};
    selectMonitor(button);
    el("Play").setAttribute("aria-pressed", "true");
    function failed() {
      if (preview !== run) return;
      stopPreview();
      status(t("diListenError"), true);
    }
    // Later timer callbacks run outside the initial try/catch. A closed
    // context or a scheduling failure must stop both clocks and all sources.
    const guarded = fn => () => {
      if (preview !== run) return;
      try { fn(); } catch { failed(); }
    };
    try {
      await ensureAudio();
      if (preview !== run) return;
      if (audioCtx.state === "suspended" || audioCtx.state === "interrupted") await audioCtx.resume();
      if (preview !== run) return;
      const original = button !== el("Preview"), drums = button !== el("Original");
      const name = selectedKit, kit = kits[name];
      const {order} = arrangement;
      let sounds;
      if (drums) {
        // A new rhythm uses kit defaults, independent of any channel swaps
        // in the previous song. Check even late hits before playback starts.
        sounds = await Promise.all(lanes.map(async (key, lane) => {
          if (!bars.some((bar, i) => i >= run.first && bar[lane].length)) return;
          if (name !== currentKit) {
            // Do not replace the sequencer's live sample cache or apply kit
            // changes to the previous rhythm while auditioning a new sound.
            const url = resolveSampleRef(kitSample(name,key));
            if (previewSounds.has(url)) return previewSounds.get(url);
            const sound = await decodeSample(url,audioCtx,run.request.signal);
            if (preview === run) previewSounds.set(url,sound);
            return sound;
          }
          const channel = getDefaultChannel(instruments.indexOf(key));
          await loadChannelBuffers(channel);
          const sound = sampleBuffers[channel.key]?.[0];
          if (!sound) throw new Error("Missing drum sample");
          return sound;
        }));
        if (preview !== run) return;
      }
      const first = run.first * STEPS, end = order.length * STEPS;
      const start = sourceTime(first), step = 15 / options.bpm;
      const delay = n => original ? sourceTime(n) - start : (n-first)*step;
      const length = original ? Math.min(audio.duration-start, delay(end)) : delay(end);
      const time = audioCtx.currentTime + .06;
      function schedule(buffer, when, level, offset = 0) {
        if (when >= length) return;
        const src = audioCtx.createBufferSource(), gain = audioCtx.createGain();
        src.buffer = buffer;
        gain.gain.value = level;
        src.connect(gain).connect(masterInput);
        src.start(time + when, offset, length - when);
        run.sources.add(src);
        src.onended = () => run.sources.delete(src);
      }
      if (original) schedule(audio, 0, drums ? .62 : 1, start);
      let next = first;
      function queue() {
        const elapsed = audioCtx.currentTime - time;
        while (next < end && delay(next) < elapsed + 1.25) {
          const when = delay(next);
          if (when > elapsed - .05) bars[Math.floor(next/STEPS)].forEach((row, lane) => {
            if (!row.includes(next % STEPS)) return;
            const key = lanes[lane];
            const level = (original ? .45 : .8) * drumVoiceGain(kit, key, 0);
            schedule(sounds[lane], when, level);
          });
          next++;
        }
        if (next === end) clearInterval(run.timer);
      }
      if (drums) {
        run.timer = setInterval(guarded(queue), 150);
        queue();
      }
      let index = first, last = -1;
      const tick = guarded(() => {
        if (audioCtx.state === "closed") return failed();
        const elapsed = Math.max(0, audioCtx.currentTime - time);
        if (elapsed >= length) return stopPreview();
        while (index+1 < end && delay(index+1) <= elapsed) index++;
        if (last !== index) {
          last = index;
          render(Math.floor(index / STEPS), index % STEPS);
        }
        const pos = original ? start+elapsed : sourceTime(first + elapsed/step);
        el("Cursor").hidden = false;
        el("Cursor").style.left = Math.min(100, pos / audio.duration * 100) + "%";
        run.frame = requestAnimationFrame(tick);
      });
      tick();
    } catch {
      failed();
    }
  }
  el("Play").onclick = () => listen(monitor);
  monitors.forEach(button => button.onclick = () => listen(button));

  el("Apply").onclick = async () => {
    if (search || missingVoice) return;
    stopPreview();
    const token = generation, pending = arrangement, kit = selectedKit;
    el("Apply").disabled = true;
    const result = await withRhythmLock(CUSTOM_PATTERN_KEY, () => {
      if (!dialog.open || generation !== token || pending !== arrangement ||
          search || missingVoice || kit !== selectedKit) return;
      const {banks, sequence} = arrangement;
      const name = el("Name").value.trim();
      if (nameTaken(name) || !bars.flat(2).length) return validate();
      const data = banks.map(bank => instruments.map(key => {
        const lane = lanes.indexOf(key);
        return lane < 0 ? [] : bank[lane].map(col => [col, 1]);
      }));
      const next = {...customPatterns};
      if (draftName) next[draftName] = captureRhythm();
      next[name] = {
        banks: data, pattern: data[0], bankCount: data.length, sequence,
        accents: [], bpm: options.bpm, kit, createdAt: Date.now()
      };
      const error = saveCustomPatternsToStorage(next);
      if (!error) customPatterns = next;
      return {error, name, next};
    });
    if (!result || generation !== token || !dialog.open) return;
    const {error, name, next} = result;
    if (error) validate();
    if (error === "rhythmConflict") {
      el("Info").textContent = t(error);
      return;
    }
    if (error) {
      if (!window.confirm(t("diStorage"))) return;
      const notice = document.getElementById("rhythmStorageNotice");
      notice.dataset.i18n = "rhythmTemporary";
      notice.textContent = t("rhythmTemporary");
      notice.hidden = false;
      customPatterns = next;
    }
    dialog.close();
    if (pickingSlot >= 0) exitPicking();
    renderRhythmChips();
    await selectRhythm(name);
    document.querySelector("#rhythmChips .chip.active")?.scrollIntoView({block: "nearest"});
  };
})();
