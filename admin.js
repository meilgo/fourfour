(function () {
  const P = window.FOURFOUR_PRESETS;
  const STEPS = P.STEPS || 16;
  const INSTRUMENTS = P.instruments;
  const BUILTIN_KITS = P.kits;
  const BUILTIN_PATTERNS = P.patterns;
  const BUILTIN_LAYERS = P.patternLayers || {};
  const BUILTIN_META = {
    Rock: { bpm: 110, kit: "Acoustic" },
    Funk: { bpm: 82, kit: "Acoustic" },
    Techno: { bpm: 132, kit: "808" },
  };
  const SESSION_KEY = "fourfour_admin_session_v1";
  const uploadPrefix = "samples/uploads/";

  const CHANNEL_ZH = {
    Perc: "打击乐",
    Crash: "碎音镲",
    Ride: "叮叮镲",
    "Hi-Hat": "踩镲",
    Rim: "边击",
    "Tom Hi": "高音桶鼓",
    Snare: "军鼓",
    Kick: "底鼓",
    Sidestick: "边击",
    "Rack Tom": "桶鼓",
    "Floor Tom": "地桶鼓",
    Clap: "拍手",
    Cowbell: "牛铃",
    Tom: "桶鼓",
    Conga: "康加鼓",
    Shaker: "沙锤",
  };

  const SAMPLE_DRAG_MIME = "application/x-fourfour-sample";

  function dragHasSample(e) {
    const types = e.dataTransfer && e.dataTransfer.types;
    if (!types) return false;
    try {
      if (Array.isArray(types)) return types.includes(SAMPLE_DRAG_MIME);
      if (typeof types.contains === "function") return types.contains(SAMPLE_DRAG_MIME);
      if (typeof types.indexOf === "function") return types.indexOf(SAMPLE_DRAG_MIME) !== -1;
    } catch {}
    return false;
  }

  function adminKitChannelList(kit) {
    const list = [];
    INSTRUMENTS.forEach((inst, idx) => {
      const label = kit.labels?.[idx] || inst;
      list.push({
        key: inst,
        label,
        labelZh: kit.labelsZh?.[idx] || CHANNEL_ZH[label] || "",
        samples: kit.samples?.[inst] || [],
        isExtra: false,
        rowIdx: idx,
      });
    });
    Object.values(kit.channels || {}).forEach((arr) => {
      (arr || []).forEach((ch) => {
        list.push({
          key: ch.key,
          label: ch.label || ch.key,
          labelZh: ch.labelZh || CHANNEL_ZH[ch.label || ch.key] || "",
          samples: ch.samples || [],
          isExtra: true,
          rowIdx: null,
        });
      });
    });
    return list;
  }

  function kitChannelSamples(kit, key) {
    if (kit.samples && Array.isArray(kit.samples[key])) return kit.samples[key];
    const lists = Object.values(kit.channels || {});
    for (const arr of lists) {
      const ch = (arr || []).find((c) => c.key === key);
      if (ch) {
        if (!Array.isArray(ch.samples)) ch.samples = [];
        return ch.samples;
      }
    }
    return null;
  }

  function findExtraChannel(kit, key) {
    for (const arr of Object.values(kit.channels || {})) {
      const ch = (arr || []).find((c) => c.key === key);
      if (ch) return ch;
    }
    return null;
  }

  function removeSampleFromKit(kit, id) {
    INSTRUMENTS.forEach((inst) => {
      if (Array.isArray(kit.samples[inst])) {
        kit.samples[inst] = kit.samples[inst].filter((s) => s.id !== id);
      }
    });
    Object.values(kit.channels || {}).forEach((arr) => {
      (arr || []).forEach((ch) => {
        if (Array.isArray(ch.samples)) {
          ch.samples = ch.samples.filter((s) => s.id !== id);
        }
      });
    });
  }

  function findSampleEntry(kit, id) {
    for (const inst of INSTRUMENTS) {
      const s = (kit.samples?.[inst] || []).find((x) => x.id === id);
      if (s) return { ...s };
    }
    for (const arr of Object.values(kit.channels || {})) {
      for (const ch of arr || []) {
        const s = (ch.samples || []).find((x) => x.id === id);
        if (s) return { ...s };
      }
    }
    const l = state.library.find((x) => x.id === id);
    if (l) return { id: l.id, name: l.name, rel: l.rel, url: l.url, missing: l.missing };
    return null;
  }

  function handleSampleDrop(e, kit, targetKey, wrap) {
    const id = e.dataTransfer.getData(SAMPLE_DRAG_MIME);
    if (!id) return;
    const chips = Array.from(wrap.querySelectorAll(".kit-sample"));
    let dropIdx = 0;
    for (let i = 0; i < chips.length; i++) {
      const r = chips[i].getBoundingClientRect();
      if (e.clientY > r.top + r.height / 2) dropIdx = i + 1;
    }
    const target = kitChannelSamples(kit, targetKey);
    if (!target) return;
    const srcIdx = target.findIndex((x) => x.id === id);
    if (srcIdx !== -1 && srcIdx < dropIdx) dropIdx--;
    const item =
      srcIdx !== -1 ? { ...target[srcIdx] } : findSampleEntry(kit, id);
    removeSampleFromKit(kit, id);
    const fresh = kitChannelSamples(kit, targetKey);
    if (item && fresh) {
      fresh.splice(Math.max(0, Math.min(dropIdx, fresh.length)), 0, item);
    }
    kit.modified = true;
    persistState();
    renderKitEditor();
    populateKitRowSelects();
    updateExportSummary();
  }

  function addSampleToKit(kit, targetKey, id, insertIndex) {
    const item = findSampleEntry(kit, id);
    if (!item) return;
    const target = kitChannelSamples(kit, targetKey);
    if (!target) return;
    removeSampleFromKit(kit, id);
    const fresh = kitChannelSamples(kit, targetKey);
    if (!fresh) return;
    if (insertIndex == null || insertIndex >= fresh.length) fresh.push(item);
    else fresh.splice(insertIndex, 0, item);
    kit.modified = true;
    persistState();
    renderKitEditor();
    populateKitRowSelects();
    updateExportSummary();
  }

  const state = {
    rhythms: {},
    rhythmOrder: [],
    currentRhythm: null,
    kits: {},
    kitOrder: [],
    currentKit: null,
    library: [],
    libCounter: 0,
  };

  let audioCtx = null;
  const activeSources = new Map();
  const playingLib = new Set();

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function sanitizeFilename(name) {
    const base = name.replace(/\.[a-z0-9]+$/i, "");
    const ext = (name.match(/\.[a-z0-9]+$/i) || [""])[0];
    const safe = base.replace(/[^a-zA-Z0-9._-]+/g, "_").replace(/^_+|_+$/g, "");
    return (safe || "sample") + ext.toLowerCase();
  }

  function toast(msg, isErr) {
    const wrap = $("#toastWrap");
    const el = document.createElement("div");
    el.className = "toast" + (isErr ? " err" : "");
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  function log(msg, cls) {
    const box = $("#exportLog");
    const el = document.createElement("div");
    el.className = cls || "";
    el.textContent = msg;
    box.appendChild(el);
  }

  function clearLog() {
    $("#exportLog").innerHTML = "";
  }

  function modal({ title, body, okText = "OK", onOk }) {
    $("#modalTitle").textContent = title;
    const bodyEl = $("#modalBody");
    bodyEl.innerHTML = "";
    const input = document.createElement("input");
    input.type = "text";
    input.autocomplete = "off";
    bodyEl.appendChild(input);
    $("#modalOkBtn").textContent = okText;
    const backdrop = $("#modalBackdrop");
    backdrop.classList.remove("hidden");
    const cancel = () => backdrop.classList.add("hidden");
    $("#modalCancelBtn").onclick = cancel;
    $("#modalOkBtn").onclick = () => {
      cancel();
      onOk(input.value);
    };
    input.focus();
    setTimeout(() => input.select(), 0);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        $("#modalOkBtn").click();
      }
      if (e.key === "Escape") cancel();
    });
  }

  /* ---------------- Audio audition ---------------- */

  function ensureAudio() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  async function decodeUrl(url) {
    const ctx = ensureAudio();
    const resp = await fetch(url);
    const buf = await resp.arrayBuffer();
    return ctx.decodeAudioData(buf);
  }

  async function playAudio(key, url) {
    stopAudio(key);
    const ctx = ensureAudio();
    let buffer;
    try {
      buffer = await decodeUrl(url);
    } catch (e) {
      toast("无法解码音频：" + url, true);
      return;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(1, ctx.currentTime + 0.008);
    src.connect(gain);
    gain.connect(ctx.destination);
    src.onended = () => {
      activeSources.delete(key);
      playingLib.delete(key);
      updateLibPlayButtons();
    };
    src.start();
    activeSources.set(key, src);
    playingLib.add(key);
    updateLibPlayButtons();
  }

  function stopAudio(key) {
    const src = activeSources.get(key);
    if (src) {
      try { src.stop(); } catch {}
      activeSources.delete(key);
    }
    playingLib.delete(key);
    updateLibPlayButtons();
  }

  function updateLibPlayButtons() {
    $$(".lib-play").forEach((btn) => {
      const id = btn.dataset.id;
      btn.classList.toggle("playing", playingLib.has(id));
      btn.textContent = playingLib.has(id) ? "\u25A0" : "\u25B6";
    });
  }

  /* ---------------- Rhythm playback engine ---------------- */

  let adminAudioCtx = null;
  let adminLoadedKit = null;
  let adminKitLoadId = 0;
  let adminBuffers = {};
  let adminTrackVolumes = Array(INSTRUMENTS.length).fill(1);
  let adminMutedTracks = Array(INSTRUMENTS.length).fill(false);
  let adminSoloTracks = Array(INSTRUMENTS.length).fill(false);
  let adminIsPlaying = false;
  let adminSchedulerTimer = null;
  let adminRafId = null;
  let adminNextNoteTime = 0;
  let adminCurrentStep = -1;
  let adminLastDrawnStep = -1;
  const adminNotesInQueue = [];
  const ADMIN_SCHEDULE_AHEAD = 0.12;

  function ensureAdminAudio() {
    if (!adminAudioCtx) {
      adminAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (adminAudioCtx.state === "suspended") adminAudioCtx.resume();
    return adminAudioCtx;
  }

  function adminChannelUrls(kitName) {
    const kit = state.kits[kitName] || BUILTIN_KITS[kitName];
    const out = {};
    if (!kit) return out;
    getAllAdminChannels(kit).forEach((ch) => {
      out[ch.key] = (ch.samples || []).map((s) => (typeof s === "string" ? s : (s.url || s.rel)));
    });
    return out;
  }

  let adminLoadPromise = null;
  let adminLoadingKit = null;

  async function loadAdminKit(kitName) {
    ensureAdminAudio();
    if (kitName === adminLoadedKit) return;
    if (kitName === adminLoadingKit && adminLoadPromise) return adminLoadPromise;
    const loadId = ++adminKitLoadId;
    const urlsByChannel = adminChannelUrls(kitName);
    const jobs = [];
    const staged = {};
    Object.keys(urlsByChannel).forEach((key) => {
      const urls = urlsByChannel[key] || [];
      staged[key] = [];
      urls.forEach((url, i) => {
        jobs.push((async () => {
          try {
            const res = await fetch(url);
            if (!res.ok) throw new Error("HTTP " + res.status);
            const arr = await res.arrayBuffer();
            staged[key][i] = await adminAudioCtx.decodeAudioData(arr);
          } catch (e) {
            staged[key][i] = null;
          }
        })());
      });
    });
    adminLoadingKit = kitName;
    const promise = Promise.all(jobs).then(() => {
      if (loadId !== adminKitLoadId) return;
      adminBuffers = staged;
      adminLoadedKit = kitName;
    });
    adminLoadPromise = promise;
    try {
      await promise;
    } finally {
      if (adminLoadPromise === promise) {
        adminLoadPromise = null;
        adminLoadingKit = null;
      }
    }
  }

  function playAdminInstrument(rowIdx, layer, when) {
    const r = state.rhythms[state.currentRhythm];
    if (!r) return;
    const channel = adminActiveChannel(r, rowIdx);
    const buffers = adminBuffers[channel.key];
    if (!buffers || !buffers.length) return;
    const maxLayer = buffers.length;
    const idx = Math.max(0, Math.min((layer || maxLayer) - 1, maxLayer - 1));
    const buf = buffers[idx];
    if (!buf || !adminAudioCtx) return;
    const t = when ?? adminAudioCtx.currentTime;
    const src = adminAudioCtx.createBufferSource();
    src.buffer = buf;
    const gain = adminAudioCtx.createGain();
    const anySolo = adminSoloTracks.some(Boolean);
    const audible = !adminMutedTracks[rowIdx] && (!anySolo || adminSoloTracks[rowIdx]);
    gain.gain.value = audible ? adminTrackVolumes[rowIdx] : 0;
    src.connect(gain);
    gain.connect(adminAudioCtx.destination);
    src.onended = () => { try { src.disconnect(); } catch (e) {} };
    src.start(t);
  }

  function adminAdvanceStep() {
    const r = state.rhythms[state.currentRhythm];
    const bpm = r && r.bpm ? r.bpm : 120;
    adminNextNoteTime += 60.0 / bpm / 4;
    adminCurrentStep = (adminCurrentStep + 1) % STEPS;
  }

  function adminScheduleStep(step, time) {
    const r = state.rhythms[state.currentRhythm];
    if (!r) return;
    r.grid.forEach((row, rowIdx) => {
      const layer = row[step];
      if (layer > 0) playAdminInstrument(rowIdx, layer, time);
    });
    adminNotesInQueue.push({ step, time });
  }

  function adminScheduler() {
    if (!adminIsPlaying || !adminAudioCtx) return;
    while (adminNextNoteTime < adminAudioCtx.currentTime + ADMIN_SCHEDULE_AHEAD) {
      if (adminNextNoteTime < adminAudioCtx.currentTime) {
        adminNextNoteTime = adminAudioCtx.currentTime + 0.05;
      }
      adminAdvanceStep();
      adminScheduleStep(adminCurrentStep, adminNextNoteTime);
    }
    adminSchedulerTimer = setTimeout(adminScheduler, 25);
  }

  function adminDrawLoop() {
    if (!adminIsPlaying || !adminAudioCtx) return;
    const now = adminAudioCtx.currentTime;
    let last = adminLastDrawnStep;
    while (adminNotesInQueue.length && adminNotesInQueue[0].time <= now) {
      last = adminNotesInQueue.shift().step;
    }
    if (last !== undefined) {
      adminHighlightStep(last);
      adminLastDrawnStep = last;
    }
    adminRafId = requestAnimationFrame(adminDrawLoop);
  }

  function adminHighlightStep(step) {
    $$("#rhythmGrid .pad").forEach((pad) => {
      pad.classList.toggle("current", parseInt(pad.dataset.col, 10) === step);
    });
  }

  function adminClearHighlight() {
    $$("#rhythmGrid .pad.current").forEach((p) => p.classList.remove("current"));
  }

  async function adminStart() {
    if (adminIsPlaying) return;
    const r = state.rhythms[state.currentRhythm];
    if (!r) return;
    await ensureAdminAudio();
    await loadAdminKit(r.kit);
    if (adminIsPlaying) return;
    adminIsPlaying = true;
    $("#adminPlayBtn").classList.add("playing");
    adminNextNoteTime = adminAudioCtx.currentTime - (60.0 / r.bpm / 4) + 0.05;
    adminCurrentStep = STEPS - 1;
    adminLastDrawnStep = -1;
    adminNotesInQueue.length = 0;
    adminScheduler();
    adminRafId = requestAnimationFrame(adminDrawLoop);
  }

  function adminStop() {
    adminIsPlaying = false;
    if (adminSchedulerTimer) {
      clearTimeout(adminSchedulerTimer);
      adminSchedulerTimer = null;
    }
    if (adminRafId) {
      cancelAnimationFrame(adminRafId);
      adminRafId = null;
    }
    adminNotesInQueue.length = 0;
    $("#adminPlayBtn").classList.remove("playing");
    adminClearHighlight();
  }

  function adminTogglePlay() {
    if ($("#adminPlayBtn") && $("#adminPlayBtn").classList.contains("playing")) {
      adminStop();
    } else {
      adminStart();
    }
  }

  async function previewAdminPad(rowIdx, layer) {
    if (!layer) return;
    const r = state.rhythms[state.currentRhythm];
    if (!r) return;
    await ensureAdminAudio();
    await loadAdminKit(r.kit);
    playAdminInstrument(rowIdx, layer, null);
  }

  function updateAdminVolTrack(track, val) {
    const clamped = Math.max(0, Math.min(1, val));
    const fill = track.querySelector(".vol-fill");
    const thumb = track.querySelector(".vol-thumb");
    if (fill) fill.style.width = `${clamped * 100}%`;
    if (thumb) thumb.style.setProperty("--level", `${clamped * 100}%`);
  }

  function buildAdminTrackVolumes() {
    const container = $("#adminTrackVolumes");
    if (!container) return;
    container.innerHTML = "";
    INSTRUMENTS.forEach((inst, i) => {
      const mixer = document.createElement("div");
      mixer.className = "track-mixer";
      mixer.dataset.index = i;

      const track = document.createElement("div");
      track.className = "vol-track";
      track.dataset.index = i;
      const bar = document.createElement("div");
      bar.className = "vol-bar";
      const fill = document.createElement("div");
      fill.className = "vol-fill";
      bar.appendChild(fill);
      const thumb = document.createElement("div");
      thumb.className = "vol-thumb";
      track.append(bar, thumb);
      updateAdminVolTrack(track, adminTrackVolumes[i]);

      track.addEventListener("mousedown", (e) => startAdminVolDrag(i, e));
      track.addEventListener("touchstart", (e) => startAdminVolDrag(i, e), { passive: false });

      const actions = document.createElement("div");
      actions.className = "track-actions";
      const muteBtn = document.createElement("button");
      muteBtn.className = "track-btn mute-btn";
      muteBtn.type = "button";
      muteBtn.textContent = "M";
      muteBtn.addEventListener("click", () => toggleAdminTrackMute(i));
      const soloBtn = document.createElement("button");
      soloBtn.className = "track-btn solo-btn";
      soloBtn.type = "button";
      soloBtn.textContent = "S";
      soloBtn.addEventListener("click", () => toggleAdminTrackSolo(i));
      actions.append(muteBtn, soloBtn);

      mixer.append(track, actions);
      container.appendChild(mixer);
    });
  }

  let adminDragRef = null;

  function startAdminVolDrag(i, e) {
    e.preventDefault();
    const track = document.querySelector(`.vol-track[data-index="${i}"]`);
    if (!track) return;
    adminDragRef = { i, track };

    const move = (ev) => {
      const rect = track.getBoundingClientRect();
      const clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      adminTrackVolumes[adminDragRef.i] = ratio;
      updateAdminVolTrack(track, ratio);
    };
    const up = () => {
      adminDragRef = null;
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseup", up);
      document.removeEventListener("touchmove", move);
      document.removeEventListener("touchend", up);
    };
    move(e);
    document.addEventListener("mousemove", move);
    document.addEventListener("mouseup", up);
    document.addEventListener("touchmove", move, { passive: false });
    document.addEventListener("touchend", up);
  }

  function updateAdminTrackMixerUI() {
    const anySolo = adminSoloTracks.some(Boolean);
    INSTRUMENTS.forEach((_, i) => {
      const mixer = document.querySelector(`.track-mixer[data-index="${i}"]`);
      if (!mixer) return;
      const muteBtn = mixer.querySelector(".mute-btn");
      const soloBtn = mixer.querySelector(".solo-btn");
      const volTrack = mixer.querySelector(".vol-track");
      const isMutedBySolo = anySolo && !adminSoloTracks[i];
      const active = adminMutedTracks[i] || isMutedBySolo;
      muteBtn.classList.toggle("active", active);
      soloBtn.classList.toggle("active", adminSoloTracks[i]);
      volTrack.classList.toggle("dimmed", active);
      muteBtn.disabled = isMutedBySolo;
      updateAdminVolTrack(volTrack, isMutedBySolo ? 0 : adminTrackVolumes[i]);
    });
  }

  function toggleAdminTrackMute(i) {
    adminMutedTracks[i] = !adminMutedTracks[i];
    updateAdminTrackMixerUI();
  }

  function toggleAdminTrackSolo(i) {
    adminSoloTracks[i] = !adminSoloTracks[i];
    updateAdminTrackMixerUI();
  }

  /* ---------------- Rhythm loading ---------------- */

  function resolveCell(rowPattern, col, defaultLayer) {
    if (!Array.isArray(rowPattern)) return 0;
    for (const item of rowPattern) {
      if (Array.isArray(item)) {
        if (item[0] === col) return item[1] ?? 0;
      } else if (item === col) {
        return defaultLayer;
      }
    }
    return 0;
  }

  function rhythmDefaultLayer(name, inst, maxLayer) {
    const config = BUILTIN_LAYERS[name]?.[inst];
    if (config == null) return maxLayer;
    const target = typeof config === "object"
      ? (config.default ?? maxLayer)
      : config;
    return Math.min(target, maxLayer);
  }

  function kitMaxLayer(kitName, inst) {
    const kit = state.kits[kitName] || BUILTIN_KITS[kitName];
    if (!kit) return 1;
    const urls = kit.samples?.[inst];
    return Math.max(1, Array.isArray(urls) ? urls.length : 1);
  }

  function getAllAdminChannels(kit) {
    const map = new Map();
    INSTRUMENTS.forEach((key, idx) => {
      const label = kit?.labels?.[idx] ?? key;
      const samples = kit?.samples?.[key];
      if (samples) {
        map.set(key, { key, label, labelZh: kit?.labelsZh?.[idx] || CHANNEL_ZH[label] || "", samples });
      }
    });
    Object.values(kit?.channels || {}).forEach((list) => {
      list.forEach((ch) => {
        if (!map.has(ch.key)) map.set(ch.key, { ...ch });
      });
    });
    return Array.from(map.values());
  }

  function adminActiveChannel(rhythm, rowIdx) {
    const kit = state.kits[rhythm.kit] || BUILTIN_KITS[rhythm.kit];
    const all = getAllAdminChannels(kit);
    const defaultKey = INSTRUMENTS[rowIdx];
    const assignedKey = rhythm.channels?.[rowIdx];
    const key = assignedKey || defaultKey;
    return (
      all.find((ch) => ch.key === key) || {
        key: defaultKey,
        label: kit?.labels?.[rowIdx] ?? defaultKey,
        labelZh: kit?.labelsZh?.[rowIdx] || CHANNEL_ZH[kit?.labels?.[rowIdx]] || "",
        samples: kit?.samples?.[defaultKey],
      }
    );
  }

  function adminRowMaxLayer(rhythm, rowIdx) {
    const channel = adminActiveChannel(rhythm, rowIdx);
    const urls = channel?.samples;
    return Math.max(1, Array.isArray(urls) ? urls.length : 1);
  }

  function adminRowLabel(rhythm, rowIdx) {
    const ch = adminActiveChannel(rhythm, rowIdx);
    return ch.labelZh || ch.label;
  }

  function selectAdminChannel(rowIdx, channelKey) {
    const r = state.rhythms[state.currentRhythm];
    if (!r) return;
    closeAdminChannelMenu();
    r.channels = r.channels || {};
    const defaultKey = INSTRUMENTS[rowIdx];
    if (channelKey === defaultKey) {
      delete r.channels[rowIdx];
    } else {
      r.channels[rowIdx] = channelKey;
    }
    markDirty(r.name);
    // 截断该行超出新通道最大层的层数
    const maxLayer = adminRowMaxLayer(r, rowIdx);
    r.grid[rowIdx] = r.grid[rowIdx].map((layer) =>
      layer > 0 ? Math.min(layer, maxLayer) : 0
    );
    renderGrid();
    updateRhythmStatus();
  }

  let adminChannelMenuEl = null;
  let adminChannelMenuHandler = null;

  function closeAdminChannelMenu() {
    if (adminChannelMenuEl) {
      adminChannelMenuEl.remove();
      adminChannelMenuEl = null;
    }
    if (adminChannelMenuHandler) {
      document.removeEventListener("click", adminChannelMenuHandler);
      adminChannelMenuHandler = null;
    }
  }

  function openAdminChannelMenu(rowIdx, anchor) {
    const r = state.rhythms[state.currentRhythm];
    if (!r) return;
    const kit = state.kits[r.kit] || BUILTIN_KITS[r.kit];
    const all = getAllAdminChannels(kit);
    if (all.length < 2) return;
    closeAdminChannelMenu();
    const activeKey = adminActiveChannel(r, rowIdx).key;
    const menu = document.createElement("div");
    menu.className = "admin-channel-menu";
    all.forEach((ch) => {
      const opt = document.createElement("button");
      opt.type = "button";
      opt.className = "channel-opt" + (ch.key === activeKey ? " active" : "");
      opt.textContent = ch.labelZh || ch.label;
      opt.dataset.key = ch.key;
      opt.addEventListener("click", (e) => {
        e.stopPropagation();
        selectAdminChannel(rowIdx, ch.key);
      });
      menu.appendChild(opt);
    });
    document.body.appendChild(menu);
    const rect = anchor.getBoundingClientRect();
    menu.style.top = `${rect.bottom + 4}px`;
    menu.style.left = `${rect.left}px`;
    adminChannelMenuEl = menu;
    adminChannelMenuHandler = (e) => {
      if (adminChannelMenuEl && !adminChannelMenuEl.contains(e.target)) {
        closeAdminChannelMenu();
      }
    };
    setTimeout(() => {
      document.addEventListener("click", adminChannelMenuHandler);
    }, 0);
  }

  function initialMetaFor(name) {
    return { ...(BUILTIN_META[name] || { bpm: 120, kit: "Acoustic" }) };
  }

  function loadBuiltinRhythm(name) {
    const pattern = BUILTIN_PATTERNS[name];
    if (!pattern) return null;
    const meta = initialMetaFor(name);
    const channels = P.patternChannels?.[name]
      ? { ...P.patternChannels[name] }
      : {};
    const grid = INSTRUMENTS.map((inst, rowIdx) => {
      const rhythm = { kit: meta.kit, channels };
      const maxLayer = adminRowMaxLayer(rhythm, rowIdx);
      const def = rhythmDefaultLayer(name, inst, maxLayer);
      return Array.from({ length: STEPS }, (_, col) =>
        Math.min(resolveCell(pattern[rowIdx], col, def), maxLayer)
      );
    });
    const accents = (P.patternAccents?.[name] || []).reduce((acc, s) => {
      acc[s] = true;
      return acc;
    }, Array(STEPS).fill(false));
    return {
      name,
      grid,
      accents,
      bpm: meta.bpm,
      kit: meta.kit,
      channels,
      dirty: false,
      builtin: true,
    };
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(SESSION_KEY));
      if (saved) {
        saved.rhythms?.forEach((r) => state.rhythms[r.name] = r);
        state.rhythmOrder = Array.from(new Set((saved.rhythmOrder || []))).filter((n) => state.rhythms[n]);
        saved.kits?.forEach((k) => state.kits[k.name] = k);
        state.kitOrder = Array.from(new Set((saved.kitOrder || []))).filter((n) => state.kits[n]);
        saved.library?.forEach((l) => {
          l.missing = true;
          state.library.push(l);
        });
        state.libCounter = saved.libCounter || state.library.length;
      }
    } catch {}
  }

  function persistState() {
    try {
      const data = {
        rhythms: Object.values(state.rhythms),
        rhythmOrder: state.rhythmOrder,
        kits: Object.values(state.kits),
        kitOrder: state.kitOrder,
        library: state.library.map((l) => ({ id: l.id, name: l.name })),
        libCounter: state.libCounter,
      };
      localStorage.setItem(SESSION_KEY, JSON.stringify(data));
    } catch {}
  }

  /* ---------------- Tabs ---------------- */

  function setupTabs() {
    $("#adminTabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".admin-tab");
      if (!btn) return;
      $$(".admin-tab").forEach((t) => t.classList.toggle("active", t === btn));
      $$(".admin-panel").forEach((p) => p.classList.remove("active"));
      $("#tab-" + btn.dataset.tab).classList.add("active");
    });
  }

  /* ---------------- Rhythm editor ---------------- */

  function markDirty(name) {
    const r = state.rhythms[name];
    if (!r) return;
    if (r.builtin) r.dirty = true;
    updateRhythmList();
  }

  function cyclePad(name, rowIdx, col) {
    const r = state.rhythms[name];
    if (!r) return;
    const maxLayer = adminRowMaxLayer(r, rowIdx);
    const cur = r.grid[rowIdx][col];
    r.grid[rowIdx][col] = cur >= maxLayer ? 0 : Math.min(cur + 1, maxLayer);
    markDirty(name);
    renderGrid();
    if (r.grid[rowIdx][col] > 0) {
      previewAdminPad(rowIdx, r.grid[rowIdx][col]);
    }
  }

  function clearGrid() {
    const r = state.rhythms[state.currentRhythm];
    if (!r) return;
    r.grid = INSTRUMENTS.map(() => Array(STEPS).fill(0));
    r.accents = Array(STEPS).fill(false);
    markDirty(r.name);
    renderGrid();
    renderAccents();
  }

  function updateRhythmList() {
    const list = $("#rhythmList");
    list.innerHTML = "";
    state.rhythmOrder.forEach((name) => {
      const r = state.rhythms[name];
      if (!r) return;
      const item = document.createElement("button");
      item.className = "rhythm-item" + (name === state.currentRhythm ? " active" : "");
      item.type = "button";
      const label = document.createElement("span");
      label.textContent = name;
      item.appendChild(label);
      if (r.dirty) {
        const badge = document.createElement("span");
        badge.className = "rhythm-badge";
        badge.textContent = "已编辑";
        item.appendChild(badge);
      }
      item.addEventListener("click", () => {
        selectRhythm(name);
      });
      list.appendChild(item);
    });
  }

  function selectRhythm(name) {
    if (!state.rhythms[name]) return;
    closeAdminChannelMenu();
    state.currentRhythm = name;
    const r = state.rhythms[name];
    $("#rhythmBpm").value = r.bpm;
    $("#rhythmKit").value = r.kit;
    adminTrackVolumes = Array(INSTRUMENTS.length).fill(0.8);
    adminMutedTracks = Array(INSTRUMENTS.length).fill(false);
    adminSoloTracks = Array(INSTRUMENTS.length).fill(false);
    adminLoadedKit = null;
    adminKitLoadId++;
    updateRhythmList();
    renderGrid();
    renderAccents();
    buildAdminTrackVolumes();
    updateAdminTrackMixerUI();
    updateRhythmStatus();
    if (adminIsPlaying) {
      loadAdminKit(r.kit).catch(() => {});
    }
  }

  function updateRhythmStatus() {
    const r = state.rhythms[state.currentRhythm];
    const status = $("#rhythmStatus");
    if (!r) return;
    status.textContent = r.dirty
      ? "已编辑，将包含在导出中"
      : "内置节奏，未修改";
  }

  function renderGrid() {
    const r = state.rhythms[state.currentRhythm];
    const wrap = $("#rhythmGrid");
    wrap.innerHTML = "";
    if (!r) return;
    INSTRUMENTS.forEach((inst, rowIdx) => {
      const label = document.createElement("button");
      label.type = "button";
      label.className = "track-label";
      label.dataset.row = rowIdx;
      label.title = "点击切换通道";
      label.addEventListener("click", () => openAdminChannelMenu(rowIdx, label));
      const labelText = document.createTextNode(adminRowLabel(r, rowIdx));
      label.appendChild(labelText);
      const caret = document.createElement("span");
      caret.className = "label-caret";
      caret.textContent = "\u25BE";
      label.appendChild(caret);
      wrap.appendChild(label);
      for (let col = 0; col < STEPS; col++) {
        const layer = r.grid[rowIdx][col];
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pad" + (layer > 0 ? " active l-" + Math.min(layer, 3) : "");
        btn.style.setProperty("--layer-ratio", Math.min(layer / 3, 1));
        const marker = document.createElement("span");
        marker.className = "pad-layer-marker";
        marker.setAttribute("aria-hidden", "true");
        btn.appendChild(marker);
        const hoverGlow = document.createElement("span");
        hoverGlow.className = "pad-hover-glow";
        hoverGlow.setAttribute("aria-hidden", "true");
        btn.appendChild(hoverGlow);
        const num = document.createElement("span");
        num.className = "pad-num";
        num.textContent = layer;
        btn.appendChild(num);
        btn.dataset.row = rowIdx;
        btn.dataset.col = col;
        btn.addEventListener("click", () => cyclePad(state.currentRhythm, rowIdx, col));
        wrap.appendChild(btn);
      }
    });
  }

  function renderAccents() {
    const r = state.rhythms[state.currentRhythm];
    const box = $("#accentSteps");
    box.innerHTML = "";
    if (!r) return;
    const accentIdxs = {};
    r.accents.forEach((on, col) => {
      if (on) accentIdxs[col] = r.accents.slice(0, col).filter(Boolean).length + 1;
    });
    for (let col = 0; col < STEPS; col++) {
      const btn = document.createElement("button");
      btn.type = "button";
      const isAccent = r.accents[col];
      btn.className =
        "beat-marker" +
        (isAccent ? " beat-number accent-number" : " beat-dot") +
        (isAccent ? " active" : "");
      if (isAccent) btn.textContent = accentIdxs[col];
      btn.dataset.step = col;
      btn.title = "点击切换重音";
      btn.addEventListener("click", () => {
        r.accents[col] = !r.accents[col];
        markDirty(r.name);
        renderAccents();
      });
      box.appendChild(btn);
    }
  }

  function ensureKitOptions() {
    const kitNames = [
      ...Object.keys(BUILTIN_KITS),
      ...Object.keys(state.kits).filter((n) => !BUILTIN_KITS[n]),
    ];
    const sel = $("#rhythmKit");
    sel.innerHTML = "";
    kitNames.forEach((n) => {
      const opt = document.createElement("option");
      opt.value = n;
      opt.textContent = n + (BUILTIN_KITS[n] ? "" : "（管理端）");
      sel.appendChild(opt);
    });
  }

  function ensureKitChips() {
    const list = $("#kitList");
    list.innerHTML = "";
    const kitNames = [
      ...Object.keys(state.kits),
      ...Object.keys(BUILTIN_KITS).filter((n) => !state.kits[n]),
    ];
    kitNames.forEach((n) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "kit-chip" + (n === state.currentKit ? " active" : "");
      chip.textContent = n + (BUILTIN_KITS[n] ? "" : " \u2713 自定义");
      chip.addEventListener("click", () => {
        selectKit(n);
      });
      list.appendChild(chip);
    });
  }

  function addRhythm(name) {
    if (!name || !name.trim()) return;
    const trimmed = name.trim();
    if (state.rhythms[trimmed] || BUILTIN_PATTERNS[trimmed]) {
      toast("节奏名称已存在", true);
      return;
    }
    state.rhythms[trimmed] = {
      name: trimmed,
      grid: INSTRUMENTS.map(() => Array(STEPS).fill(0)),
      accents: Array(STEPS).fill(false),
      bpm: 120,
      kit: "Acoustic",
      channels: {},
      dirty: true,
      builtin: false,
    };
    state.rhythmOrder.push(trimmed);
    persistState();
    selectRhythm(trimmed);
  }

  function duplicateRhythm() {
    const src = state.rhythms[state.currentRhythm];
    if (!src) return;
    let n = 2;
    let base = src.name;
    let newName = base + " copy";
    while (state.rhythms[newName]) {
      newName = `${base} copy ${n}`;
      n++;
    }
    state.rhythms[newName] = {
      name: newName,
      grid: src.grid.map((row) => [...row]),
      accents: [...src.accents],
      bpm: src.bpm,
      kit: src.kit,
      channels: { ...(src.channels || {}) },
      dirty: true,
      builtin: false,
    };
    state.rhythmOrder.push(newName);
    persistState();
    selectRhythm(newName);
  }

  function deleteRhythm() {
    const r = state.rhythms[state.currentRhythm];
    if (!r) return;
    if (r.builtin && !r.dirty) {
      toast("内置节奏不能删除", true);
      return;
    }
    state.rhythmOrder = state.rhythmOrder.filter((n) => n !== r.name);
    delete state.rhythms[r.name];
    state.currentRhythm = state.rhythmOrder[0] || null;
    persistState();
    if (state.currentRhythm) {
      selectRhythm(state.currentRhythm);
    } else {
      updateRhythmList();
      $("#rhythmGrid").innerHTML = "";
      $("#accentSteps").innerHTML = "";
    }
  }

  function setupRhythmEvents() {
    $("#adminPlayBtn").addEventListener("click", adminTogglePlay);
    $("#addRhythmBtn").addEventListener("click", () => {
      modal({
        title: "新建节奏",
        okText: "创建",
        onOk: addRhythm,
      });
    });
    $("#duplicateRhythmBtn").addEventListener("click", duplicateRhythm);
    $("#deleteRhythmBtn").addEventListener("click", deleteRhythm);
    $("#clearRhythmBtn").addEventListener("click", clearGrid);
    $("#rhythmBpm").addEventListener("input", (e) => {
      const r = state.rhythms[state.currentRhythm];
      if (!r) return;
      r.bpm = Math.max(40, Math.min(240, parseInt(e.target.value, 10) || 120));
      markDirty(r.name);
      updateRhythmStatus();
    });
    const stepBpm = (delta) => {
      const r = state.rhythms[state.currentRhythm];
      if (!r) return;
      r.bpm = Math.max(40, Math.min(240, (r.bpm || 120) + delta));
      $("#rhythmBpm").value = r.bpm;
      markDirty(r.name);
      updateRhythmStatus();
    };
    $("#bpmMinusBtn").addEventListener("click", () => stepBpm(-1));
    $("#bpmPlusBtn").addEventListener("click", () => stepBpm(1));
    $("#rhythmKit").addEventListener("change", (e) => {
      const r = state.rhythms[state.currentRhythm];
      if (!r) return;
      r.kit = e.target.value;
      adminLoadedKit = null;
      adminKitLoadId++;
      markDirty(r.name);
      renderGrid();
      updateRhythmStatus();
      if (adminIsPlaying) {
        loadAdminKit(r.kit).catch(() => {});
      }
    });
  }

  /* ---------------- Sample library ---------------- */

  function addFiles(files) {
    const accepted = /\.(wav|mp3|ogg|m4a|aac|flac|mp4|aif|aiff)$/i;
    Array.from(files).forEach((file) => {
      const ok = accepted.test(file.name) || file.type.startsWith("audio/");
      if (!ok) return;
      const id = "lib" + (++state.libCounter);
      const entry = {
        id,
        name: file.name,
        rel: uploadPrefix + sanitizeFilename(file.name),
        url: URL.createObjectURL(file),
        size: file.size,
        missing: false,
      };
      state.library.push(entry);
    });
    persistState();
    renderLibrary();
    populateKitRowSelects();
    updateExportSummary();
  }

  function renderLibrary() {
    const list = $("#libraryList");
    list.innerHTML = "";
    state.library.forEach((entry) => {
      const item = document.createElement("div");
      item.className = "library-item";
      item.draggable = true;
      item.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData(SAMPLE_DRAG_MIME, entry.id);
        e.dataTransfer.effectAllowed = "copyMove";
        item.classList.add("dragging");
      });
      item.addEventListener("dragend", () => item.classList.remove("dragging"));
      const play = document.createElement("button");
      play.type = "button";
      play.className = "lib-play";
      play.dataset.id = entry.id;
      play.textContent = "\u25B6";
      play.addEventListener("click", () => {
        if (playingLib.has(entry.id)) {
          stopAudio(entry.id);
        } else if (entry.missing) {
          toast("文件不在当前会话中，请重新上传", true);
        } else {
          playAudio(entry.id, entry.url);
        }
      });
      const name = document.createElement("span");
      name.className = "lib-name";
      name.textContent = entry.name;
      name.title = entry.rel;
      const meta = document.createElement("span");
      meta.className = "lib-meta";
      meta.textContent = entry.missing
        ? "缺失"
        : (entry.size / 1024).toFixed(0) + " KB";
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "lib-remove";
      remove.textContent = "\u00D7";
      remove.title = "从采样库移除";
      remove.addEventListener("click", () => {
        stopAudio(entry.id);
        state.library = state.library.filter((l) => l.id !== entry.id);
        Object.values(state.kits).forEach((k) => {
          Object.keys(k.samples).forEach((inst) => {
            k.samples[inst] = k.samples[inst].filter((s) => s.id !== entry.id);
          });
        });
        persistState();
        renderLibrary();
        renderKitEditor();
        populateKitRowSelects();
        updateExportSummary();
      });
      item.append(play, name, meta, remove);
      list.appendChild(item);
    });
    updateLibPlayButtons();
  }

  function setupUpload() {
    const zone = $("#uploadZone");
    const input = $("#fileInput");
    zone.addEventListener("click", () => input.click());
    input.addEventListener("change", () => {
      addFiles(input.files);
      input.value = "";
    });
    ["dragenter", "dragover"].forEach((ev) => {
      zone.addEventListener(ev, (e) => {
        e.preventDefault();
        zone.classList.add("dragover");
      });
    });
    ["dragleave", "drop"].forEach((ev) => {
      zone.addEventListener(ev, (e) => {
        e.preventDefault();
        zone.classList.remove("dragover");
      });
    });
    zone.addEventListener("drop", (e) => addFiles(e.dataTransfer.files));
    $("#cleanupLibraryBtn").addEventListener("click", () => {
      const used = new Set();
      Object.values(state.kits).forEach((k) => {
        Object.values(k.samples).forEach((arr) => arr.forEach((s) => used.add(s.id)));
      });
      const before = state.library.length;
      state.library = state.library.filter((l) => used.has(l.id));
      if (state.library.length < before) {
        toast(`已移除 ${before - state.library.length} 个未分配采样`);
        persistState();
        renderLibrary();
        populateKitRowSelects();
        updateExportSummary();
      } else {
        toast("没有未分配采样");
      }
    });
  }

  /* ---------------- Kit builder ---------------- */

  function selectKit(name) {
    state.currentKit = name;
    ensureKitChips();
    renderKitEditor();
  }

  function newKit(name) {
    if (!name || !name.trim()) return;
    const trimmed = name.trim();
    if (state.kits[trimmed] || BUILTIN_KITS[trimmed]) {
      toast("套件名称已存在", true);
      return;
    }
    const samples = {};
    INSTRUMENTS.forEach((inst) => {
      samples[inst] = [];
    });
    state.kits[trimmed] = {
      name: trimmed,
      samples,
      labels: [...INSTRUMENTS],
      labelsZh: INSTRUMENTS.map((inst) => CHANNEL_ZH[inst] || ""),
    };
    state.kitOrder.push(trimmed);
    persistState();
    ensureKitOptions();
    ensureKitChips();
    selectKit(trimmed);
    $("#kitName").value = trimmed;
  }

  function cloneBuiltin(kitName) {
    if (!kitName) return;
    const src = BUILTIN_KITS[kitName];
    if (!src) return;
    const samples = {};
    INSTRUMENTS.forEach((inst) => {
      samples[inst] = [];
    });
    const newName = kitName + " (custom)";
    state.kits[newName] = {
      name: newName,
      samples,
      labels: src.labels ? [...src.labels] : [...INSTRUMENTS],
      labelsZh: src.labels
        ? src.labels.map((l) => CHANNEL_ZH[l] || "")
        : INSTRUMENTS.map((inst) => CHANNEL_ZH[inst] || ""),
    };
    state.kitOrder.push(newName);
    persistState();
    ensureKitOptions();
    ensureKitChips();
    selectKit(newName);
    $("#kitName").value = newName;
  }

  function materializeBuiltin(name) {
    const src = BUILTIN_KITS[name];
    if (!src) return;
    if (state.kits[name]) return state.kits[name];
    const samples = {};
    INSTRUMENTS.forEach((inst) => {
      samples[inst] = (src.samples?.[inst] || []).map((url, idx) =>
        urlToEntry(url, `builtin:${name}:${inst}:${idx}`)
      );
    });
    const channels = {};
    Object.entries(src.channels || {}).forEach(([group, arr]) => {
      channels[group] = (arr || []).map((ch) => {
        const entry = {
          key: ch.key,
          label: ch.label || ch.key,
          labelZh: CHANNEL_ZH[ch.label || ch.key] || "",
          samples: (ch.samples || []).map((url, idx) =>
            urlToEntry(url, `builtin:${name}:${ch.key}:${idx}`)
          ),
        };
        return entry;
      });
    });
    const kit = {
      name,
      samples,
      labels: src.labels ? [...src.labels] : [...INSTRUMENTS],
      labelsZh: (src.labels ? src.labels : INSTRUMENTS).map((l) => CHANNEL_ZH[l] || ""),
      channels: Object.keys(channels).length ? channels : undefined,
      masterGain: src.masterGain,
      channelGains: src.channelGains ? { ...src.channelGains } : undefined,
      isMaterialized: true,
      modified: false,
    };
    if (!state.kitOrder.includes(name)) state.kitOrder.push(name);
    state.kits[name] = kit;
    persistState();
    ensureKitOptions();
    ensureKitChips();
    return kit;
  }

  function urlToEntry(url, id) {
    const fname = decodeURIComponent(url.split("/").pop());
    return { id, name: fname, rel: url, url, missing: false };
  }

  function renderKitEditor() {
    const editor = $("#kitEditor");
    editor.innerHTML = "";
    const kitNameEl = $("#kitName");
    const kit = state.kits[state.currentKit];
    if (!kit) {
      const builtinKit = BUILTIN_KITS[state.currentKit];
      if (builtinKit) {
        kitNameEl.value = state.currentKit;
        materializeBuiltin(state.currentKit);
        renderKitEditor();
      } else {
        kitNameEl.value = "";
      }
      return;
    }
    kitNameEl.value = kit.name;

    const header = document.createElement("div");
    header.className = "editor-toolbar";
    const renameBtn = document.createElement("button");
    renameBtn.className = "admin-btn";
    renameBtn.type = "button";
    renameBtn.textContent = "保存名称";
    renameBtn.addEventListener("click", () => {
      const val = kitNameEl.value.trim();
      if (!val) return;
      const oldName = kit.name;
      if (val !== oldName && (state.kits[val] || BUILTIN_KITS[val])) {
      toast("套件名称已存在", true);
        return;
      }
      if (val !== oldName) {
        state.kits[val] = kit;
        delete state.kits[oldName];
        kit.name = val;
        kit.modified = true;
        state.kitOrder = state.kitOrder.map((n) => (n === oldName ? val : n));
        state.currentKit = val;
        ensureKitOptions();
        ensureKitChips();
        kitNameEl.value = val;
        toast("套件已重命名");
      }
    });
    const delBtn = document.createElement("button");
    delBtn.className = "admin-btn danger";
    delBtn.type = "button";
    delBtn.textContent = "删除套件";
    delBtn.addEventListener("click", () => {
      state.kitOrder = state.kitOrder.filter((n) => n !== kit.name);
      delete state.kits[kit.name];
      state.currentKit = state.kitOrder[0] || Object.keys(BUILTIN_KITS)[0];
      persistState();
      ensureKitOptions();
      ensureKitChips();
      renderKitEditor();
      populateKitRowSelects();
      updateExportSummary();
    });
    const addChanBtn = document.createElement("button");
    addChanBtn.className = "admin-btn";
    addChanBtn.type = "button";
    addChanBtn.textContent = "新增通道";
    addChanBtn.addEventListener("click", () => {
      if (!kit.channels) kit.channels = {};
      const group = "custom";
      if (!kit.channels[group]) kit.channels[group] = [];
      let n = 1;
      while (kit.channels[group].some((c) => c.key === "custom-" + n)) n++;
      kit.channels[group].push({ key: "custom-" + n, label: "新通道 " + n, labelZh: "", samples: [] });
      kit.modified = true;
      persistState();
      renderKitEditor();
      populateKitRowSelects();
      updateExportSummary();
    });
    header.append(renameBtn, delBtn, addChanBtn);
    editor.appendChild(header);

    const rowsWrap = document.createElement("div");
    rowsWrap.className = "kit-editor-rows";
    adminKitChannelList(kit).forEach((channel) => {
      rowsWrap.appendChild(buildKitRow(kit, channel));
    });
    editor.appendChild(rowsWrap);
  }

  function buildKitRow(kit, channel) {
    const row = document.createElement("div");
    row.className = "kit-row";

    const labelWrap = document.createElement("div");
    labelWrap.className = "kit-row-label";
    const enInput = document.createElement("input");
    enInput.type = "text";
    enInput.className = "kit-label-en-input";
    enInput.value = channel.label;
    enInput.placeholder = "英文名称（必填）";
    enInput.title = "英文名称（必填）";
    enInput.addEventListener("change", () => {
      const val = enInput.value.trim() || channel.key;
      if (channel.isExtra) {
        const ch = findExtraChannel(kit, channel.key);
        if (ch) ch.label = val;
      } else {
        kit.labels[channel.rowIdx] = val;
      }
      kit.modified = true;
      persistState();
      renderKitEditor();
      populateKitRowSelects();
      updateExportSummary();
    });
    const zhInput = document.createElement("input");
    zhInput.type = "text";
    zhInput.className = "kit-label-zh-input";
    zhInput.value = channel.labelZh || "";
    zhInput.placeholder = "中文名称（选填）";
    zhInput.title = "中文名称（选填）";
    zhInput.addEventListener("change", () => {
      const val = zhInput.value.trim();
      if (channel.isExtra) {
        const ch = findExtraChannel(kit, channel.key);
        if (ch) ch.labelZh = val || "";
      } else {
        if (!kit.labelsZh) kit.labelsZh = [];
        kit.labelsZh[channel.rowIdx] = val || "";
      }
      kit.modified = true;
      persistState();
      renderKitEditor();
      populateKitRowSelects();
      updateExportSummary();
    });
    labelWrap.append(enInput, zhInput);
    const unnamedHint = document.createElement("div");
    unnamedHint.className = "kit-row-hint";
    unnamedHint.textContent = "请填写名称或删除该通道";
    const hasEn = !!(channel.label && channel.label.trim());
    const isPlaceholder = /^新通道 \d+$/.test(channel.label || "");
    const isUnnamed = !hasEn || isPlaceholder;
    if (isUnnamed) labelWrap.appendChild(unnamedHint);
    if (channel.isExtra) {
      const delCh = document.createElement("button");
      delCh.type = "button";
      delCh.className = "lib-remove kit-channel-del";
      delCh.textContent = "\u00D7";
      delCh.title = "删除通道";
      delCh.addEventListener("click", () => {
        Object.values(kit.channels || {}).forEach((arr) => {
          const i = (arr || []).findIndex((c) => c.key === channel.key);
          if (i !== -1) arr.splice(i, 1);
        });
        kit.modified = true;
        persistState();
        renderKitEditor();
        populateKitRowSelects();
        updateExportSummary();
      });
      labelWrap.appendChild(delCh);
    }
    row.appendChild(labelWrap);

    const samplesWrap = document.createElement("div");
    samplesWrap.className = "kit-row-samples";
    samplesWrap.dataset.key = channel.key;
    channel.samples.forEach((s) => {
      const chip = document.createElement("div");
      chip.className = "kit-sample";
      chip.draggable = true;
      chip.dataset.id = s.id;
      chip.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData(SAMPLE_DRAG_MIME, s.id);
        e.dataTransfer.effectAllowed = "move";
        chip.classList.add("dragging");
      });
      chip.addEventListener("dragend", () => chip.classList.remove("dragging"));
      chip.addEventListener("dragover", (e) => {
        if (dragHasSample(e)) {
          e.preventDefault();
          e.stopPropagation();
          const r = chip.getBoundingClientRect();
          const before = e.clientY < r.top + r.height / 2;
          chip.classList.toggle("drop-before", before);
          chip.classList.toggle("drop-after", !before);
        }
      });
      chip.addEventListener("dragleave", () => {
        chip.classList.remove("drop-before", "drop-after");
      });
      chip.addEventListener("drop", () => {
        chip.classList.remove("drop-before", "drop-after");
      });
      const nameEl = document.createElement("span");
      nameEl.className = "kit-sample-name";
      nameEl.textContent = s.missing ? s.name + "（缺失）" : s.name;
      nameEl.title = s.rel;
      const slot = document.createElement("span");
      slot.className = "kit-sample-slot";
      slot.textContent = "第 " + (channel.samples.indexOf(s) + 1) + " 层";
      const play = document.createElement("button");
      play.type = "button";
      play.className = "lib-play";
      play.textContent = "\u25B6";
      play.addEventListener("click", () => {
        if (playingLib.has(s.id)) {
          stopAudio(s.id);
        } else if (s.missing) {
          toast("文件不在当前会话中，请重新上传", true);
        } else {
          playAudio(s.id, s.url);
        }
      });
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "lib-remove";
      remove.textContent = "\u00D7";
      remove.addEventListener("click", () => {
        const target = kitChannelSamples(kit, channel.key);
        if (!target) return;
        const i = target.findIndex((x) => x.id === s.id);
        if (i !== -1) target.splice(i, 1);
        kit.modified = true;
        persistState();
        renderKitEditor();
        populateKitRowSelects();
        updateExportSummary();
      });
      chip.append(play, nameEl, slot, remove);
      samplesWrap.appendChild(chip);
    });

    const addWrap = document.createElement("div");
    addWrap.className = "kit-row-add";
    const sel = document.createElement("select");
    sel.dataset.key = channel.key;
    const usedIds = new Set(channel.samples.map((s) => s.id));
    state.library
      .filter((l) => !usedIds.has(l.id))
      .forEach((l) => {
        const opt = document.createElement("option");
        opt.value = l.id;
        opt.textContent = l.name + (l.missing ? "（缺失）" : "");
        sel.appendChild(opt);
      });
    if (!sel.options.length) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "\u2014 请先上传采样 \u2014";
      sel.appendChild(opt);
    }
    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "admin-btn";
    addBtn.textContent = "添加";
    addBtn.addEventListener("click", () => {
      const id = sel.value;
      if (!id) return;
      addSampleToKit(kit, channel.key, id, null);
    });    addWrap.append(sel, addBtn);
    samplesWrap.appendChild(addWrap);
    if (!channel.samples.length) {
      const emptyHint = document.createElement("div");
      emptyHint.className = "kit-row-hint kit-row-hint-empty";
      emptyHint.textContent = "该通道暂无音频，请拖入采样，或删除该通道";
      samplesWrap.appendChild(emptyHint);
    }
    row.appendChild(samplesWrap);

    samplesWrap.addEventListener("dragover", (e) => {
      if (dragHasSample(e)) {
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        samplesWrap.classList.add("dragover");
      }
    });
    samplesWrap.addEventListener("dragleave", () => samplesWrap.classList.remove("dragover"));
    samplesWrap.addEventListener("drop", (e) => {
      e.preventDefault();
      samplesWrap.classList.remove("dragover");
      handleSampleDrop(e, kit, channel.key, samplesWrap);
    });

    return row;
  }

  function populateKitRowSelects() {
    const kit = state.kits[state.currentKit];
    if (!kit) return;
    const sels = $$(".kit-row-add select");
    sels.forEach((s) => {
      const key = s.dataset.key;
      const arr = kitChannelSamples(kit, key);
      if (!arr) return;
      const usedIds = new Set(arr.map((x) => x.id));
      const current = s.value;
      s.innerHTML = "";
      state.library
        .filter((l) => !usedIds.has(l.id))
        .forEach((l) => {
          const opt = document.createElement("option");
          opt.value = l.id;
          opt.textContent = l.name + (l.missing ? "（缺失）" : "");
          s.appendChild(opt);
        });
      if (!s.options.length) {
        const opt = document.createElement("option");
        opt.value = "";
        opt.textContent = "\u2014 请先上传采样 \u2014";
        s.appendChild(opt);
      } else if (state.library.some((l) => l.id === current)) {
        s.value = current;
      }
    });
  }

  function setupKitEvents() {
    $("#newKitBtn").addEventListener("click", () => {
      modal({ title: "新建套件名称", okText: "创建", onOk: newKit });
    });
    $("#cloneKitBtn").addEventListener("click", () => {
      const names = Object.keys(BUILTIN_KITS);
      const idx = names.indexOf(state.currentKit) === -1 ? 0 : names.indexOf(state.currentKit);
      cloneBuiltin(names[idx]);
    });
  }

  /* ---------------- Export ---------------- */

  function updateExportSummary() {
    const edited = Object.values(state.rhythms).filter((r) => r.dirty);
    const kitNames = Object.keys(state.kits).filter(
      (n) => !(state.kits[n].isMaterialized && !state.kits[n].modified)
    );
    const uploaded = state.library.filter((l) => !l.missing).length;
    $("#exportSummary").innerHTML =
      `待导出节奏：<span class="count">${edited.length}</span>` +
      ` &nbsp;\u00B7&nbsp; 待导出套件：<span class="count">${kitNames.length}</span>` +
      ` &nbsp;\u00B7&nbsp; 会话内采样：<span class="count">${uploaded}</span> / ${state.library.length}`;
  }

  function buildExport() {
    const rhythms = {};
    Object.values(state.rhythms).forEach((r) => {
      if (!r.dirty) return;
      const pattern = r.grid.map((row) => {
        const cells = [];
        row.forEach((layer, col) => {
          if (layer > 0) cells.push([col, layer]);
        });
        return cells;
      });
      const accents = [];
      r.accents.forEach((on, col) => { if (on) accents.push(col); });
      const entry = { bpm: r.bpm, kit: r.kit, pattern, accents };
      if (r.channels && Object.keys(r.channels).length) {
        entry.channels = { ...r.channels };
      }
      rhythms[r.name] = entry;
    });
    const kits = {};
    Object.values(state.kits).forEach((k) => {
      if (k.isMaterialized && !k.modified) return;
      const samples = {};
      let hasAny = false;
      INSTRUMENTS.forEach((inst) => {
        const arr = k.samples[inst] || [];
        if (arr.length) {
          hasAny = true;
          samples[inst] = arr.map((s) => s.rel);
        }
      });
      const channels = {};
      Object.entries(k.channels || {}).forEach(([group, arr]) => {
        const mapped = (arr || [])
          .filter((ch) => (ch.samples || []).length)
          .map((ch) => {
            const entry = {
              key: ch.key,
              label: ch.label || ch.key,
              samples: (ch.samples || []).map((s) => s.rel),
            };
            if (ch.labelZh) entry.labelZh = ch.labelZh;
            return entry;
          });
        if (mapped.length) {
          hasAny = true;
          channels[group] = mapped;
        }
      });
      if (!hasAny) return;
      const masterGain = BUILTIN_KITS[k.name]?.masterGain ?? 0.9;
      const channelGains = {};
      INSTRUMENTS.forEach((inst) => {
        channelGains[inst] = BUILTIN_KITS[k.name]?.channelGains?.[inst] ?? 1;
      });
      const entry = {
        masterGain,
        channelGains,
        labels: k.labels,
        samples,
      };
      if (k.labelsZh && k.labelsZh.some((z) => z)) entry.labelsZh = k.labelsZh;
      if (Object.keys(channels).length) entry.channels = channels;
      kits[k.name] = entry;
    });
    return { rhythms, kits };
  }

  function exportJson() {
    const { rhythms, kits } = buildExport();
    if (!Object.keys(rhythms).length && !Object.keys(kits).length) {
      toast("暂无可导出内容，请先编辑节奏或创建套件", true);
      return;
    }
    const data = { rhythms, kits };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "fourfour-admin-data.json";
    a.click();
    URL.revokeObjectURL(url);
    clearLog();
    log(`已导出 ${Object.keys(rhythms).length} 个节奏、${Object.keys(kits).length} 个套件。`, "ok");
    log("请将 fourfour-admin-data.json 放到项目根目录。", "ok");
    const missing = state.library.filter((l) => l.missing).length;
    if (missing) log(`注意：有 ${missing} 个采样被引用但不在当前会话中。`, "err");
    toast("JSON 已下载");
  }

  async function saveSamples() {
    const files = state.library.filter((l) => !l.missing);
    if (!files.length) {
      toast("没有可保存的上传采样", true);
      return;
    }
    let dir = null;
    if (window.showDirectoryPicker) {
      try {
        dir = await window.showDirectoryPicker({ mode: "readwrite" });
      } catch (e) {
        dir = null;
      }
    }
    clearLog();
    if (dir) {
      let okCount = 0;
      for (const entry of files) {
        try {
          const resp = await fetch(entry.url);
          const buf = await resp.arrayBuffer();
          const fname = sanitizeFilename(entry.name);
          const handle = await dir.getFileHandle(fname, { create: true });
          const writable = await handle.createWritable();
          await writable.write(buf);
          await writable.close();
          log(`已保存 ${fname}`, "ok");
          okCount++;
        } catch (e) {
          log(`保存失败 ${entry.name}：${e.message}`, "err");
        }
      }
      log(`已将 ${okCount}/${files.length} 保存到 ${dir.name}（应为 samples/uploads/）。`, "ok");
    } else {
      for (const entry of files) {
        const a = document.createElement("a");
        a.href = entry.url;
        a.download = sanitizeFilename(entry.name);
        a.click();
      }
      log("已逐个下载采样，请将它们放入 samples/uploads/。", "ok");
    }
    toast("采样已保存");
  }

  function setupExport() {
    $("#exportJsonBtn").addEventListener("click", exportJson);
    $("#saveSamplesBtn").addEventListener("click", saveSamples);
  }

  /* ---------------- Init ---------------- */

  function init() {
    loadState();
    Object.keys(BUILTIN_PATTERNS).forEach((name) => {
      const r = loadBuiltinRhythm(name);
      if (r) {
        state.rhythms[name] = r;
        if (!state.rhythmOrder.includes(name)) state.rhythmOrder.push(name);
      }
    });
    state.currentRhythm = state.rhythmOrder[0] || null;

    setupTabs();
    setupRhythmEvents();
    setupUpload();
    setupKitEvents();
    setupExport();
    ensureKitOptions();
    ensureKitChips();
    updateRhythmList();
    if (state.currentRhythm) selectRhythm(state.currentRhythm);
    if (!state.currentKit) {
      state.currentKit = state.kitOrder[0] || Object.keys(BUILTIN_KITS)[0];
    }
    renderLibrary();
    renderKitEditor();
    ensureKitChips();
    updateExportSummary();

    $("#saveStateBtn").addEventListener("click", () => {
      persistState();
      toast("会话已保存到本地存储");
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();