const STEPS = window.FOURFOUR_PRESETS.STEPS;
const instruments = window.FOURFOUR_PRESETS.instruments;
const BANKS = window.FOURFOUR_PRESETS.BANKS;

/* ---------- i18n ---------- */
const LANGUAGES = ["en", "zh"];
const i18n = {
  en: {
    settings: "Settings",
    language: "Language",
    rhythm: "Rhythm",
    sample: "Sample",
    random: "Random",
    accent: "Accent",
    mute: "Mute",
    solo: "Solo",
    masterVolume: "Master Volume",
    playPause: "Play/Pause",
    restart: "Restart",
    clear: "Clear",
    record: "Record",
    recordingDuration: "Recording Duration",
    volumeControl: "Volume Control",
    bpmControl: "BPM Control",
    muteUnmute: "Mute/Unmute",
    decreaseBpm: "Decrease BPM",
    increaseBpm: "Increase BPM",
    bankPattern: "Bank {n} Pads",
    audioSpectrum: "Audio Spectrum",
    clearConfirmTitle: "Clear all?",
    clearConfirmText: "This will clear all set pad sounds and accent markers.",
    cancel: "Cancel",
    confirmClear: "Clear",
    collapseExpandSettings: "Collapse/Expand Settings",
    collapseSettings: "Collapse Settings",
    expandSettings: "Expand Settings",
    timeSigTitle: "Click numbers to edit time signature",
    timeSigTop: "Time Signature Numerator",
    timeSigBottom: "Time Signature Denominator",
    smartDrumsToggle: "Smart Drums On/Off",
    smartDrumsRandom: "Random Generate",
    loud: "Loud",
    quiet: "Quiet",
    simple: "Simple",
    complex: "Complex",
    channelSelect: "Channel Selection",
    custom: "Custom",
    saveRhythm: "Save Rhythm",
    renameRhythm: "Rename",
    deleteRhythm: "Delete",
    rhythmNamePlaceholder: "My rhythm",
    rhythmNameExists: "This name already exists. Please choose another.",
    overwriteConfirm: "Overwrite existing rhythm?",
    deleteRhythmConfirm: "Delete this custom rhythm?",
    newRhythm: "New Rhythm",
    tip: "Tip",
    ok: "OK",
    save: "Save",
    // Drum pad mode
    seqMode: "Seq",
    padMode: "Pads",
    padModeTitle: "Drum Pads",
    recordToSeq: "Record to seq",
    saveToRhythm: "Save to rhythm",
    loop: "Loop",
    loopRecording: "REC…",
    loopClear: "Clear",
    saveEmpty: "Nothing to save yet — hit some pads first",
    loopMax: "Up to 8 loop layers",
    mergedTimeline: "Merge A–D into one continuous timeline",
    tapTempo: "TAP",
    loopBpmHint: "Tap the kick a few times to set BPM first (or use TAP)",
    insertColumnFront: "Insert a blank column before the first",
    deleteColumnFront: "Delete the first column",
    addColumnEnd: "Add a blank column at the end",
    deleteColumnEnd: "Delete the last column",
    loopStartHint: "Green = loop start · Yellow = loop end",
    keyMap: "Keys",
    keyMapTitle: "Pad Key Mapping",
    keyMapReset: "Reset",
    keyMapDone: "Done",
    keyMapHint: "Tap a pad's key, then press a new key to remap",
    keyMapListening: "Press a key…",
    keyMapConflict: "Key already used by another pad",
    keyMapPad: "Pad {n}",
    dpChannel: "Channel",
    dpLayer: "Layer",
    dpDone: "Done",
    dpEditHint: "Drag to move · drag corners to resize",
    dpMenuChannelSection: "Channel",
    dpMenuLayerSection: "Layer",
    dpRecordOn: "Recording — hits are written into the sequencer grid",
    dpKeyNote: "Play with keys: {keys}",
    dpRecording: "REC",
    dpClose: "Close",
    // Kit channel labels
    Sidestick: "Sidestick",
    Ride: "Ride",
    Crash: "Crash",
    "Hi-Hat": "Hi-Hat",
    "Rack Tom": "Rack Tom",
    "Floor Tom": "Floor Tom",
    Snare: "Snare",
    Kick: "Kick",
    Perc: "Perc",
    "Tom Hi": "Tom Hi",
    Rim: "Rim",
    Clap: "Clap",
    Cowbell: "Cowbell",
    Tom: "Tom",
    Conga: "Conga",
    Shaker: "Shaker",
  },
  zh: {
    settings: "设置",
    language: "语言",
    rhythm: "节奏型",
    sample: "鼓组",
    random: "随机鼓机",
    accent: "重音",
    mute: "静音",
    solo: "独奏",
    masterVolume: "主音量",
    playPause: "播放/暂停",
    restart: "从头播放",
    clear: "清空",
    record: "录音",
    recordingDuration: "录制时长",
    volumeControl: "音量控制",
    bpmControl: "速度控制",
    muteUnmute: "静音/取消静音",
    decreaseBpm: "减慢速度",
    increaseBpm: "加快速度",
    bankPattern: "第 {n} 组鼓垫",
    audioSpectrum: "音频频谱",
    clearConfirmTitle: "确定要清空吗？",
    clearConfirmText: "这会清除所有已设置好的鼓垫声音和重音标记。",
    cancel: "取消",
    confirmClear: "确定清空",
    collapseExpandSettings: "收起/展开设置",
    collapseSettings: "收起设置",
    expandSettings: "展开设置",
    timeSigTitle: "点击数字修改拍号",
    timeSigTop: "拍号分子",
    timeSigBottom: "拍号分母",
    smartDrumsToggle: "智能鼓机开关",
    smartDrumsRandom: "随机生成",
    loud: "响亮",
    quiet: "安静",
    simple: "简单",
    complex: "复杂",
    channelSelect: "通道选择",
    custom: "自定义",
    saveRhythm: "保存节奏",
    renameRhythm: "重命名",
    deleteRhythm: "删除",
    rhythmNamePlaceholder: "我的节奏",
    rhythmNameExists: "该名称已存在，请换一个。",
    overwriteConfirm: "是否覆盖已有节奏？",
    deleteRhythmConfirm: "确定要删除这个自定义节奏吗？",
    newRhythm: "新建节奏",
    tip: "提示",
    ok: "确定",
    save: "保存",
    // Drum pad mode
    seqMode: "音序",
    padMode: "打击",
    padModeTitle: "打击模式",
    recordToSeq: "录制到节奏",
    saveToRhythm: "保存到节奏",
    loop: "Loop",
    loopRecording: "录制中…",
    loopClear: "清空",
    saveEmpty: "还没有打击内容，先敲几个 pad 吧",
    loopMax: "最多叠加 8 层循环",
    mergedTimeline: "将 A–D 合并为一条完整时间线",
    tapTempo: "TAP",
    loopBpmHint: "建议先敲击底鼓确定 BPM，或用 TAP 按钮设置",
    insertColumnFront: "在第一列前插入一列空白",
    deleteColumnFront: "删除第一列",
    addColumnEnd: "在末尾增加一列空白",
    deleteColumnEnd: "删除最后一列",
    loopStartHint: "绿点 = 循环起点 · 黄点 = 循环终点",
    keyMap: "键位",
    keyMapTitle: "打击板键位映射",
    keyMapReset: "恢复默认",
    keyMapDone: "完成",
    keyMapHint: "点击任意 pad 的按键，再按下新按键即可重新映射",
    keyMapListening: "请按新按键…",
    keyMapConflict: "该按键已被其他 pad 使用",
    keyMapPad: "Pad {n}",
    dpChannel: "通道",
    dpLayer: "层级",
    dpDone: "完成",
    dpEditHint: "拖动移动位置 · 拖动四角调整大小",
    dpMenuChannelSection: "通道",
    dpMenuLayerSection: "层级",
    dpRecordOn: "正在录制，实时打击将写入音序网格",
    dpKeyNote: "敲击键盘 {keys} 即可发声",
    dpRecording: "录制中",
    dpClose: "关闭",
    // Kit channel labels
    Sidestick: "边击",
    Ride: "叮叮镲",
    Crash: "碎音镲",
    "Hi-Hat": "踩镲",
    "Rack Tom": "桶鼓",
    "Floor Tom": "地桶鼓",
    Snare: "军鼓",
    Kick: "底鼓",
    Perc: "打击乐",
    "Tom Hi": "高音桶鼓",
    Rim: "边击",
    Clap: "拍手",
    Cowbell: "牛铃",
    Tom: "桶鼓",
    Conga: "康加鼓",
    Shaker: "沙锤",
  },
};

let currentLang = "zh";

try {
  const saved = localStorage.getItem("fourfour_lang");
  if (saved && LANGUAGES.includes(saved)) {
    currentLang = saved;
  } else {
    const browserLang = navigator.language || navigator.userLanguage || "zh";
    currentLang = browserLang.toLowerCase().startsWith("zh") ? "zh" : "en";
  }
} catch {}

function t(key, vars = {}) {
  const dict = i18n[currentLang] || i18n.zh;
  let text = dict[key] ?? i18n.en[key] ?? key;
  Object.entries(vars).forEach(([k, v]) => {
    text = text.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
  });
  return text;
}

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (key) el.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    const vars = {};
    if (el.dataset.bankN) vars.n = el.dataset.bankN;
    const pairs = el.dataset.i18nAttr.split(";");
    pairs.forEach((pair) => {
      const [attr, key] = pair.split(":");
      if (attr && key) el.setAttribute(attr.trim(), t(key.trim(), vars));
    });
  });
}

function setLanguage(lang) {
  if (!LANGUAGES.includes(lang)) return;
  currentLang = lang;
  try { localStorage.setItem("fourfour_lang", lang); } catch {}
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  applyTranslations();
  syncDomToBank();
  buildTrackVolumes();
  buildBeatMarkers();
  updatePanelToggleAria();
}

let currentKit = "Acoustic";
let currentRhythm = "Rock";
let currentBank = 0;
let bankStates = Array.from({ length: BANKS }, () =>
  instruments.map(() => Array(STEPS).fill(0))
);

const sequencer = document.getElementById("sequencer");
const glowCanvas = document.getElementById("glowCanvas");
const bankTabs = document.getElementById("bankTabs");
const playBtn = document.getElementById("playBtn");
const clearBtn = document.getElementById("clearBtn");
const recordBtn = document.getElementById("recordBtn");
const recordTimer = document.getElementById("recordTimer");
const recordTimerDigits = document.getElementById("recordTimerDigits");
const clearConfirmModal = document.getElementById("clearConfirmModal");
const confirmClearBtn = document.getElementById("confirmClearBtn");
const cancelClearBtn = document.getElementById("cancelClearBtn");
const dialogModal = document.getElementById("dialogModal");
const dialogTitle = document.getElementById("dialogTitle");
const dialogMessage = document.getElementById("dialogMessage");
const dialogInputWrap = document.getElementById("dialogInputWrap");
const dialogInput = document.getElementById("dialogInput");
const dialogConfirmBtn = document.getElementById("dialogConfirmBtn");
const dialogCancelBtn = document.getElementById("dialogCancelBtn");
const restartBtn = document.getElementById("restartBtn");
const topBpmValue = document.getElementById("topBpmValue");
const topBpmMinus = document.getElementById("topBpmMinus");
const topBpmPlus = document.getElementById("topBpmPlus");
const topBpm = document.getElementById("topBpm");
const playheadBar = document.getElementById("playheadBar");
const schemeSelector = document.getElementById("schemeSelector");
const lightingToggle = document.getElementById("lightingToggle");
const pageLoader = document.getElementById("pageLoader");
const motionLayer = document.getElementById("motionLayer");
const spectrumCanvas = document.getElementById("spectrumCanvas");
const sdPad = document.getElementById("sdPad");
const sdPower = document.getElementById("sdPower");
const sdDice = document.getElementById("sdDice");
const appEl = document.querySelector(".app");

// 窗口大小或浏览器缩放变化时：100%~125% 区间内对 .app 做 CSS zoom 缩放，
// 同时考虑窗口可用宽高，确保 UI 不会被 body flex 容器挤到一起；
// 超过 125% 不再继续缩放，直接由 body overflow 产生滚动条。
function updateAppScale() {
  const scale = window.visualViewport ? window.visualViewport.scale : 1;
  // body 水平 padding 为 16px + 16px = 32px，垂直 padding 为 8px + 8px = 16px
  const availableWidth = Math.max(1, window.innerWidth - 32);
  const availableHeight = Math.max(1, window.innerHeight - 16);
  const isCollapsed = appEl && appEl.classList.contains('collapsed');
  const naturalWidth = isCollapsed ? 1320 : 1360;
  const naturalHeight = 788;
  // 当可用宽高不足时，需要把 .app 缩放到适应窗口；同时抵消浏览器缩放
  const widthScale = naturalWidth / availableWidth;
  const heightScale = naturalHeight / availableHeight;
  const needed = Math.max(scale, widthScale, heightScale);
  // 限制在 100%~125% 区间内
  const clamped = Math.max(1, Math.min(needed, 1.25));
  document.documentElement.style.setProperty("--app-scale", clamped.toFixed(3));
  document.documentElement.style.setProperty("--app-width", naturalWidth + "px");
  updateAppHeight();
}

// .app 高度随内容自适应，缩放容器高度与视觉高度保持一致，避免底部留白或内容被截断
function updateAppHeight() {
  if (!appEl) return;
  document.documentElement.style.setProperty("--app-height", appEl.offsetHeight + "px");
}

updateAppScale();

if (appEl && typeof ResizeObserver !== "undefined") {
  const appHeightObserver = new ResizeObserver(() => updateAppHeight());
  appHeightObserver.observe(appEl);
}

const pointerCoarse = window.matchMedia("(pointer: coarse)").matches;
const memory = navigator.deviceMemory || 4;
const cores = navigator.hardwareConcurrency || 4;
const dpr = window.devicePixelRatio || 1;
let lightingTier = "full";
if (pointerCoarse) {
  // Mobile devices keep static highlights only (no sustained RAF, no accent flash)
  // to avoid frame drops on iOS WebKit. Reveal strokes are computed once on click.
  if (memory >= 4 && cores >= 4) lightingTier = "reduced";
  else lightingTier = "minimal";
}
const panelToggle = document.getElementById("panelToggle");
const volumeSlider = document.getElementById("volumeSlider");
const volumeIconBtn = document.getElementById("volumeIconBtn");
const volumeControl = document.getElementById("volumeControl");
let beatNumbers = document.querySelectorAll(".beat-number");
let beatDots = document.querySelectorAll(".beat-dot");
let beatMarkerEls = [];
const beatMarkers = document.getElementById("beatMarkers");
const trackVolumesContainer = document.getElementById("trackVolumes");

let pads = [];
let isPlaying = false;
let isLoadingAudio = false;
let isRecording = false;
let recordStartTime = 0;
let recordRaf = null;
let lastRecordSeconds = -1;
let currentStep = 0;
let bpm = 110;
let timer = null;

// Web Audio lookahead scheduler：把未来多个 step 提前排进音频图，
// 避免主线程被其他应用/浏览器抢占时丢音。
let nextNoteTime = 0;
let schedulerTimer = null;
let drawRaf = null;
let lastDrawnStep = -1;
const SCHEDULE_AHEAD_TIME = 0.4; // 提前调度时长（秒）
const SCHEDULER_INTERVAL = 25; // 调度器心跳间隔（毫秒）
const notesInQueue = [];
const activeSources = new Set(); // 当前已调度但尚未播放完毕的音频源

const SCHEMES = ['aura', 'keylight'];
let lightingScheme = 'aura'; // aura 为默认：Reveal 光源扩散系统（旧版光效）全程启用
let lightingEnabled = true;
let schemeBeforeOff = 'aura';
if (appEl) {
  appEl.classList.add(`tier-${lightingTier}`);
  appEl.setAttribute('data-lighting-scheme', lightingScheme);
  appEl.classList.toggle('lighting-off', !lightingEnabled);
}
let volume = 0.8;
let isMuted = false;
let volumeBeforeMute = 0.8;
let timeSignature = { top: 4, bottom: 4 };
let accentSteps = [];
let accentHitTimer = null;
let glowCtx = null;
let glowRaf = null;
let glowPadRects = [];
let glowScale = 1;
var trackLabels = [];
let accentGlowActive = false;
const trackVolumes = Array(instruments.length).fill(0.8);
const mutedTracks = Array(instruments.length).fill(false);
const soloTracks = Array(instruments.length).fill(false);
let kitChannelAssignments = {}; // { kitName: { bankIdx: { rowIdx: channelKey } } }

const kits = window.FOURFOUR_PRESETS.kits;

const isLocalhost = (() => {
  const host = location.hostname;
  return (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "0.0.0.0" ||
    host === "::1" ||
    host.endsWith(".local") ||
    /^192\.168\./.test(host) ||
    /^10\./.test(host) ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(host) ||
    location.protocol === "file:"
  );
})();

const SAMPLE_BASE = isLocalhost
  ? ""
  : "https://fourfour-samples-1333371641.cos.ap-guangzhou.myqcloud.com";

function prefixKitSamples(kit) {
  if (!kit) return;
  Object.keys(kit.samples || {}).forEach((key) => {
    const urls = kit.samples[key];
    kit.samples[key] = (Array.isArray(urls) ? urls : [urls]).map(
      (url) => (typeof url === "string" && url.startsWith("samples") ? `${SAMPLE_BASE}/${url}` : url)
    );
  });
  Object.values(kit.channels || {}).forEach((channelList) => {
    channelList.forEach((channel) => {
      const urls = channel.samples;
      channel.samples = (Array.isArray(urls) ? urls : [urls]).map(
        (url) => (typeof url === "string" && url.startsWith("samples") ? `${SAMPLE_BASE}/${url}` : url)
      );
    });
  });
}

function prefixSamples() {
  Object.values(kits).forEach(prefixKitSamples);
}

prefixSamples();

let audioCtx = null;
let masterOut = null;
let spectrumAnalyser = null;
let spectrumCtx = null;
let spectrumDataArray = null;
let spectrumRafId = null;
let sampleBuffers = {};
let loadPromise = null;
let scriptProcessor = null;
let recordedBuffersL = [];
let recordedBuffersR = [];

// 8 轨：按音高/重要性从下到上为 Kick, Snare, Tom Hi, Rim, Hi-Hat, Ride, Crash, Perc
const patterns = window.FOURFOUR_PRESETS.patterns;

// 某些节奏预设中，特定鼓件使用固定 layer 而非最大层
// 支持按当前套件（currentKit）覆盖，例如 Rock 的 Hi-Hat 在默认套件用第 2 层，在 Acoustic 用第 1 层
const patternLayers = window.FOURFOUR_PRESETS.patternLayers;

// 节奏预设中需要切换的通道配置：{ 节奏名: { 行索引: 通道 key } }
const patternChannels = window.FOURFOUR_PRESETS.patternChannels;

// 节奏预设中的重音标记位置
const patternAccents = window.FOURFOUR_PRESETS.patternAccents;

// 管理员节奏的 BPM / 套件 覆盖（由 admin-loader 注入）
const adminRhythmMeta = window.FOURFOUR_ADMIN_RHYTHM_META || {};

const CUSTOM_BLANK_NAME = "__custom__";
const CUSTOM_PATTERN_KEY = "fourfour_custom_patterns";
let customPatterns = {};

function loadCustomPatterns() {
  try {
    const saved = localStorage.getItem(CUSTOM_PATTERN_KEY);
    if (saved) customPatterns = JSON.parse(saved);
  } catch {}
}

function saveCustomPatternsToStorage() {
  try {
    localStorage.setItem(CUSTOM_PATTERN_KEY, JSON.stringify(customPatterns));
  } catch {}
}

function isBuiltInRhythm(name) {
  return name !== CUSTOM_BLANK_NAME && !!patterns[name];
}

function isCustomRhythm(name) {
  return name !== CUSTOM_BLANK_NAME && !!customPatterns[name];
}

function getUniqueCustomName() {
  let n = 1;
  while (customPatterns[`${t("newRhythm")} ${n}`]) n++;
  return `${t("newRhythm")} ${n}`;
}

function getPatternLayer(name, rowIdx, maxLayer) {
  const inst = instruments[rowIdx];
  const config = patternLayers[name]?.[inst];
  if (config == null) return maxLayer;
  const target = typeof config === "object"
    ? (config[currentKit] ?? config.default ?? maxLayer)
    : config;
  return Math.min(target, maxLayer);
}

function hasActivePads(bank) {
  return bankStates[bank].some((row) => row.some((layer) => layer > 0));
}

function setBank(idx) {
  if (mergedTimeline) return; // 合并时间线下不区分 bank
  if (idx === currentBank) return;
  currentBank = idx;
  bankTabs.querySelectorAll(".bank-btn").forEach((btn) => {
    btn.classList.toggle("active", parseInt(btn.dataset.bank, 10) === currentBank);
  });
  syncDomToBank();
  updateVisualization();
}

function advanceBank() {
  for (let i = 1; i < BANKS; i++) {
    const nextBank = (currentBank + i) % BANKS;
    if (hasActivePads(nextBank)) {
      setBank(nextBank);
      return;
    }
  }
}

function syncDomToBank() {
  pads.forEach((row, rowIdx) => {
    const maxLayer = getMaxLayer(rowIdx);
    row.forEach((pad, col) => {
      if (!pad) return;
      // 合并时间线：col 为全局列，映射到具体 bank
      const bank = mergedTimeline ? Math.floor(col / STEPS) : currentBank;
      const c = mergedTimeline ? col % STEPS : col;
      updatePadVisuals(pad, bankStates[bank][rowIdx][c], maxLayer);
    });
  });
  trackLabels.forEach((label, rowIdx) => {
    if (label) label.textContent = channelDisplayName(getActiveChannel(rowIdx));
  });
  refreshSelectedCenters();
  scheduleRevealUpdate();
}

function resolvePatternCell(patternRow, col, defaultLayer) {
  if (!Array.isArray(patternRow)) return 0;
  for (const item of patternRow) {
    if (Array.isArray(item)) {
      if (item[0] === col) return item[1] ?? 0;
    } else if (item === col) {
      return defaultLayer;
    }
  }
  return 0;
}

function buildPatternRow(name, rowIdx) {
  const pattern = patterns[name];
  if (!pattern) return Array(STEPS).fill(0);
  const maxLayer = getMaxLayer(rowIdx);
  const defaultLayer = getPatternLayer(name, rowIdx, maxLayer);
  return Array.from({ length: STEPS }, (_, col) => {
    const layer = resolvePatternCell(pattern[rowIdx], col, defaultLayer);
    return layer > 0 ? Math.min(layer, maxLayer) : 0;
  });
}

function applyPatternToBank(name, bank) {
  if (!patterns[name]) return;
  bankStates[bank] = instruments.map((_, rowIdx) => buildPatternRow(name, rowIdx));
}

function applyPattern(name) {
  applyPatternToBank(name, currentBank);
  syncDomToBank();
  updateVisualization();
}

function applyPatternAllBanks(name) {
  if (name === CUSTOM_BLANK_NAME) {
    bankStates = Array.from({ length: BANKS }, () =>
      instruments.map(() => Array(STEPS).fill(0))
    );
    accentSteps = [];
    buildBeatMarkers();
    return;
  }
  if (patterns[name]) {
    bankStates = Array.from({ length: BANKS }, (_, bank) => {
      if (bank !== 0) {
        return instruments.map(() => Array(STEPS).fill(0));
      }
      return instruments.map((_, rowIdx) => buildPatternRow(name, rowIdx));
    });
    accentSteps = patternAccents[name] ? [...patternAccents[name]] : [];
    buildBeatMarkers();
    return;
  }
  if (customPatterns[name]) {
    const data = customPatterns[name];
    if (Array.isArray(data.banks) && data.banks.length === BANKS) {
      // 多 bank 节奏（合并时间线保存的 64 步内容）
      bankStates = data.banks.map((bankPattern) =>
        instruments.map((_, rowIdx) => {
          const maxLayer = getMaxLayer(rowIdx);
          const row = bankPattern[rowIdx] || [];
          return Array.from({ length: STEPS }, (_, col) => {
            const cell = row.find((item) => Array.isArray(item) && item[0] === col);
            return cell ? Math.min(cell[1], maxLayer) : 0;
          });
        })
      );
    } else {
      bankStates = Array.from({ length: BANKS }, (_, bank) => {
        if (bank !== 0) {
          return instruments.map(() => Array(STEPS).fill(0));
        }
        return instruments.map((_, rowIdx) => {
          const maxLayer = getMaxLayer(rowIdx);
          const rowPattern = data.pattern[rowIdx] || [];
          return Array.from({ length: STEPS }, (_, col) => {
            const cell = rowPattern.find((item) => Array.isArray(item) && item[0] === col);
            return cell ? Math.min(cell[1], maxLayer) : 0;
          });
        });
      });
    }
    accentSteps = data.accents ? [...data.accents] : [];
    buildBeatMarkers();
  }
}

function serializeCurrentPattern() {
  return bankStates[0].map((row) => {
    const cells = [];
    row.forEach((layer, col) => {
      if (layer > 0) cells.push([col, layer]);
    });
    return cells;
  });
}

// 序列化全部 4 个 bank（合并时间线保存用），旧数据无此字段时按单 bank 处理
function serializeAllBanks() {
  return bankStates.map((bank) =>
    bank.map((row) => {
      const cells = [];
      row.forEach((layer, col) => {
        if (layer > 0) cells.push([col, layer]);
      });
      return cells;
    })
  );
}

async function saveCurrentRhythm(name) {
  if (!name || !name.trim()) return false;
  const trimmed = name.trim();
  if (isBuiltInRhythm(trimmed)) {
    await openDialogModal({
      title: t("tip"),
      message: t("rhythmNameExists"),
      type: "alert",
      confirmText: t("ok"),
    });
    return false;
  }
  customPatterns[trimmed] = {
    pattern: serializeCurrentPattern(),
    banks: serializeAllBanks(),
    accents: [...accentSteps],
    bpm,
    kit: currentKit,
    createdAt: Date.now(),
  };
  saveCustomPatternsToStorage();
  currentRhythm = trimmed;
  renderRhythmChips();
  selectRhythmChip(trimmed);
  updateRhythmActions();
  return true;
}

async function renameCurrentRhythm(newName) {
  if (!isCustomRhythm(currentRhythm)) return false;
  if (!newName || !newName.trim()) return false;
  const trimmed = newName.trim();
  if (trimmed === currentRhythm) return true;
  if (patterns[trimmed] || customPatterns[trimmed]) {
    await openDialogModal({
      title: t("tip"),
      message: t("rhythmNameExists"),
      type: "alert",
      confirmText: t("ok"),
    });
    return false;
  }
  customPatterns[trimmed] = customPatterns[currentRhythm];
  delete customPatterns[currentRhythm];
  saveCustomPatternsToStorage();
  currentRhythm = trimmed;
  renderRhythmChips();
  selectRhythmChip(trimmed);
  return true;
}

function deleteCurrentRhythm() {
  if (!isCustomRhythm(currentRhythm)) return;
  delete customPatterns[currentRhythm];
  saveCustomPatternsToStorage();
  renderRhythmChips();
  selectRhythm("Rock");
}

function autoSaveCustomRhythm() {
  if (!isCustomRhythm(currentRhythm)) return;
  customPatterns[currentRhythm] = {
    ...customPatterns[currentRhythm],
    pattern: serializeCurrentPattern(),
    banks: serializeAllBanks(),
    accents: [...accentSteps],
    bpm,
    kit: currentKit,
  };
  saveCustomPatternsToStorage();
}

function setAudioLoading(loading) {
  isLoadingAudio = loading;
  playBtn.classList.toggle("loading", loading);
  playBtn.disabled = loading;
}

function selectRhythmChip(name) {
  const container = document.getElementById("rhythmChips");
  if (!container) return;
  container.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.rhythm === name);
  });
}

function updateRhythmActions() {
  const actions = document.getElementById("rhythmActions");
  if (!actions) return;
  actions.classList.add("visible");
  const isCustom = isCustomRhythm(currentRhythm);
  const renameBtn = document.getElementById("renameRhythmBtn");
  if (renameBtn) renameBtn.style.display = isCustom ? "block" : "none";
  const deleteBtn = document.getElementById("deleteRhythmBtn");
  if (deleteBtn) deleteBtn.style.display = isCustom ? "block" : "none";
}

async function selectRhythm(name) {
  currentRhythm = name;
  selectRhythmChip(name);
  updateRhythmActions();

  trackVolumes.fill(0.8);
  if (isBuiltInRhythm(name)) {
    if (name === "Rock") {
      setBpm(110);
      setKit("Acoustic");
    } else if (name === "Funk") {
      setBpm(82);
    } else if (name === "Techno") {
      setBpm(132);
      setKit("808");
    }
    const meta = adminRhythmMeta[name];
    if (meta) {
      if (meta.bpm) setBpm(meta.bpm);
      if (meta.kit && meta.kit !== currentKit) setKit(meta.kit);
    }
  } else if (isCustomRhythm(name) && customPatterns[name].bpm) {
    setBpm(customPatterns[name].bpm);
    if (customPatterns[name].kit && customPatterns[name].kit !== currentKit) {
      setKit(customPatterns[name].kit);
    }
  }
  trackVolumes.forEach((v, i) => setTrackVolume(i, v));
  await applyPatternChannels(name);
  applyPatternAllBanks(name);
  setBank(0);
  syncDomToBank();
  updateVisualization();
  dpRefreshPads(); // 打击模式 pad 的通道名可能随节奏预设变化
  // 合并时间线下：按新节奏的内容重置时间线长度并重建网格
  if (mergedTimeline) {
    dpRefreshTimelineLength(true);
    if (pads.length && pads[0].length !== dpCurrentTimelineLen) {
      buildSequencer(dpCurrentTimelineLen);
      buildBeatMarkers();
      syncDomToBank();
      updatePlayhead(currentStep);
    }
  }
  refreshRevealEls();
  refreshSelectedCenters();
  scheduleRevealUpdate();
}

function renderRhythmChips() {
  const container = document.getElementById("rhythmChips");
  if (!container) return;
  container.innerHTML = "";

  Object.keys(patterns).forEach((name) => {
    const btn = document.createElement("button");
    btn.className = "chip";
    btn.dataset.rhythm = name;
    btn.textContent = name;
    if (currentRhythm === name) btn.classList.add("active");
    container.appendChild(btn);
  });

  Object.keys(customPatterns).forEach((name) => {
    const btn = document.createElement("button");
    btn.className = "chip custom-rhythm-chip";
    btn.dataset.rhythm = name;
    btn.textContent = name;
    if (currentRhythm === name) btn.classList.add("active");
    container.appendChild(btn);
  });

  const addBtn = document.createElement("button");
  addBtn.className = "chip chip-add";
  addBtn.dataset.rhythm = CUSTOM_BLANK_NAME;
  addBtn.textContent = "+";
  addBtn.title = t("custom");
  if (currentRhythm === CUSTOM_BLANK_NAME) addBtn.classList.add("active");
  container.appendChild(addBtn);
}

function renderSampleChips() {
  const container = document.getElementById("sampleChips");
  if (!container) return;
  Object.keys(kits).forEach((name) => {
    if (container.querySelector(`[data-kit="${CSS.escape(name)}"]`)) return;
    const btn = document.createElement("button");
    btn.className = "chip";
    btn.type = "button";
    btn.dataset.kit = name;
    btn.textContent = name;
    if (currentKit === name) btn.classList.add("active");
    container.appendChild(btn);
  });
}

function hidePageLoader() {
  if (!pageLoader) return;
  pageLoader.classList.add("hidden");
  appEl.classList.add("loaded");
  // 动画结束后彻底移除 loader，避免遮挡交互
  setTimeout(() => {
    if (pageLoader && pageLoader.parentNode) {
      pageLoader.parentNode.removeChild(pageLoader);
    }
  }, 700);
}

async function ensureAudio() {
  if (loadPromise) return loadPromise;
  setAudioLoading(true);
  loadPromise = (async () => {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      audioCtx.onstatechange = () => {
        // 当系统音频从 suspended/interrupted 恢复为 running 时，
        // 重新对齐调度时间，避免过期 note 堆积造成爆音或丢音。
        if (audioCtx && audioCtx.state === "running" && isPlaying) {
          if (schedulerTimer) clearTimeout(schedulerTimer);
          if (drawRaf) cancelAnimationFrame(drawRaf);
          notesInQueue.length = 0;
          nextNoteTime = audioCtx.currentTime - (60.0 / bpm / 4) + 0.05;
          currentStep = STEPS - 1;
          lastDrawnStep = -1;
          scheduler();
          drawLoop();
        }
      };
    }
    if (!masterOut) {
      masterOut = audioCtx.createGain();
      masterOut.connect(audioCtx.destination);
      initSpectrumAnalyser();
    }
    if (audioCtx.state === "suspended") {
      await audioCtx.resume();
    }
    await loadSamples();
  })();
  try {
    await loadPromise;
  } finally {
    setAudioLoading(false);
  }
  return loadPromise;
}

function initSpectrumAnalyser() {
  if (!audioCtx || !masterOut || spectrumAnalyser) return;
  spectrumAnalyser = audioCtx.createAnalyser();
  spectrumAnalyser.fftSize = 64;
  spectrumAnalyser.smoothingTimeConstant = 0.6;
  masterOut.connect(spectrumAnalyser);

  if (spectrumCanvas) {
    spectrumCtx = spectrumCanvas.getContext("2d");
    resizeSpectrumCanvas();
    drawSpectrum();
  }
}

function resizeSpectrumCanvas() {
  if (!spectrumCanvas || !spectrumCtx) return;
  const rect = spectrumCanvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  // 显式固定 CSS 尺寸，避免 canvas 按固有（attribute）尺寸渲染，
  // 防止高分屏下画布把右侧扬声器挤出 display-stage 而被裁剪
  spectrumCanvas.style.width = rect.width + "px";
  spectrumCanvas.style.height = rect.height + "px";
  spectrumCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
  spectrumCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
  spectrumCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawSpectrum() {
  if (spectrumRafId) {
    cancelAnimationFrame(spectrumRafId);
    spectrumRafId = null;
  }

  function frame() {
    if (!spectrumAnalyser || !spectrumCtx || !spectrumCanvas) {
      spectrumRafId = requestAnimationFrame(frame);
      return;
    }

    const bufferLength = spectrumAnalyser.frequencyBinCount;
    if (!spectrumDataArray || spectrumDataArray.length !== bufferLength) {
      spectrumDataArray = new Uint8Array(bufferLength);
    }
    spectrumAnalyser.getByteFrequencyData(spectrumDataArray);

    const cssWidth = spectrumCanvas.width / (window.devicePixelRatio || 1);
    const cssHeight = spectrumCanvas.height / (window.devicePixelRatio || 1);

    // 默认黑灰色玻璃屏背景
    spectrumCtx.fillStyle = "#181818";
    spectrumCtx.fillRect(0, 0, cssWidth, cssHeight);

    if (!isPlaying) {
      spectrumRafId = requestAnimationFrame(frame);
      return;
    }

    const barCount = Math.min(16, bufferLength);
    const padding = 6;
    const usableWidth = cssWidth - padding * 2;
    const gapRatio = 0.35;
    const barWidth = usableWidth / (barCount + (barCount - 1) * gapRatio);
    const gap = barWidth * gapRatio;

    for (let i = 0; i < barCount; i++) {
      const value = spectrumDataArray[i] || 0;
      const intensity = value / 255;
      const barHeight = intensity * cssHeight * 0.92;
      const x = padding + i * (barWidth + gap);
      const y = cssHeight - barHeight;

      // 低=蓝，中=绿，高=红
      let r, g, b;
      if (intensity < 0.5) {
        const t = intensity * 2;
        r = 30;
        g = Math.round(80 + 120 * t);
        b = Math.round(220 + 35 * (1 - t));
      } else {
        const t = (intensity - 0.5) * 2;
        r = Math.round(80 + 175 * t);
        g = Math.round(200 * (1 - t));
        b = 50;
      }

      spectrumCtx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      spectrumCtx.shadowBlur = 6;
      spectrumCtx.shadowColor = `rgba(${r}, ${g}, ${b}, 0.55)`;
      spectrumCtx.fillRect(x, y, barWidth, barHeight);
    }
    spectrumCtx.shadowBlur = 0;

    spectrumRafId = requestAnimationFrame(frame);
  }

  frame();
}

async function loadChannelBuffers(channel) {
  const key = channel.key;
  const urls = channel.samples;
  if (!urls || sampleBuffers[key]) return;

  const urlList = Array.isArray(urls) ? urls : [urls];
  sampleBuffers[key] = [];
  const jobs = urlList.map((url, i) =>
    (async () => {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const arr = await res.arrayBuffer();
        sampleBuffers[key][i] = await audioCtx.decodeAudioData(arr);
      } catch (err) {
        console.warn("加载采样失败:", key, url, err);
      }
    })()
  );

  await Promise.all(jobs);
}

async function loadSamples() {
  const jobs = [];
  for (let rowIdx = 0; rowIdx < instruments.length; rowIdx++) {
    jobs.push(loadChannelBuffers(getActiveChannel(rowIdx)));
  }
  await Promise.all(jobs);
}

function getAllChannelsForKit(kit) {
  const map = new Map();
  // Default channels from the kit's label order
  instruments.forEach((key, idx) => {
    const label = kit?.labels?.[idx] ?? key;
    const samples = kit?.samples?.[key];
    if (samples) {
      map.set(key, { key, label, labelZh: kit?.labelsZh?.[idx] || "", samples });
    }
  });
  // Extra alternate channels (e.g. 808 Conga)
  Object.values(kit?.channels || {}).forEach((list) => {
    list.forEach((ch) => {
      if (!map.has(ch.key)) {
        map.set(ch.key, { ...ch });
      }
    });
  });
  return Array.from(map.values());
}

function channelDisplayName(channel) {
  if (!channel) return "";
  if (currentLang === "zh" && channel.labelZh) return channel.labelZh;
  return t(channel.label);
}

function getActiveChannel(rowIdx) {
  const kit = kits[currentKit];
  const all = getAllChannelsForKit(kit);
  const defaultKey = instruments[rowIdx];
  const assignedKey = kitChannelAssignments[currentKit]?.[currentBank]?.[rowIdx];
  const key = assignedKey || defaultKey;
  return (
    all.find((ch) => ch.key === key) || {
      key: defaultKey,
      label: kit?.labels?.[rowIdx] ?? defaultKey,
      labelZh: kit?.labelsZh?.[rowIdx] || "",
      samples: kit?.samples?.[defaultKey],
    }
  );
}

function getMaxLayer(rowIdx) {
  const channel = getActiveChannel(rowIdx);
  const urls = channel?.samples;
  return Math.max(1, Array.isArray(urls) ? urls.length : 1);
}

function playInstrument(name, when, layer, channelKey, step) {
  const buffers = sampleBuffers[channelKey ?? name];
  if (!audioCtx || !buffers || buffers.length === 0) return;
  const maxLayer = Math.max(1, buffers.length);
  const idx = Math.max(0, Math.min((layer ?? maxLayer) - 1, maxLayer - 1));
  const buf = buffers[idx];
  if (!buf) return;
  const t = when ?? audioCtx.currentTime;
  const src = audioCtx.createBufferSource();
  src.buffer = buf;
  const gain = audioCtx.createGain();
  const instIdx = instruments.indexOf(name);
  const anySolo = soloTracks.some(Boolean);
  const isAudible = !mutedTracks[instIdx] && (!anySolo || soloTracks[instIdx]);
  const sampleGain = (currentKit === "Acoustic" && name === "Snare" && idx === 0) ? 0.7 : 1;
  const kit = kits[currentKit] ?? {};
  const kitMasterGain = kit.masterGain ?? 1;
  const kitChannelGain = kit.channelGains?.[name] ?? 1;
  const isAccent = accentSteps.includes(step);
  let finalGain = volume * (trackVolumes[instIdx] ?? 1) * kitMasterGain * kitChannelGain * sampleGain;
  if (isAccent) finalGain = 1;
  gain.gain.value = isAudible ? finalGain : 0;
  src.connect(gain);
  gain.connect(masterOut || audioCtx.destination);
  activeSources.add(src);
  src.onended = () => {
    activeSources.delete(src);
    try { src.disconnect(); } catch (e) {}
  };
  src.start(t);
}

function playStep(step, time) {
  if (!audioCtx) return;
  const when = time ?? audioCtx.currentTime + 0.05;
  // 合并时间线：step 为全局 0..63，映射到 bank 与列；普通模式直接用当前 bank
  const bank = mergedTimeline ? Math.floor(step / STEPS) : currentBank;
  const col = mergedTimeline ? step % STEPS : step;
  bankStates[bank].forEach((row, rowIdx) => {
    const layer = row[col];
    if (layer > 0) {
      const channel = getActiveChannel(rowIdx);
      playInstrument(instruments[rowIdx], when, layer, channel.key, step);
    }
  });
  // 打击模式 loop 层：已录制完成的层按各自长度循环回放
  dpLoopLayers.forEach((layer) => {
    const s = step % layer.length;
    for (let r = 0; r < instruments.length; r++) {
      const v = layer.grid[r][s];
      if (v > 0) {
        const channel = getActiveChannel(r);
        playInstrument(instruments[r], when, Math.min(v, getMaxLayer(r)), channel.key, step);
      }
    }
  });
}

function updatePadVisuals(pad, layer, maxLayer) {
  pad.classList.toggle("active", layer > 0);
  const ratio = maxLayer > 0 ? Math.min(1, layer / maxLayer) : 0;
  pad.style.setProperty("--layer-ratio", ratio);

  // Layer shape + color indicator
  pad.classList.remove("layer-1", "layer-2", "layer-3");
  const marker = pad.querySelector(".pad-layer-marker");
  if (marker) {
    marker.classList.remove("marker-dot", "marker-ring", "marker-star");
  }
  if (layer > 0) {
    const clamped = Math.min(3, layer);
    pad.classList.add(`layer-${clamped}`);
    if (marker) {
      const shapeClass = clamped === 1 ? "marker-dot" : clamped === 2 ? "marker-ring" : "marker-star";
      marker.classList.add(shapeClass);
    }
  }

  // Keep canvas glow cache in sync
  const row = parseInt(pad.dataset.row, 10);
  const col = parseInt(pad.dataset.col, 10);
  const gridCols = dpGridCols();
  if (!Number.isNaN(row) && !Number.isNaN(col) && glowPadRects[row * gridCols + col]) {
    glowPadRects[row * gridCols + col].layerRatio = ratio;
  }
}

// 当前音序网格每行列数（合并时间线为 64，普通为 16）
function dpGridCols() {
  return pads.length && pads[0] && pads[0].length ? pads[0].length : STEPS;
}

// 批量合并 pad 点击后的刷新操作，避免快速连点时重复计算
let padRefreshRaf = null;
let pendingPadRefresh = false;
function schedulePadRefresh() {
  pendingPadRefresh = true;
  if (padRefreshRaf) return;
  padRefreshRaf = requestAnimationFrame(() => {
    padRefreshRaf = null;
    if (!pendingPadRefresh) return;
    pendingPadRefresh = false;
    updateVisualization();
    refreshSelectedCenters();
    scheduleRevealUpdate();
  });
}

function initGlowCanvas() {
  if (!glowCanvas) return;
  glowCtx = glowCanvas.getContext("2d", { alpha: true });
  resizeGlowCanvas();
  cacheGlowPadRects();
}

function resizeGlowCanvas() {
  if (!glowCanvas || !dpSeqScroll) return;
  const cssWidth = dpSeqScroll.clientWidth;
  const cssHeight = dpSeqScroll.clientHeight;
  // 画布四周留出出血边距，让重音光晕能溢出音序网格边缘（例如底鼓行向下扩散），
  // 不会被画布边界硬性截断出分界线
  const bleed = 70;
  glowCanvas.dataset.bleed = String(bleed);
  // iPad: render at 1x to keep GPU cost low; desktop: up to DPR 1.5
  glowScale = pointerCoarse ? 1 : Math.min(1.5, window.devicePixelRatio || 1);
  glowCanvas.width = Math.max(1, Math.floor((cssWidth + bleed * 2) * glowScale));
  glowCanvas.height = Math.max(1, Math.floor((cssHeight + bleed * 2) * glowScale));
  glowCanvas.style.width = cssWidth + bleed * 2 + "px";
  glowCanvas.style.height = cssHeight + bleed * 2 + "px";
  glowCanvas.style.left = -bleed + "px";
  glowCanvas.style.top = -bleed + "px";
  if (glowCtx) {
    glowCtx.setTransform(glowScale, 0, 0, glowScale, 0, 0);
  }
}

function cacheGlowPadRects() {
  if (!dpSeqScroll) return;
  glowPadRects = [];
  const seqRect = dpSeqScroll.getBoundingClientRect();
  const gridCols = dpGridCols();
  pads.forEach((row, r) => {
    row.forEach((pad, c) => {
      if (!pad) return;
      const rect = pad.getBoundingClientRect();
      glowPadRects[r * gridCols + c] = {
        x: rect.left - seqRect.left,
        y: rect.top - seqRect.top,
        w: rect.width,
        h: rect.height,
        layerRatio: parseFloat(pad.style.getPropertyValue("--layer-ratio")) || 1,
      };
    });
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawAccentGlow(opacity) {
  if (!glowCtx || !glowCanvas) return;
  const cssWidth = dpSeqScroll ? dpSeqScroll.clientWidth : 0;
  const cssHeight = dpSeqScroll ? dpSeqScroll.clientHeight : 0;
  const bleed = parseInt(glowCanvas.dataset.bleed || "0", 10);
  glowCtx.clearRect(0, 0, cssWidth + bleed * 2, cssHeight + bleed * 2);
  if (lightingScheme !== 'aura' || !lightingEnabled || opacity <= 0.001) return;

  // Glow parameters tuned to match the original 0 0 26px 6px box-shadow
  const baseBlur = 26;
  const baseSpread = 6;
  const baseAlpha = 0.32;

  pads.forEach((row, r) => {
    row.forEach((pad, c) => {
      if (!pad || !pad.classList.contains("active")) return;
      const rect = glowPadRects[r * STEPS + c];
      if (!rect) return;
      const ratio = rect.layerRatio;
      const blur = baseBlur * ratio;
      const spread = baseSpread * ratio;
      const alpha = baseAlpha * ratio * opacity;
      // 出血边距偏移：rect 坐标相对音序器，画布原点在 -bleed
      const ox = rect.x + bleed;
      const oy = rect.y + bleed;

      glowCtx.save();
      // Outer soft halo
      glowCtx.shadowColor = `rgba(255, 255, 255, ${alpha})`;
      glowCtx.shadowBlur = blur;
      glowCtx.fillStyle = "rgba(255, 255, 255, 0)";
      drawRoundedRect(
        glowCtx,
        ox - spread,
        oy - spread,
        rect.w + spread * 2,
        rect.h + spread * 2,
        6 + spread
      );
      glowCtx.fill();

      // Brighter inner core
      glowCtx.shadowColor = `rgba(255, 255, 255, ${alpha * 0.6})`;
      glowCtx.shadowBlur = blur * 0.4;
      glowCtx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.25})`;
      drawRoundedRect(glowCtx, ox, oy, rect.w, rect.h, 6);
      glowCtx.fill();
      glowCtx.restore();
    });
  });
}

function animateAccentGlow(duration) {
  if (!glowCanvas || !glowCtx) return;
  accentGlowActive = true;
  const start = performance.now();
  if (glowRaf) cancelAnimationFrame(glowRaf);

  function frame(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Fast-in, slow-peak, fast-out envelope
    const opacity = Math.sin(progress * Math.PI);
    drawAccentGlow(opacity);
    if (progress < 1) {
      glowRaf = requestAnimationFrame(frame);
    } else {
      accentGlowActive = false;
      drawAccentGlow(0);
    }
  }
  glowRaf = requestAnimationFrame(frame);
}

function stopAccentGlow() {
  accentGlowActive = false;
  if (glowRaf) {
    cancelAnimationFrame(glowRaf);
    glowRaf = null;
  }
  drawAccentGlow(0);
}

// 当前音序滚动容器（合并时间线横向滚动），重建网格时更新
let dpSeqScroll = null;

function buildSequencer(colCount = STEPS) {
  // 结构：固定通道名列 + 可滚动网格列（合并时间线下横向滚动时，
  // 通道名固定不动，pad 在通道名右侧立即被滚动区裁剪，不与通道名重叠）
  const canvas = document.getElementById("glowCanvas");
  if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
  sequencer.innerHTML = "";
  pads = [];
  trackLabels = [];

  const labelsEl = document.createElement("div");
  labelsEl.className = "seq-labels";
  const scrollEl = document.createElement("div");
  scrollEl.className = "seq-scroll";
  const gridEl = document.createElement("div");
  gridEl.className = "seq-grid";
  if (mergedTimeline) {
    gridEl.style.gridTemplateColumns = `repeat(${colCount}, 46px)`;
  } else {
    gridEl.style.gridTemplateColumns = "";
  }
  scrollEl.appendChild(gridEl);
  if (canvas) scrollEl.appendChild(canvas);
  sequencer.append(labelsEl, scrollEl);
  dpSeqScroll = scrollEl;
  // 合并时间线：seq-scroll 横向滚动时同步底部圆点行（scroll 事件不冒泡，须挂在真实滚动元素上）
  scrollEl.addEventListener("scroll", () => {
    if (mergedTimeline && dpDotsScroll) dpDotsScroll.scrollLeft = scrollEl.scrollLeft;
  });

  instruments.forEach((name, rowIdx) => {
    const channel = getActiveChannel(rowIdx);
    const label = document.createElement("button");
    label.className = "track-label";
    label.type = "button";
    label.textContent = channelDisplayName(channel);
    label.dataset.row = rowIdx;
    label.setAttribute("aria-haspopup", "listbox");
    label.setAttribute("aria-expanded", "false");
    label.addEventListener("click", (e) => {
      e.stopPropagation();
      openChannelMorph(label, rowIdx);
    });
    labelsEl.appendChild(label);
    trackLabels[rowIdx] = label;

    const rowPads = [];
    for (let col = 0; col < colCount; col++) {
      const pad = document.createElement("button");
      pad.className = "pad";
      pad.dataset.row = rowIdx;
      pad.dataset.col = col;
      pad.type = "button";

      const marker = document.createElement("span");
      marker.className = "pad-layer-marker";
      marker.setAttribute("aria-hidden", "true");
      pad.appendChild(marker);

      const hoverGlow = document.createElement("span");
      hoverGlow.className = "pad-hover-glow";
      hoverGlow.setAttribute("aria-hidden", "true");
      pad.appendChild(hoverGlow);

      pad.addEventListener("click", () => {
        ensureAudio().then(() => {
          // 合并时间线：col 为全局 0..63，映射到具体 bank 与列
          const bank = mergedTimeline ? Math.floor(col / STEPS) : currentBank;
          const c = mergedTimeline ? col % STEPS : col;
          const currentMaxLayer = getMaxLayer(rowIdx);
          let layer = bankStates[bank][rowIdx][c];
          layer = layer >= currentMaxLayer ? 0 : layer + 1;
          bankStates[bank][rowIdx][c] = layer;
          updatePadVisuals(pad, layer, currentMaxLayer);
          if (layer > 0) {
            const channel = getActiveChannel(rowIdx);
            playInstrument(instruments[rowIdx], null, layer, channel.key);
          }
          schedulePadRefresh();
          autoSaveCustomRhythm();
          dpEnsureTimelineSize(); // 合并时间线：编辑到空白区后自动补列
        });
      });
      gridEl.appendChild(pad);
      rowPads.push(pad);
    }
    pads.push(rowPads);
  });
  initGlowCanvas();
}

function updateTrackLabels() {
  document.querySelectorAll(".track-label").forEach((el) => {
    const rowIdx = parseInt(el.dataset.row, 10);
    if (Number.isNaN(rowIdx)) return;
    const channel = getActiveChannel(rowIdx);
    el.textContent = channelDisplayName(channel);
  });
}

let activeChannelMorph = null;

function openChannelMorph(labelEl, rowIdx) {
  closeChannelMorph();
  const kit = kits[currentKit];
  const channels = getAllChannelsForKit(kit);
  if (channels.length < 2) return;

  const rect = labelEl.getBoundingClientRect();
  const vv = window.visualViewport;
  // iOS Safari 双指缩放后，getBoundingClientRect() 返回视觉视口坐标，
  // 而 position:fixed 元素是相对于布局视口定位的，需要补上视觉视口的偏移。
  const vvLeft = vv ? vv.offsetLeft : 0;
  const vvTop = vv ? vv.offsetTop : 0;
  const fixedLeft = rect.left + vvLeft;
  const fixedTop = rect.top + vvTop;
  const fixedBottom = rect.bottom + vvTop;

  const currentKey = getActiveChannel(rowIdx).key;
  const menuWidth = 140;
  const menuHeight = channels.length * 32 + 8;
  const targetWidth = Math.max(menuWidth, rect.width);
  const targetHeight = Math.max(menuHeight, rect.height);

  const viewportHeight = vv ? vv.height : window.innerHeight;
  const spaceBelow = viewportHeight - rect.bottom;
  const spaceAbove = rect.top;
  const expandUpward = menuHeight > spaceBelow && menuHeight <= spaceAbove;
  const targetTop = expandUpward ? fixedBottom - targetHeight : fixedTop;

  const morph = document.createElement("div");
  morph.className = "channel-morph";
  morph.style.left = `${fixedLeft}px`;
  morph.style.top = `${fixedTop}px`;
  morph.style.width = `${rect.width}px`;
  morph.style.height = `${rect.height}px`;
  morph.style.borderRadius = "4px";
  morph.dataset.row = rowIdx;
  morph.dataset.originWidth = `${rect.width}px`;
  morph.dataset.originHeight = `${rect.height}px`;
  morph.dataset.originTop = `${fixedTop}px`;
  morph.dataset.targetWidth = `${targetWidth}px`;
  morph.dataset.targetHeight = `${targetHeight}px`;
  morph.dataset.targetTop = `${targetTop}px`;
  morph.dataset.expandUpward = String(expandUpward);

  const labelClone = document.createElement("div");
  labelClone.className = "morph-label";
  labelClone.textContent = channelDisplayName(getActiveChannel(rowIdx));
  morph.appendChild(labelClone);

  const menu = document.createElement("div");
  menu.className = "morph-menu";
  menu.setAttribute("role", "listbox");
  channels.forEach((channel) => {
    const option = document.createElement("div");
    option.className = "morph-option";
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", String(channel.key === currentKey));
    option.textContent = channelDisplayName(channel);
    option.dataset.key = channel.key;
    option.addEventListener("click", (e) => {
      e.stopPropagation();
      const newLabel = channelDisplayName(channel);
      labelEl.textContent = newLabel;
      const morphLabel = morph.querySelector(".morph-label");
      if (morphLabel) morphLabel.textContent = newLabel;
      selectChannel(rowIdx, channel.key);
      closeChannelMorph();
    });
    menu.appendChild(option);
  });
  morph.appendChild(menu);

  document.body.appendChild(morph);
  activeChannelMorph = morph;
  labelEl.setAttribute("aria-expanded", "true");

  requestAnimationFrame(() => {
    // 强制重排，确保 Firefox 等浏览器能正确触发初始状态到目标状态的过渡动画。
    // 使用双重 rAF + 读写 offsetWidth/offsetHeight，避免 Firefox 批量处理样式更新。
    void morph.offsetWidth;
    void morph.offsetHeight;
    requestAnimationFrame(() => {
      morph.setAttribute("data-open", "true");
      morph.style.width = morph.dataset.targetWidth;
      morph.style.height = morph.dataset.targetHeight;
      morph.style.top = morph.dataset.targetTop;
      morph.style.borderRadius = "8px";
      document.addEventListener("click", outsideMorphClick, { once: true });
      document.addEventListener("keydown", morphKeydown);
    });
  });

  const onOpenEnd = (e) => {
    if (e.propertyName === "width" && e.target === morph) {
      morph.removeEventListener("transitionend", onOpenEnd);
      if (lightingScheme === "aura") {
        refreshRevealEls();
        scheduleRevealUpdate();
      }
    }
  };
  morph.addEventListener("transitionend", onOpenEnd);
}

function closeChannelMorph() {
  if (!activeChannelMorph) return;
  const morph = activeChannelMorph;
  const rowIdx = morph.dataset.row;
  const labelEl = document.querySelector(`.track-label[data-row="${rowIdx}"]`);
  if (labelEl) labelEl.setAttribute("aria-expanded", "false");

  morph.removeAttribute("data-open");
  morph.style.width = morph.dataset.originWidth;
  morph.style.height = morph.dataset.originHeight;
  morph.style.top = morph.dataset.originTop;
  morph.style.borderRadius = "4px";

  setTimeout(() => {
    morph.remove();
    if (activeChannelMorph === morph) activeChannelMorph = null;
    if (lightingScheme === "aura") {
      refreshRevealEls();
      scheduleRevealUpdate();
    }
  }, 350);

  document.removeEventListener("keydown", morphKeydown);
}

function outsideMorphClick(e) {
  if (!activeChannelMorph) return;
  if (!activeChannelMorph.contains(e.target)) {
    closeChannelMorph();
  }
}

function morphKeydown(e) {
  if (e.key === "Escape") {
    e.preventDefault();
    closeChannelMorph();
  }
}

async function selectChannel(rowIdx, channelKey) {
  if (!kitChannelAssignments[currentKit]) kitChannelAssignments[currentKit] = {};
  if (!kitChannelAssignments[currentKit][currentBank]) kitChannelAssignments[currentKit][currentBank] = {};
  kitChannelAssignments[currentKit][currentBank][rowIdx] = channelKey;

  const channel = getActiveChannel(rowIdx);

  // Update label immediately on selection, without waiting for audio load
  // or the morph menu to close.
  const label = trackLabels[rowIdx];
  if (label) label.textContent = channelDisplayName(channel);

  await ensureAudio();
  await loadChannelBuffers(channel);

  const newMaxLayer = Math.max(1, Array.isArray(channel.samples) ? channel.samples.length : 1);

  // 截断当前所有 bank 中该行的层数，避免超出新通道最大层
  for (let bank = 0; bank < BANKS; bank++) {
    bankStates[bank][rowIdx] = bankStates[bank][rowIdx].map((layer) =>
      layer > 0 ? Math.min(layer, newMaxLayer) : 0
    );
  }

  syncDomToBank();
  buildTrackVolumes();
  updateVisualization();
  refreshSelectedCenters();
  scheduleRevealUpdate();
}

function buildTrackVolumes() {
  const container = document.getElementById("trackVolumes");
  if (!container) return;
  container.innerHTML = "";
  instruments.forEach((name, i) => {
    const channel = getActiveChannel(i);
    const label = channelDisplayName(channel);
    const mixer = document.createElement("div");
    mixer.className = "track-mixer";
    mixer.style.setProperty("--i", i);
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
    track.appendChild(bar);
    track.appendChild(thumb);

    updateVolTrack(track, trackVolumes[i]);

    track.addEventListener("mousedown", startVolDrag);
    track.addEventListener("touchstart", startVolDrag, { passive: false });

    const actions = document.createElement("div");
    actions.className = "track-actions";

    const muteBtn = document.createElement("button");
    muteBtn.className = "track-btn mute-btn";
    muteBtn.type = "button";
    muteBtn.textContent = "M";
    muteBtn.dataset.index = i;
    muteBtn.setAttribute("aria-label", `${t("mute")} ${label}`);
    muteBtn.addEventListener("click", () => toggleTrackMute(i));

    const soloBtn = document.createElement("button");
    soloBtn.className = "track-btn solo-btn";
    soloBtn.type = "button";
    soloBtn.textContent = "S";
    soloBtn.dataset.index = i;
    soloBtn.setAttribute("aria-label", `${t("solo")} ${label}`);
    soloBtn.addEventListener("click", () => toggleTrackSolo(i));

    actions.appendChild(muteBtn);
    actions.appendChild(soloBtn);

    mixer.appendChild(track);
    mixer.appendChild(actions);
    container.appendChild(mixer);

    updateTrackMixerUI(i);
  });

  appendTimeSignature(container);
}

function appendTimeSignature(container) {
  if (!container) return;
  if (container.querySelector(".time-sig")) return;

  // 拍号控制暂时隐藏，保留 DOM 以便后续恢复
  const timeSig = document.createElement("div");
  timeSig.className = "time-sig";
  timeSig.id = "timeSig";
  timeSig.style.display = "none";
  timeSig.title = t("timeSigTitle");
  timeSig.innerHTML = `
    <input type="number" class="time-sig-top" min="1" max="16" value="${timeSignature.top}" aria-label="${t("timeSigTop")}">
    <span class="time-sig-slash">/</span>
    <input type="number" class="time-sig-bottom" min="1" max="16" value="${timeSignature.bottom}" aria-label="${t("timeSigBottom")}">
  `;
  container.appendChild(timeSig);
}

function toggleTrackMute(i) {
  mutedTracks[i] = !mutedTracks[i];
  updateTrackMixerUI(i);
  refreshSelectedCenters();
}

function toggleTrackSolo(i) {
  soloTracks[i] = !soloTracks[i];
  instruments.forEach((_, idx) => updateTrackMixerUI(idx));
  refreshSelectedCenters();
}

function updateTrackMixerUI(i) {
  const mixer = document.querySelector(`.track-mixer[data-index="${i}"]`);
  if (!mixer) return;
  const anySolo = soloTracks.some(Boolean);
  const muteBtn = mixer.querySelector(".mute-btn");
  const soloBtn = mixer.querySelector(".solo-btn");
  const volTrack = mixer.querySelector(".vol-track");

  const isMutedBySolo = anySolo && !soloTracks[i];
  muteBtn.classList.toggle("active", mutedTracks[i] || isMutedBySolo);
  soloBtn.classList.toggle("active", soloTracks[i]);

  const dimmed = mutedTracks[i] || isMutedBySolo;
  volTrack.classList.toggle("dimmed", dimmed);
  muteBtn.disabled = isMutedBySolo;
}

function updateVolTrack(track, val) {
  const clamped = Math.max(0, Math.min(1, val));
  track.querySelector(".vol-fill").style.width = `${clamped * 100}%`;
  track.querySelector(".vol-thumb").style.setProperty("--level", `${clamped * 100}%`);
}

function setTrackVolume(i, val) {
  trackVolumes[i] = Math.max(0, Math.min(1, val));
  const track = document.querySelector(`.vol-track[data-index="${i}"]`);
  if (track) updateVolTrack(track, trackVolumes[i]);
}

let draggedVol = null;

function volRatioFromEvent(track, e) {
  const rect = track.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  return (clientX - rect.left) / rect.width;
}

function startVolDrag(e) {
  const track = e.currentTarget;
  draggedVol = track;
  track.classList.add("dragging");
  const ratio = volRatioFromEvent(track, e);
  setTrackVolume(parseInt(track.dataset.index, 10), ratio);
  lastMouseX = e.touches ? e.touches[0].clientX : e.clientX;
  lastMouseY = e.touches ? e.touches[0].clientY : e.clientY;
  scheduleRevealUpdate();
}

window.addEventListener("mousemove", (e) => {
  if (!draggedVol) return;
  const ratio = volRatioFromEvent(draggedVol, e);
  setTrackVolume(parseInt(draggedVol.dataset.index, 10), ratio);
});

window.addEventListener("mouseup", () => {
  if (draggedVol) draggedVol.classList.remove("dragging");
  draggedVol = null;
  if (lightingTier === "reduced") refreshSelectedCenters();
});

window.addEventListener(
  "touchmove",
  (e) => {
    if (!draggedVol) return;
    const ratio = volRatioFromEvent(draggedVol, e);
    setTrackVolume(parseInt(draggedVol.dataset.index, 10), ratio);
  },
  { passive: false }
);

window.addEventListener("touchend", () => {
  if (draggedVol) draggedVol.classList.remove("dragging");
  draggedVol = null;
  if (lightingTier === "reduced") refreshSelectedCenters();
});

function updatePlayhead(step) {
  // 顶部扬声器已移到面板顶部，显示区为全宽频谱；播放头对齐下方音序列（80px 标签列 + 16 列）
  playheadBar.style.width = "calc((100% - 176px) / 16)";
  playheadBar.style.left = `calc(86px + ${step} * ((100% - 176px) / 16 + 6px))`;
  if (dpPadModeActive) {
    updateDpStepDots(step);
    dpUpdateSoundingPads(step);
  }
}

let prevStep = -1;

	function highlightStep(step) {
	  // 进度改用底部小圆点表示，不再给整列 pad 加描边；
	  // 合并时间线下保持横向自动跟随
	  prevStep = step;
	  if (mergedTimeline) dpScrollStepIntoView(step);
	}

function getBeatConfig() {
  const { top, bottom } = timeSignature;
  const beatPositions = [0, 4, 8, 12];
  const isCompound = bottom === 8;
  const beats = beatPositions.map((step, idx) => {
    const barBeatIndex = idx % top;
    return {
      step,
      idx,
      label: (barBeatIndex + 1).toString(),
      isStrong: isCompound ? barBeatIndex === 0 : true,
    };
  });
  const beatSet = new Set(beatPositions);
  const dots = [];
  for (let s = 0; s < STEPS; s++) {
    if (!beatSet.has(s)) dots.push(s);
  }
  return { beats, dots };
}

function buildBeatMarkers() {
  beatMarkers.innerHTML = "";
  beatMarkerEls = [];

  // 合并时间线：底部圆点行与上方音序列对齐（前置 80px 槽位 + 可横向滚动的圆点区 + 末尾 80px 槽位）。
  // 圆点数量 = pad 列数，随 pad 一起横向滚动；绿点 = 循环起点，黄点 = 循环终点，
  // 点击圆点即可设置起点/终点；末尾 +/- 按钮增减末尾空白列。
  if (mergedTimeline) {
    beatMarkers.classList.add("merged-row");
    beatMarkers.style.gridTemplateColumns = "";

    // 前置 80px 槽位：插入/删除第一列（与 seq-labels 80px 对齐，固定不滚动）
    const frontSlot = document.createElement("div");
    frontSlot.className = "merged-slot merged-slot-front";
    const insertBtn = document.createElement("button");
    insertBtn.type = "button";
    insertBtn.className = "col-btn";
    insertBtn.textContent = "＋";
    insertBtn.title = t("insertColumnFront");
    insertBtn.setAttribute("aria-label", t("insertColumnFront"));
    insertBtn.addEventListener("click", () => dpInsertColumnFront());
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "col-btn";
    deleteBtn.textContent = "－";
    deleteBtn.title = t("deleteColumnFront");
    deleteBtn.setAttribute("aria-label", t("deleteColumnFront"));
    deleteBtn.addEventListener("click", () => dpDeleteColumnFront());
    frontSlot.append(insertBtn, deleteBtn);

    // 可滚动圆点区：与上方 seq-scroll 同步横向滚动
    const dotsScroll = document.createElement("div");
    dotsScroll.className = "merged-dots-scroll";
    const dotsGrid = document.createElement("div");
    dotsGrid.className = "merged-dots-grid";
    dotsGrid.style.gridTemplateColumns = `repeat(${dpCurrentTimelineLen}, 46px)`;
    // 显式固定内容宽度 = 列数 × 46px + (列数-1) × gap 6px，确保 dotsScroll 可横向滚动（与 seq-grid 内容宽度完全一致）
    dotsGrid.style.width = `${dpCurrentTimelineLen * 46 + (dpCurrentTimelineLen - 1) * 6}px`;
    for (let step = 0; step < dpCurrentTimelineLen; step++) {
      const span = document.createElement("span");
      let cls = "beat-marker beat-dot";
      if (step === dpStartMarker) cls += " start-marker";
      if (step === dpLoopMarker) cls += " loop-marker";
      span.className = cls;
      span.dataset.step = step;
      span.title = t("loopStartHint");
      span.setAttribute("aria-label", t("loopStartHint"));
      span.addEventListener("click", () => dpSetLoopPoint(step));
      dotsGrid.appendChild(span);
      beatMarkerEls.push(span);
    }
    dotsScroll.appendChild(dotsGrid);

    // 末尾 80px 槽位：增/减末尾空白列
    const endSlot = document.createElement("div");
    endSlot.className = "merged-slot merged-slot-end";
    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "col-btn";
    addBtn.textContent = "＋";
    addBtn.title = t("addColumnEnd");
    addBtn.setAttribute("aria-label", t("addColumnEnd"));
    addBtn.addEventListener("click", () => dpAddColumnEnd());
    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "col-btn";
    removeBtn.textContent = "－";
    removeBtn.title = t("deleteColumnEnd");
    removeBtn.setAttribute("aria-label", t("deleteColumnEnd"));
    removeBtn.addEventListener("click", () => dpDeleteColumnEnd());
    endSlot.append(addBtn, removeBtn);

    beatMarkers.append(frontSlot, dotsScroll, endSlot);
    dpDotsScroll = dotsScroll;
    beatNumbers = [];
    beatDots = beatMarkers.querySelectorAll(".beat-dot");
    // dotsScroll 宽度需与 seq-scroll 宽度一致，二者可滚动范围才能相同、圆点才能与 pad 列对齐滚动。
    // seq-scroll 是 flex:1（兄弟只有 seq-labels 80px），dotsScroll 是 flex:1 但多了一个 endSlot 80px 兄弟，
    // 因此 dotsScroll 比 seq-scroll 宽约 86px，需要用 JS 强制对齐。
    dpSyncDotsScrollWidth();
    return;
  }
  beatMarkers.classList.remove("merged-row");
  beatMarkers.style.gridTemplateColumns = "";

  const accentTitle = document.createElement("div");
  accentTitle.className = "accent-title";
  accentTitle.textContent = t("accent");
  accentTitle.dataset.i18n = "accent";
  beatMarkers.appendChild(accentTitle);

  for (let step = 0; step < STEPS; step++) {
    const span = document.createElement("span");
    const accentIdx = accentSteps.indexOf(step);
    if (accentIdx >= 0) {
      span.className = "beat-marker beat-number accent-number";
      span.textContent = (accentIdx + 1).toString();
    } else {
      span.className = "beat-marker beat-dot";
    }
    span.dataset.step = step;
    span.style.gridColumn = step + 2;
    beatMarkers.appendChild(span);
    beatMarkerEls.push(span);
  }

  beatNumbers = beatMarkers.querySelectorAll(".beat-number");
  beatDots = beatMarkers.querySelectorAll(".beat-dot");
}

function getTimeSigInputs() {
  const container = document.getElementById("trackVolumes");
  if (!container) return { top: null, bottom: null };
  return {
    top: container.querySelector(".time-sig-top"),
    bottom: container.querySelector(".time-sig-bottom"),
  };
}

function setTimeSignature(top, bottom) {
  const newTop = Math.max(1, Math.min(16, parseInt(top, 10) || 4));
  const newBottom = Math.max(1, Math.min(16, parseInt(bottom, 10) || 4));
  if (newTop === timeSignature.top && newBottom === timeSignature.bottom) return;
  timeSignature = { top: newTop, bottom: newBottom };
  const inputs = getTimeSigInputs();
  if (inputs.top) inputs.top.value = newTop;
  if (inputs.bottom) inputs.bottom.value = newBottom;
  buildBeatMarkers();
}

function setupTimeSignature() {
  const container = document.getElementById("trackVolumes");
  if (!container) return;
  container.addEventListener("change", (e) => {
    if (
      e.target.classList.contains("time-sig-top") ||
      e.target.classList.contains("time-sig-bottom")
    ) {
      const inputs = getTimeSigInputs();
      setTimeSignature(inputs.top?.value, inputs.bottom?.value);
    }
  });
  container.addEventListener("keydown", (e) => {
    if (
      (e.target.classList.contains("time-sig-top") ||
        e.target.classList.contains("time-sig-bottom")) &&
      e.key === "Enter"
    ) {
      e.target.blur();
    }
  });
}

function updateBeatMarkers(step) {
  // 合并时间线：当前步圆点亮起（白色），起点保持绿色、终点保持黄色
  if (mergedTimeline) {
    beatMarkerEls.forEach((marker) => {
      const s = parseInt(marker.dataset.step, 10);
      marker.classList.toggle("active", s === step);
      marker.classList.toggle("start-marker", s === dpStartMarker);
      marker.classList.toggle("loop-marker", s === dpLoopMarker);
    });
    return;
  }
  // 底部标记同时作为 Accent 编辑器。
  // 重音数字动画从前一列开始，持续到后两列结束（共约 4 个 step 时长）。
  beatMarkerEls.forEach((marker) => {
    const markerStep = parseInt(marker.dataset.step, 10);
    const offset = (step - markerStep + STEPS) % STEPS;

    if (marker.classList.contains("beat-number")) {
      const isPreActive = offset === STEPS - 1;
      const isPostActive = offset >= 0 && offset <= 1;
      const shouldActive = isPreActive || isPostActive;

      if (shouldActive) {
        marker.classList.add("active");
        marker.classList.remove("beat-leave", "beat-leave-no-glow");
      } else if (marker.classList.contains("active")) {
        marker.classList.remove("active");
        marker.classList.remove("beat-leave", "beat-leave-no-glow");
        const leaveClass = lightingEnabled ? "beat-leave" : "beat-leave-no-glow";
        marker.classList.add(leaveClass);
        const onEnd = (e) => {
          if (e.animationName === leaveClass) {
            marker.classList.remove(leaveClass);
            marker.removeEventListener("animationend", onEnd);
          }
        };
        marker.addEventListener("animationend", onEnd);
      }
    } else {
      marker.classList.toggle("active", markerStep === step);
    }
  });
}

function pulseMotion() {
  if (lightingScheme !== 'aura' || !lightingEnabled) return;
  // Mobile devices skip the motion-layer pulse to avoid frame drops.
  if (pointerCoarse || lightingTier === "minimal") return;
  motionLayer.classList.add("on");
  setTimeout(() => motionLayer.classList.remove("on"), 90);
}

function triggerAccentPadHit(step) {
  if (mergedTimeline) return; // 合并时间线下不启用重音爆发动画
  if (lightingScheme !== 'aura' || !lightingEnabled) return;
  if (!accentSteps.includes(step)) return;
  const duration = (0.5 * 60000) / bpm;

  // Fast path: only need to know whether any non-empty pad exists in the grid.
  let hasAny = false;
  for (let r = 0; r < pads.length; r++) {
    const rowState = bankStates[currentBank][r];
    for (let c = 0; c < rowState.length; c++) {
      if (pads[r][c] && rowState[c] > 0) {
        hasAny = true;
        break;
      }
    }
    if (hasAny) break;
  }
  if (!hasAny) return;

  // Mobile keeps only static highlights; skip the dynamic accent flash to avoid frame drops.
  if (!pointerCoarse) {
    animateAccentGlow(duration);
    refreshSelectedCenters();
    scheduleRevealUpdate();
  }
}

function advanceStep() {
  const secondsPerBeat = 60.0 / bpm;
  nextNoteTime += 0.25 * secondsPerBeat; // 16th note = 1/4 beat
  // 合并时间线：在绿点（起点）与黄点（终点）之间循环——
  // 到达终点后回绕到起点；越界（起点之前/终点之后）则跳回起点。
  // 普通模式 16 步后切 bank。
  if (mergedTimeline) {
    if (currentStep === dpLoopMarker || currentStep < dpStartMarker || currentStep > dpLoopMarker) {
      currentStep = dpStartMarker;
    } else {
      currentStep += 1;
    }
  } else {
    currentStep = (currentStep + 1) % STEPS;
    if (currentStep === 0) advanceBank();
  }
}

function scheduleAudioStep(step, time) {
  notesInQueue.push({ step, time });
  dpStepEpoch = time; // 打击模式：记录当前（最后调度）step 的精确触发时间，用于实时量化
  playStep(step, time);
}

function scheduler() {
  if (!isPlaying || !audioCtx) return;
  while (nextNoteTime < audioCtx.currentTime + SCHEDULE_AHEAD_TIME) {
    // 如果主线程被长时间抢占导致 nextNoteTime 已过期，跳过过期时间继续调度，
    // 避免一次性触发多个延迟 note 或完全丢失后续 step。
    if (nextNoteTime < audioCtx.currentTime) {
      nextNoteTime = audioCtx.currentTime + 0.05;
    }
    advanceStep();
    scheduleAudioStep(currentStep, nextNoteTime);
  }
  schedulerTimer = setTimeout(scheduler, SCHEDULER_INTERVAL);
}

function drawLoop() {
  if (!isPlaying || !audioCtx) return;
  const now = audioCtx.currentTime;
  while (notesInQueue.length > 0 && notesInQueue[0].time <= now) {
    lastDrawnStep = notesInQueue.shift().step;
  }
  if (lastDrawnStep !== prevStep) {
    highlightStep(lastDrawnStep);
    updatePlayhead(lastDrawnStep);
    updateVisualization();
    updateBeatMarkers(lastDrawnStep);
    triggerAccentPadHit((lastDrawnStep + 1) % STEPS);
    pulseMotion();
    prevStep = lastDrawnStep;
  }
  drawRaf = requestAnimationFrame(drawLoop);
}

async function start() {
  if (isPlaying || isLoadingAudio) return;
  await ensureAudio();
  if (isPlaying || isLoadingAudio) return;
  isPlaying = true;
  playBtn.classList.add("playing");
  appEl.classList.add("is-playing");
  playheadBar.classList.add("on");
  dpPerfStart = null; // 播放开始后打击量化改由音序网格时间轴驱动
  refreshSelectedCenters();
  scheduleRevealUpdate();
  // 让第一拍在极短的缓冲后响起，并把 currentStep 重置到第一拍之前
  // 合并时间线：置于终点，使首次 advanceStep 回绕到起点（绿点）
  nextNoteTime = audioCtx.currentTime - (60.0 / bpm / 4) + 0.05;
  currentStep = mergedTimeline ? dpLoopMarker : (STEPS - 1);
  lastDrawnStep = -1;
  notesInQueue.length = 0;
  scheduler();
  drawLoop();
}

function stop() {
  isPlaying = false;
  prevStep = -1;
  lastDrawnStep = -1;
  playBtn.classList.remove("playing");
  appEl.classList.remove("is-playing");
  playheadBar.classList.remove("on");
  pads.forEach((row) => {
    row.forEach((pad) => pad && pad.classList.remove("current"));
  });
  // 暂停时保留底部重音点/数字的当前样式，不触发离开动画
  sequencer.classList.remove("accent-hit-active");
  stopAccentGlow();
  if (accentHitTimer) {
    clearTimeout(accentHitTimer);
    accentHitTimer = null;
  }
  document.querySelectorAll(".pad.accent-hit").forEach((pad) => pad.classList.remove("accent-hit"));
  updateDpStepDots(-1); // 停止时清空打击模式的步进指示
  // 打击模式：停止时结束进行中的 loop 录制（保留已录内容），清除播放闪烁
  if (dpLoopRecording) dpStopLoopRecord();
  dpPerfStart = null;
  dpPadEls.forEach((el) => el.classList.remove("sounding"));
  // 取消可能挂起的 pad 刷新，避免停止后与旧的播放状态竞争
  if (padRefreshRaf) {
    cancelAnimationFrame(padRefreshRaf);
    padRefreshRaf = null;
    pendingPadRefresh = false;
  }
  // 立即停止所有已调度但尚未播放完毕的音频源，避免 lookahead 导致暂停延迟
  activeSources.forEach((src) => {
    try { src.stop(); } catch (e) {}
    try { src.disconnect(); } catch (e) {}
  });
  activeSources.clear();
  // 暂停时不重新扫描全部 active 元素，只剔除已失效的光源，防止新光源在暂停瞬间造成闪光
  pruneSelectedCenters();
  scheduleRevealUpdate();
  if (schedulerTimer) clearTimeout(schedulerTimer);
  schedulerTimer = null;
  if (drawRaf) cancelAnimationFrame(drawRaf);
  drawRaf = null;
  if (timer) clearTimeout(timer);
  timer = null;
  notesInQueue.length = 0;
  perfFrameSamples = [];
  perfLastFrameTime = 0;
}

playBtn.addEventListener("click", () => {
  if (isLoadingAudio) return;
  if (isPlaying) stop();
  else start();
});

if (restartBtn) {
  restartBtn.addEventListener("click", async () => {
    await ensureAudio();
    if (schedulerTimer) clearTimeout(schedulerTimer);
    if (drawRaf) cancelAnimationFrame(drawRaf);
    notesInQueue.length = 0;
    // 合并时间线：置于终点，使首次 advanceStep 回绕到起点
    currentStep = mergedTimeline ? dpLoopMarker : (STEPS - 1);
    lastDrawnStep = -1;
    nextNoteTime = audioCtx ? audioCtx.currentTime - (60.0 / bpm / 4) + 0.05 : 0.05;
    if (!isPlaying) {
      start();
    } else {
      triggerAccentPadHit((currentStep + 1) % STEPS);
      scheduler();
      drawLoop();
    }
  });
}

function jumpToStep(step) {
  const target = ((step % STEPS) + STEPS) % STEPS;
  currentStep = target;
  lastDrawnStep = target;
  highlightStep(target);
  updatePlayhead(target);
  updateBeatMarkers(target);
  updateVisualization();
  if (isPlaying) {
    if (schedulerTimer) clearTimeout(schedulerTimer);
    if (drawRaf) cancelAnimationFrame(drawRaf);
    notesInQueue.length = 0;
    nextNoteTime = audioCtx ? audioCtx.currentTime - (60.0 / bpm / 4) + 0.05 : 0.05;
    scheduler();
    drawLoop();
  }
}

beatMarkers.addEventListener("click", (e) => {
  if (mergedTimeline) return; // 合并时间线的圆点为纯进度指示，不编辑重音
  const marker = e.target.closest(".beat-marker");
  if (!marker) return;
  const step = parseInt(marker.dataset.step, 10);
  if (Number.isNaN(step)) return;
  const idx = accentSteps.indexOf(step);
  if (idx >= 0) {
    accentSteps.splice(idx, 1);
  } else {
    // 按位置插入，保证左侧编号始终小于右侧
    const insertIdx = accentSteps.findIndex((s) => s > step);
    if (insertIdx === -1) accentSteps.push(step);
    else accentSteps.splice(insertIdx, 0, step);
  }
  buildBeatMarkers();
  autoSaveCustomRhythm();
});

function clearAll() {
  bankStates = Array.from({ length: BANKS }, () =>
    instruments.map(() => Array(STEPS).fill(0))
  );
  accentSteps = [];
  buildBeatMarkers();
  syncDomToBank();
  updateVisualization();
  refreshSelectedCenters();
  scheduleRevealUpdate();
}

function openClearConfirm() {
  if (!clearConfirmModal) return;
  const title = clearConfirmModal.querySelector("#clearConfirmTitle");
  const text = clearConfirmModal.querySelector("p");
  if (title) title.textContent = t("clearConfirmTitle");
  if (text) text.textContent = t("clearConfirmText");
  const cancelBtn = document.getElementById("cancelClearBtn");
  const confirmBtn = document.getElementById("confirmClearBtn");
  if (cancelBtn) cancelBtn.textContent = t("cancel");
  if (confirmBtn) confirmBtn.textContent = t("confirmClear");
  clearConfirmModal.hidden = false;
}

function closeClearConfirm() {
  if (clearConfirmModal) clearConfirmModal.hidden = true;
}

let dialogResolve = null;
let dialogCurrentType = "alert";

function closeDialogModal() {
  if (!dialogModal) return;
  dialogModal.hidden = true;
  if (dialogInput) dialogInput.value = "";
  document.removeEventListener("keydown", handleDialogKeydown);
}

function getDialogCancelValue() {
  return dialogCurrentType === "confirm" ? false : null;
}

function handleDialogKeydown(e) {
  if (e.key === "Escape") {
    e.preventDefault();
    if (dialogResolve) {
      dialogResolve(getDialogCancelValue());
    }
    closeDialogModal();
  } else if (e.key === "Enter") {
    e.preventDefault();
    if (dialogConfirmBtn) dialogConfirmBtn.click();
  }
}

/**
 * 通用自定义弹窗，替代浏览器 prompt/confirm/alert
 * @param {Object} options
 * @param {string} options.title - 弹窗标题
 * @param {string} [options.message] - 说明文字
 * @param {"prompt"|"confirm"|"alert"} [options.type="alert"] - 弹窗类型
 * @param {string} [options.defaultValue=""] - prompt 类型默认值
 * @param {string} [options.confirmText] - 确认按钮文字
 * @param {string} [options.cancelText] - 取消按钮文字
 * @returns {Promise<string|boolean|null>} prompt 返回输入值；confirm 返回 boolean；alert 返回 true
 */
function openDialogModal({ title, message = "", type = "alert", defaultValue = "", confirmText, cancelText, confirmClass = "" }) {
  return new Promise((resolve, reject) => {
    if (!dialogModal || !dialogTitle || !dialogConfirmBtn) {
      resolve(null);
      return;
    }
    dialogResolve = resolve;
    dialogCurrentType = type;

    dialogTitle.textContent = title;
    if (dialogMessage) {
      dialogMessage.textContent = message;
      dialogMessage.hidden = !message;
    }

    const isPrompt = type === "prompt";
    if (dialogInputWrap) dialogInputWrap.classList.toggle("visible", isPrompt);
    if (dialogInput) {
      dialogInput.value = defaultValue;
      if (isPrompt) {
        setTimeout(() => {
          dialogInput.focus();
          dialogInput.select();
        }, 50);
      }
    }

    if (dialogCancelBtn) {
      dialogCancelBtn.textContent = cancelText || t("cancel");
      dialogCancelBtn.hidden = type === "alert";
    }
    dialogConfirmBtn.textContent = confirmText || t("confirmClear");
    dialogConfirmBtn.className = "dialog-modal-btn confirm" + (confirmClass ? " " + confirmClass : "");

    const cleanup = () => {
      dialogConfirmBtn.removeEventListener("click", onConfirm);
      if (dialogCancelBtn) dialogCancelBtn.removeEventListener("click", onCancel);
      closeDialogModal();
    };

    function onConfirm() {
      const value = type === "prompt" && dialogInput ? dialogInput.value.trim() : "";
      cleanup();
      if (type === "prompt") {
        resolve(value);
      } else {
        resolve(true);
      }
    }

    function onCancel() {
      cleanup();
      resolve(type === "prompt" ? null : false);
    }

    dialogConfirmBtn.addEventListener("click", onConfirm);
    if (dialogCancelBtn) dialogCancelBtn.addEventListener("click", onCancel);

    dialogModal.hidden = false;
    document.addEventListener("keydown", handleDialogKeydown);
  });
}

if (dialogModal) {
  dialogModal.addEventListener("click", (e) => {
    if (e.target === dialogModal || e.target.classList.contains("dialog-modal-backdrop")) {
      if (dialogResolve) {
        dialogResolve(getDialogCancelValue());
      }
      closeDialogModal();
    }
  });
}

if (clearBtn) {
  clearBtn.addEventListener("click", openClearConfirm);
}

if (confirmClearBtn) {
  confirmClearBtn.addEventListener("click", () => {
    clearAll();
    closeClearConfirm();
  });
}

if (cancelClearBtn) {
  cancelClearBtn.addEventListener("click", closeClearConfirm);
}

if (clearConfirmModal) {
  clearConfirmModal.addEventListener("click", (e) => {
    if (e.target === clearConfirmModal || e.target.classList.contains("confirm-modal-backdrop")) {
      closeClearConfirm();
    }
  });
}

function formatRecordTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  const mm = String(m).padStart(2, "0");
  const ss = String(s).padStart(2, "0");
  return `${mm}：${ss}`;
}

function renderRecordTimer(totalSeconds, animate = true) {
  if (!recordTimerDigits) return;
  const text = formatRecordTime(totalSeconds);
  const chars = text.split("");
  const html = chars
    .map((ch, i) => {
      const stagger = ch === "：" ? ' data-stagger="1"' : "";
      return `<span class="t-digit"${stagger}>${ch}</span>`;
    })
    .join("");
  recordTimerDigits.innerHTML = html;
  if (!animate) {
    recordTimerDigits.classList.add("is-animating");
    return;
  }
  recordTimerDigits.classList.remove("is-animating");
  requestAnimationFrame(() => {
    void recordTimerDigits.offsetWidth;
    recordTimerDigits.classList.add("is-animating");
  });
}

function updateRecordTimer() {
  if (!isRecording) return;
  const elapsed = Math.floor((performance.now() - recordStartTime) / 1000);
  if (elapsed !== lastRecordSeconds) {
    lastRecordSeconds = elapsed;
    renderRecordTimer(elapsed);
  }
  recordRaf = requestAnimationFrame(updateRecordTimer);
}

function floatTo16BitPCM(input) {
  const output = new Int16Array(input.length);
  for (let i = 0; i < input.length; i++) {
    const s = Math.max(-1, Math.min(1, input[i]));
    output[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  return output;
}

function concatFloat32Buffers(buffers) {
  let length = 0;
  buffers.forEach((b) => (length += b.length));
  const result = new Float32Array(length);
  let offset = 0;
  buffers.forEach((b) => {
    result.set(b, offset);
    offset += b.length;
  });
  return result;
}

function encodeMp3(left, right, sampleRate) {
  const kbps = 192;
  const channels = right ? 2 : 1;
  const encoder = new lamejs.Mp3Encoder(channels, sampleRate, kbps);
  const blockSize = 1152;
  const mp3Data = [];
  for (let i = 0; i < left.length; i += blockSize) {
    const len = Math.min(blockSize, left.length - i);
    const l = floatTo16BitPCM(left.subarray(i, i + len));
    const r = right ? floatTo16BitPCM(right.subarray(i, i + len)) : l;
    const buf = channels === 2 ? encoder.encodeBuffer(l, r) : encoder.encodeBuffer(l);
    if (buf.length > 0) mp3Data.push(new Int8Array(buf));
  }
  const end = encoder.flush();
  if (end.length > 0) mp3Data.push(new Int8Array(end));
  return new Blob(mp3Data, { type: "audio/mp3" });
}

function encodeWav(left, right, sampleRate) {
  const channels = right ? 2 : 1;
  const samples = left.length;
  const blockAlign = channels * 2;
  const byteRate = sampleRate * blockAlign;
  const dataSize = samples * blockAlign;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  function writeString(offset, string) {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  }

  writeString(0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeString(8, "WAVE");
  writeString(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, channels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);
  writeString(36, "data");
  view.setUint32(40, dataSize, true);

  const leftPCM = floatTo16BitPCM(left);
  const rightPCM = right ? floatTo16BitPCM(right) : null;
  let offset = 44;
  for (let i = 0; i < samples; i++) {
    view.setInt16(offset, leftPCM[i], true);
    offset += 2;
    if (rightPCM) {
      view.setInt16(offset, rightPCM[i], true);
      offset += 2;
    }
  }
  return new Blob([view], { type: "audio/wav" });
}

function downloadRecording(blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");
  const ext = blob.type.includes("mp3") ? "mp3" : blob.type.includes("wav") ? "wav" : "webm";
  a.download = `fourfour-recording-${hh}${mm}${ss}.${ext}`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

async function startRecording() {
  if (isRecording) return;
  try {
    await ensureAudio();
  } catch (err) {
    console.warn("无法启动录制：音频初始化失败", err);
    return;
  }
  if (!audioCtx || !masterOut) {
    console.warn("无法启动录制");
    return;
  }
  recordedBuffersL = [];
  recordedBuffersR = [];
  try {
    scriptProcessor = audioCtx.createScriptProcessor(4096, 2, 2);
    scriptProcessor.onaudioprocess = (e) => {
      if (!isRecording) return;
      const inputL = e.inputBuffer.getChannelData(0);
      recordedBuffersL.push(new Float32Array(inputL));
      const inputR = e.inputBuffer.numberOfChannels > 1 ? e.inputBuffer.getChannelData(1) : inputL;
      recordedBuffersR.push(new Float32Array(inputR));
    };
    const silentGain = audioCtx.createGain();
    silentGain.gain.value = 0;
    masterOut.connect(scriptProcessor);
    scriptProcessor.connect(silentGain);
    silentGain.connect(audioCtx.destination);
  } catch (err) {
    console.warn("无法启动录制：处理器创建失败", err);
    return;
  }
  isRecording = true;
  recordStartTime = performance.now();
  lastRecordSeconds = -1;
  if (recordBtn) recordBtn.classList.add("recording");
  if (recordTimer) recordTimer.hidden = false;
  renderRecordTimer(0);
  recordRaf = requestAnimationFrame(updateRecordTimer);
}

function stopRecording() {
  if (!isRecording) return;
  isRecording = false;
  if (recordRaf) {
    cancelAnimationFrame(recordRaf);
    recordRaf = null;
  }
  if (recordBtn) recordBtn.classList.remove("recording");
  if (recordTimer) recordTimer.hidden = true;
  lastRecordSeconds = -1;
  if (scriptProcessor) {
    scriptProcessor.onaudioprocess = null;
    try { scriptProcessor.disconnect(); } catch {}
    scriptProcessor = null;
  }
  if (recordedBuffersL.length === 0) return;
  const left = concatFloat32Buffers(recordedBuffersL);
  const right = recordedBuffersR.length > 0 ? concatFloat32Buffers(recordedBuffersR) : null;
  const blob = typeof lamejs !== "undefined"
    ? encodeMp3(left, right, audioCtx.sampleRate)
    : encodeWav(left, right, audioCtx.sampleRate);
  downloadRecording(blob);
  recordedBuffersL = [];
  recordedBuffersR = [];
}

if (recordBtn) {
  recordBtn.addEventListener("click", () => {
    if (isRecording) stopRecording();
    else startRecording().catch((err) => console.warn("录制启动失败:", err));
  });
}

window.addEventListener("keydown", (e) => {
  if (e.code === "Space" && !(e.target instanceof HTMLButtonElement || e.target instanceof HTMLInputElement)) {
    e.preventDefault();
    if (isPlaying) stop();
    else start();
  }
  if (e.code === "KeyM" && !(e.target instanceof HTMLInputElement)) {
    e.preventDefault();
    toggleMute();
  }
});

let panelRevealAnimation = null;

function stopPanelRevealAnimation() {
  if (panelRevealAnimation) {
    cancelAnimationFrame(panelRevealAnimation);
    panelRevealAnimation = null;
  }
}

function updatePanelToggleAria() {
  if (!panelToggle) return;
  const isCollapsed = appEl && appEl.classList.contains("collapsed");
  panelToggle.setAttribute("aria-label", isCollapsed ? t("expandSettings") : t("collapseSettings"));
}

if (panelToggle) {
  panelToggle.addEventListener("click", () => {
    appEl.classList.add("animate-settings");
    const isCollapsed = appEl.classList.contains("collapsed");
    if (isCollapsed) {
      appEl.classList.remove("collapsed");
      updateAppScale();
    } else {
      appEl.classList.add("collapsed");
      updateAppScale();
    }
    updatePanelToggleAria();
    // 动画期间持续刷新位置与高亮，避免 pad 移动和高光脱节；限制 30fps 降低重排开销
    stopPanelRevealAnimation();
    const animStart = performance.now();
    const animDuration = 700;
    let lastAnimFrame = 0;
    function animateRevealHighlights(now) {
      if (now - lastAnimFrame >= 33) {
        lastAnimFrame = now;
        // reduced/minimal 不需要动画期间逐帧重算，伪元素会跟随父元素移动
        if (lightingScheme === 'aura' && lightingTier === "full") {
          refreshRevealEls();
          updateRevealHighlights();
        }
      }
      if (now - animStart < animDuration) {
        panelRevealAnimation = requestAnimationFrame(animateRevealHighlights);
      } else {
        panelRevealAnimation = null;
      }
    }
    panelRevealAnimation = requestAnimationFrame(animateRevealHighlights);
    // 面板展开/收起动画结束后刷新元素位置缓存
    setTimeout(() => {
      refreshRevealEls();
      resizeGlowCanvas();
      cacheGlowPadRects();
    }, 700);
  });
}

function updateMasterVolUI() {
  const pct = volume * 100;
  volumeSlider.setAttribute("aria-valuenow", Math.round(pct));
  volumeSlider.querySelector(".vol-fill").style.width = `${pct}%`;
  volumeSlider.querySelector(".vol-thumb").style.setProperty("--level", `${pct}%`);

  // Apple-style dynamic volume icon: more arcs as volume increases
  volumeControl.classList.remove("level-0", "level-1", "level-2", "level-3");
  let levelClass = "level-0";
  if (pct > 70) levelClass = "level-3";
  else if (pct > 40) levelClass = "level-2";
  else if (pct > 10) levelClass = "level-1";
  volumeControl.classList.add(levelClass);
}

function setVolume(val) {
  volume = Math.max(0, Math.min(1, val));
  updateMasterVolUI();
  if (volume === 0) {
    isMuted = true;
    volumeControl.classList.add("muted");
  } else {
    isMuted = false;
    volumeControl.classList.remove("muted");
    volumeBeforeMute = volume;
  }
}

function toggleMute() {
  if (isMuted) {
    setVolume(volumeBeforeMute || 0.8);
  } else {
    volumeBeforeMute = volume || 0.8;
    setVolume(0);
  }
}

let draggedMasterVol = false;

function masterVolRatioFromEvent(e) {
  const rect = volumeSlider.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  return (clientX - rect.left) / rect.width;
}

function startMasterVolDrag(e) {
  draggedMasterVol = true;
  volumeSlider.classList.add("dragging");
  setVolume(masterVolRatioFromEvent(e));
  lastMouseX = e.touches ? e.touches[0].clientX : e.clientX;
  lastMouseY = e.touches ? e.touches[0].clientY : e.clientY;
  scheduleRevealUpdate();
}

if (volumeSlider) {
  volumeSlider.addEventListener("mousedown", startMasterVolDrag);
  volumeSlider.addEventListener("touchstart", startMasterVolDrag, { passive: false });

  volumeSlider.addEventListener("keydown", (e) => {
    const step = 0.05;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      setVolume(volume - step);
    } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      setVolume(volume + step);
    } else if (e.key === "Home") {
      e.preventDefault();
      setVolume(1);
    } else if (e.key === "End") {
      e.preventDefault();
      setVolume(0);
    }
  });
}

window.addEventListener("mousemove", (e) => {
  if (!draggedMasterVol) return;
  setVolume(masterVolRatioFromEvent(e));
});

window.addEventListener("mouseup", () => {
  draggedMasterVol = false;
  if (volumeSlider) volumeSlider.classList.remove("dragging");
  if (lightingTier === "reduced") refreshSelectedCenters();
});

window.addEventListener(
  "touchmove",
  (e) => {
    if (!draggedMasterVol) return;
    setVolume(masterVolRatioFromEvent(e));
  },
  { passive: false }
);

window.addEventListener("touchend", () => {
  draggedMasterVol = false;
  if (volumeSlider) volumeSlider.classList.remove("dragging");
  if (lightingTier === "reduced") refreshSelectedCenters();
});

if (volumeIconBtn) {
  volumeIconBtn.addEventListener("click", toggleMute);
}

/* ---------- Reveal Highlight：按距离弥散到周围按钮 ---------- */
// 移动端只让核心交互元素参与 Reveal，减少事件触发时的计算量
const revealSelectors = pointerCoarse
  ? ".pad, .chip, .play-btn, .bank-btn, .vol-bar, .dp-pad, .dp-pill"
  : ".pad, .chip, .step-btn, .play-btn, .panel-toggle, .toggle, .bank-btn, .vol-bar, .morph-menu, .dp-pad, .dp-pill";
let revealEls = [];
let revealItems = []; // 缓存元素中心点，避免 mousemove 时强制重排
let revealRaf = null;
let lastMouseX = -9999;
let lastMouseY = -9999;
let lastHighlightFrame = 0;
let selectedCenters = []; // 已选中按钮（active pad / 播放中按钮 / active chip / active bank）的中心点
let revealMaxDist = 220; // 高亮影响距离，随 pad 间距动态缩放
const revealFrameBudget = pointerCoarse ? 45 : 30; // 移动 full 约 22fps，桌面 33fps
let needsZoomCoordFix = false; // 某些浏览器中 CSS zoom 使 getBoundingClientRect() 返回布局坐标而非视觉坐标

// Reveal Highlight mousemove 节流：降低快速滑动鼠标时的 RAF 调度频率
const REVEAL_MOUSE_THROTTLE_MS = 16;
const REVEAL_MOUSE_STATIONARY_MS = 120;
let revealMouseThrottle = 0;
let revealMouseStationaryTimeout = null;

// ---------- 运行时帧率守护：full / reduced 档播放时若 sustained 掉帧则自动降级 ----------
let perfFrameSamples = [];
let perfLastFrameTime = 0;

function shouldRecordFramePerf() {
  if (!isPlaying || !pointerCoarse) return false;
  return lightingTier === "full" || lightingTier === "reduced";
}

function recordFramePerformance(now) {
  if (!shouldRecordFramePerf()) return;
  if (perfLastFrameTime) {
    perfFrameSamples.push(now - perfLastFrameTime);
    if (perfFrameSamples.length >= 60) {
      const avg = perfFrameSamples.reduce((a, b) => a + b, 0) / perfFrameSamples.length;
      perfFrameSamples = [];
      if (avg > 45) {
        downgradeLightingTier();
      }
    }
  }
  perfLastFrameTime = now;
}

function downgradeLightingTier() {
  if (!appEl || lightingTier === "minimal") return;
  const nextTier = lightingTier === "full" ? "reduced" : "minimal";
  appEl.classList.remove(`tier-${lightingTier}`);
  appEl.classList.add(`tier-${nextTier}`);
  lightingTier = nextTier;
  if (revealRaf) {
    cancelAnimationFrame(revealRaf);
    revealRaf = null;
  }
  refreshRevealEls();
  refreshSelectedCenters();
}

function refreshRevealEls() {
	  if (lightingScheme !== 'aura') {
	    revealEls = [];
	    revealItems = [];
	    return;
	  }
	  // 低性能设备跳过元素位置缓存
	  if (lightingTier === "minimal") {
	    revealEls = [];
	    revealItems = [];
	    return;
	  }
	  const isCollapsed = appEl && appEl.classList.contains("collapsed");
  const settingsEl = document.querySelector(".settings");
  revealEls = Array.from(document.querySelectorAll(revealSelectors)).filter((el) => {
    // 收起设置面板时，面板内部元素已隐藏，不应再参与 Reveal Highlight 计算
    if (isCollapsed && settingsEl && settingsEl.contains(el)) return false;
    return true;
  });
  let firstPad = null;
  let secondPad = null;
  revealItems = revealEls
    .filter((el) => {
      // 隐藏容器（如打击模式下的音序器网格）内元素不可见，排除其参与 Reveal 计算
      const r = el.getBoundingClientRect();
      return r.width >= 1 && r.height >= 1;
    })
    .map((el) => {
    const rect = el.getBoundingClientRect();
    const item = {
      el,
      cx: rect.left + rect.width / 2,
      cy: rect.top + rect.height / 2,
      width: rect.width,
      height: rect.height,
    };
    if (
      (el.classList.contains("pad") || el.classList.contains("dp-pad")) &&
      (!firstPad || !secondPad)
    ) {
      if (!firstPad) firstPad = item;
      else if (!secondPad) secondPad = item;
    }
    return item;
  });
  if (firstPad && secondPad) {
    const spacing = Math.hypot(secondPad.cx - firstPad.cx, secondPad.cy - firstPad.cy);
    // 上限 700：既能让打击 pad 的光晕扩散到对侧列，又不至于点亮整个设置面板
    revealMaxDist = Math.min(700, Math.max(120, spacing * 4.5));
  } else {
    revealMaxDist = 220;
  }
  refreshSelectedCenters();
}

function applyStaticRevealHighlights() {
  if (lightingScheme !== 'aura') return;
  // 为 reduced 设备预置静态高光：激活元素照亮周围元素，视觉接近桌面 Reveal
  if (!revealItems.length) return;

  const maxDist = revealMaxDist;
  // 每个元素最多受 N 个最近光源影响；其余光源忽略，避免远距离弱光源堆积计算
  const MAX_SOURCES_PER_ITEM = pointerCoarse ? 3 : 5;
  // 移动端进一步缩小影响距离，只照亮紧邻元素（约 2 个 pad 间隔）
  const distanceCap = pointerCoarse ? maxDist * 0.45 : maxDist;

  revealItems.forEach((item) => {
    const nearby = [];

    selectedCenters.forEach((center) => {
      if (center.el === item.el) return;
      const dx = center.cx - item.cx;
      const dy = center.cy - item.cy;
      const dist = Math.hypot(dx, dy);
      const ratio = center.layerRatio ?? 1;
      const sourceMaxDist = (center.isSmallBtn ? distanceCap * 0.5 : distanceCap) * ratio;
      if (dist < sourceMaxDist && dist > 0) {
        nearby.push({ center, dx, dy, dist, sourceMaxDist });
      }
    });

    // 只取最近的光源，忽略远处的
    nearby.sort((a, b) => a.dist - b.dist);
    const limited = nearby.slice(0, MAX_SOURCES_PER_ITEM);

    if (limited.length === 0) {
      item.el.style.setProperty("--h-opacity", "0");
      return;
    }

    const strokeSources = limited.map(({ center, dx, dy, dist, sourceMaxDist }) => {
      const ratio = center.layerRatio ?? 1;
      const weightMul = (center.isSmallBtn ? 0.5 : 1) * ratio;
      const w = Math.max(0, 1 - dist / sourceMaxDist) * weightMul;
      const angle = Math.atan2(dy, dx);
      return { w, angle, dist };
    });

    const isVolBar = item.el.classList.contains("vol-bar");
    const stroke = isVolBar
      ? buildVolBarGradient(strokeSources, 0, item.width)
      : buildRevealGradient(strokeSources, 0);
    item.el.style.setProperty("--h-opacity", Math.min(1, stroke.maxIntensity).toFixed(3));
    item.el.style.setProperty("--h-grad", stroke.gradient);
  });

  selectedCenters.forEach((center) => {
    // Active pads already have their own white glow; don't add a static Reveal
    // stroke on top, or they look permanently hovered on initial load.
    const opacity = center.el.classList.contains("pad") ? "0" : "0.7";
    center.el.style.setProperty("--h-opacity", opacity);
    center.el.style.setProperty("--h-grad", conicGrad(0));
  });
}

function refreshSelectedCenters() {
  if (lightingScheme !== 'aura') {
    selectedCenters = [];
    return;
  }
  // 低性能设备跳过 Reveal 计算
  if (lightingTier === "minimal") {
    selectedCenters = [];
    return;
  }
  selectedCenters = [];
  const isCollapsed = appEl && appEl.classList.contains("collapsed");
  const settingsEl = document.querySelector(".settings");
  document
    .querySelectorAll(
      ".pad.active, .play-btn.playing, .chip.active, .bank-btn.active, .track-btn.active, .dp-pad.hit, .dp-loop.recording"
    )
    .forEach((el) => {
      if (isCollapsed && settingsEl && settingsEl.contains(el)) return;
      const rect = el.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return; // 隐藏元素不参与光源计算
      const isPad = el.classList.contains("pad") || el.classList.contains("dp-pad");
      const isHit = el.classList.contains("accent-hit") || el.classList.contains("hit");
      const baseRatio = parseFloat(el.style.getPropertyValue("--layer-ratio")) || 1;
      selectedCenters.push({
        el,
        cx: rect.left + rect.width / 2,
        cy: rect.top + rect.height / 2,
        isPad,
        isSmallBtn: el.classList.contains("track-btn"),
        // 命中（打击/重音）的 pad 是强光源：层级比率保底 0.9，让光晕足够扩散到周围
        layerRatio: isPad
          ? isHit
            ? Math.max(0.9, baseRatio) * (parseInt(el.dataset.row, 10) === 0 ? 1.4 : 1.15)
            : baseRatio
          : 1,
      });
    });
  if (lightingTier === "reduced") {
    applyStaticRevealHighlights();
  } else {
    updateRevealHighlights();
  }
}

// 暂停时只移除失效的光源（如播放按钮），不重新扫描所有 active 元素，
// 避免新光源在暂停瞬间让周围按钮出现突兀的高光闪烁。
function pruneSelectedCenters() {
  if (lightingScheme !== 'aura') {
    selectedCenters = [];
    return;
  }
  if (lightingTier === "minimal") {
    selectedCenters = [];
    return;
  }
  const isCollapsed = appEl && appEl.classList.contains("collapsed");
  const settingsEl = document.querySelector(".settings");
  selectedCenters = selectedCenters
    .filter((center) => {
      const el = center.el;
      if (!el.isConnected) return false;
      if (isCollapsed && settingsEl && settingsEl.contains(el)) return false;
      return el.matches(
        ".pad.active, .play-btn.playing, .chip.active, .bank-btn.active, .track-btn.active, .dp-pad.hit, .dp-loop.recording"
      );
    })
    .map((center) => {
      const el = center.el;
      const rect = el.getBoundingClientRect();
      const isPad = el.classList.contains("pad") || el.classList.contains("dp-pad");
      const isHit = el.classList.contains("accent-hit") || el.classList.contains("hit");
      const baseRatio = parseFloat(el.style.getPropertyValue("--layer-ratio")) || 1;
      return {
        el,
        cx: rect.left + rect.width / 2,
        cy: rect.top + rect.height / 2,
        isPad,
        isSmallBtn: el.classList.contains("track-btn"),
        layerRatio: isPad
          ? isHit
            ? Math.max(0.9, baseRatio) * (parseInt(el.dataset.row, 10) === 0 ? 1.4 : 1.15)
            : baseRatio
          : 1,
      };
    });
  if (lightingTier === "reduced") {
    applyStaticRevealHighlights();
  } else {
    updateRevealHighlights();
  }
}

function conicGrad(angle) {
  return `conic-gradient(from ${angle}deg at 50% 50%, rgba(255, 255, 255, 0.95) 0deg, rgba(255, 255, 255, 0.55) 45deg, transparent 90deg, transparent 270deg, rgba(255, 255, 255, 0.55) 315deg, rgba(255, 255, 255, 0.95) 360deg)`;
}

// 根据所有光源方向构建一个 conic-gradient，让被照亮的边框每一段亮度都随光源方向和距离变化
// baseAlpha 为整个环提供最低亮度，用于 toggle 等需要完整圆环的场景
function buildRevealGradient(sources, baseAlpha = 0) {
  const hasSources = sources.length > 0;
  if (!hasSources && baseAlpha <= 0) return { gradient: conicGrad(0), maxIntensity: 0 };

  const steps = 24;
  const stepDeg = 360 / steps;
  const samples = [];
  let maxSourceI = 0;

  for (let i = 0; i < steps; i++) {
    const deg = i * stepDeg;
    let sourceIntensity = 0;
    sources.forEach((src) => {
      const srcCssDeg = src.angle * (180 / Math.PI) + 90;
      let diff = Math.abs(deg - srcCssDeg);
      while (diff > 180) diff = 360 - diff;
      const falloff = Math.max(0, Math.cos(diff * (Math.PI / 180)));
      sourceIntensity += src.w * Math.pow(falloff, 3);
    });
    sourceIntensity = Math.min(1, sourceIntensity);
    samples.push(sourceIntensity);
    maxSourceI = Math.max(maxSourceI, sourceIntensity);
  }

  const peakAlpha = 0.95;
  const stops = [];
  for (let i = 0; i <= steps; i++) {
    const idx = i % steps;
    const deg = i * stepDeg;
    const alpha = Math.min(peakAlpha, baseAlpha + samples[idx] * (peakAlpha - baseAlpha));
    stops.push(`rgba(255, 255, 255, ${alpha.toFixed(3)}) ${deg.toFixed(1)}deg`);
  }

  return {
    gradient: `conic-gradient(from 0deg at 50% 50%, ${stops.join(", ")})`,
    maxIntensity: baseAlpha + maxSourceI * (peakAlpha - baseAlpha),
  };
}

// 为细长条音量条构建线性渐变高光：受光点跟随光源在条上的水平投影，像聚光灯一样左右平滑移动
function buildVolBarGradient(sources, baseAlpha = 0, width = 100) {
  const peakAlpha = 0.95;

  if (!sources.length) {
    if (baseAlpha <= 0) {
      return {
        gradient: "linear-gradient(90deg, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0))",
        maxIntensity: 0,
      };
    }
    return {
      gradient: `linear-gradient(90deg, rgba(255, 255, 255, ${baseAlpha.toFixed(3)}), rgba(255, 255, 255, ${baseAlpha.toFixed(3)}))`,
      maxIntensity: baseAlpha,
    };
  }

  const halfW = Math.max(1, width / 2);
  const samples = 16;
  const profile = new Array(samples).fill(0);
  let maxI = 0;

  sources.forEach((src) => {
    const sx = src.dist * Math.cos(src.angle); // 光源相对条中心的水平偏移
    const sy = src.dist * Math.sin(src.angle); // 光源相对条中心的垂直偏移
    let t = (sx / halfW + 1) / 2; // 投影到条上的归一化位置 [0, 1]
    t = Math.max(0, Math.min(1, t));
    // 离条面越近光斑越集中，越远越弥散
    const sigma = Math.max(0.08, Math.min(0.45, 0.08 + Math.abs(sy) / width));

    for (let i = 0; i < samples; i++) {
      const x = i / (samples - 1);
      const d = x - t;
      const intensity = src.w * Math.exp(-(d * d) / (2 * sigma * sigma));
      profile[i] += intensity;
      maxI = Math.max(maxI, profile[i]);
    }
  });

  const stops = [];
  for (let i = 0; i < samples; i++) {
    const x = (i / (samples - 1)) * 100;
    const alpha = Math.min(peakAlpha, baseAlpha + profile[i] * (peakAlpha - baseAlpha));
    stops.push(`rgba(255, 255, 255, ${alpha.toFixed(3)}) ${x.toFixed(1)}%`);
  }

  return {
    gradient: `linear-gradient(90deg, ${stops.join(", ")})`,
    maxIntensity: Math.min(peakAlpha, baseAlpha + maxI * (peakAlpha - baseAlpha)),
  };
}

function updateRevealHighlights() {
	  revealRaf = null;
	  if (lightingScheme !== 'aura' || !lightingEnabled) {
	    revealItems.forEach((item) => item.el.style.setProperty("--h-opacity", "0"));
	    return;
	  }
	  if (!revealItems.length) return;

	  // 仅 full tier 持续计算高光；reduced 只在拖拽音量条时进入此函数
		  const isDragging = !!(draggedVol || draggedMasterVol);
		  if (lightingTier !== "full" && !isDragging) {
		    revealItems.forEach((item) => item.el.style.setProperty("--h-opacity", "0"));
		    return;
		  }

	  const maxDist = revealMaxDist;

	  const draggedVolBar = draggedVol
	    ? draggedVol.querySelector(".vol-bar")
	    : volumeSlider && volumeSlider.classList.contains("dragging")
	    ? volumeSlider.querySelector(".vol-bar")
	    : null;

	  revealItems.forEach((item) => {
	    const strokeSources = [];

	    // 鼠标作为高光源；reduced 设备仅在拖拽音量条时响应光标
		    if (lightingTier === "full" || draggedVolBar) {
      const mouseDist = Math.hypot(lastMouseX - item.cx, lastMouseY - item.cy);
      if (mouseDist < maxDist) {
        const w = Math.max(0, 1 - mouseDist / maxDist);
        const angle = Math.atan2(lastMouseY - item.cy, lastMouseX - item.cx);
        strokeSources.push({ w, angle, dist: mouseDist });
      }
    }

	    // 已选中按钮：所有非自身按钮都作为高光源；仅 full tier 动态计算
		    if (lightingTier === "full") {
	      selectedCenters.forEach((center) => {
	        if (center.el === item.el) return;
	        const dx = center.cx - item.cx;
	        const dy = center.cy - item.cy;
	        const dist = Math.hypot(dx, dy);
	        const ratio = center.layerRatio ?? 1;
	        const sourceMaxDist = (center.isSmallBtn ? maxDist * 0.5 : maxDist) * ratio;
	        const weightMul = (center.isSmallBtn ? 0.5 : 1) * ratio;
	        if (dist < sourceMaxDist && dist > 0) {
	          const w = Math.max(0, 1 - dist / sourceMaxDist) * weightMul;
	          const angle = Math.atan2(dy, dx);
	          strokeSources.push({ w, angle, dist });
	        }
	      });
	    }

	    const isToggle = item.el.classList.contains("toggle");
	    const isVolBar = item.el.classList.contains("vol-bar");
	    const baseAlpha = isToggle && strokeSources.length > 0 ? 0.28 : 0;
	    const stroke = isVolBar
	      ? buildVolBarGradient(strokeSources, baseAlpha, item.width)
	      : buildRevealGradient(strokeSources, baseAlpha);
	    item.el.style.setProperty("--h-opacity", Math.min(1, stroke.maxIntensity).toFixed(3));
    item.el.style.setProperty("--h-grad", stroke.gradient);

    if (item.el.classList.contains("morph-menu")) {
      const morphLeft = item.cx - item.width / 2;
      const morphTop = item.cy - item.height / 2;
      let rx = ((lastMouseX - morphLeft) / item.width) * 100;
      let ry = ((lastMouseY - morphTop) / item.height) * 100;
      rx = Math.max(0, Math.min(100, rx));
      ry = Math.max(0, Math.min(100, ry));
      item.el.style.setProperty(
        "--h-grad",
        `radial-gradient(circle at ${rx.toFixed(1)}% ${ry.toFixed(1)}%, rgba(255,255,255,0.85), rgba(255,255,255,0.30) 24%, transparent 48%)`
      );
    }

    if (draggedVolBar === item.el) {
	      const dx = lastMouseX - item.cx;
	      const dy = lastMouseY - item.cy;
	      const angle = Math.atan2(dy, dx);
	      const dist = Math.hypot(dx, dy);
	      const stroke = buildVolBarGradient([{ w: 1, angle, dist }], 0.45, item.width);
	      item.el.style.setProperty("--h-opacity", "1");
	      item.el.style.setProperty("--h-grad", stroke.gradient);
	    }
	  });
	}

function scheduleRevealUpdate() {
  if (lightingScheme !== 'aura') return;
  // full tier 持续调度 RAF；reduced/minimal 仅在拖拽音量条时调度
  if (lightingTier !== "full" && !draggedVol && !draggedMasterVol) return;
  if (revealRaf) return;

  // 若浏览器缩放或应用整体缩放比例已变化，先刷新元素位置缓存，避免光效相对鼠标偏移。
  const currentScale = window.visualViewport ? window.visualViewport.scale : 1;
  const currentAppScale = parseFloat(document.documentElement.style.getPropertyValue('--app-scale')) || 1;
  if (currentScale !== lastVisualViewportScale || currentAppScale !== lastAppScale) {
    lastVisualViewportScale = currentScale;
    lastAppScale = currentAppScale;
    refreshRevealEls();
  }

  revealRaf = requestAnimationFrame((now) => {
    revealRaf = null;
    if (now - lastHighlightFrame < revealFrameBudget) return;
    lastHighlightFrame = now;
    updateRevealHighlights();
    if (lightingTier === "full") recordFramePerformance(now);
  });
}

document.addEventListener("mousemove", (e) => {
  // 移动端没有精细鼠标移动，跳过追踪以避免不必要的 RAF
  if (pointerCoarse) return;
  // 仅 full tier 或拖拽音量条时追踪光标
  if (lightingTier !== "full" && !draggedVol && !draggedMasterVol) return;

  // 节流：快速移动时降低事件处理频率
  const now = performance.now();
  if (now - revealMouseThrottle < REVEAL_MOUSE_THROTTLE_MS) return;
  revealMouseThrottle = now;

  // getBoundingClientRect() 与 mousemove 的 clientX/Y 同处视觉视口坐标系，
  // 直接比较即可；额外乘以 visualViewport.scale 反而会在浏览器缩放时引入偏移。
  lastMouseX = e.clientX;
  lastMouseY = e.clientY;

  // 浏览器缩放或应用整体缩放过程中，若缓存的中心点基于旧缩放比例，
  // 光效位置会相对鼠标偏移；发现缩放变化时立即刷新缓存。
  const currentScale = window.visualViewport ? window.visualViewport.scale : 1;
  const currentAppScale = parseFloat(document.documentElement.style.getPropertyValue('--app-scale')) || 1;
  if (currentScale !== lastVisualViewportScale || currentAppScale !== lastAppScale) {
    lastVisualViewportScale = currentScale;
    lastAppScale = currentAppScale;
    if (lightingScheme === 'aura') refreshRevealEls();
  }

  scheduleRevealUpdate();

  // 静止检测：鼠标停止移动后强制一次最终刷新，然后不再因 mousemove 调度 RAF
  if (revealMouseStationaryTimeout) clearTimeout(revealMouseStationaryTimeout);
  revealMouseStationaryTimeout = setTimeout(() => {
    revealMouseStationaryTimeout = null;
    lastHighlightFrame = 0;
    scheduleRevealUpdate();
  }, REVEAL_MOUSE_STATIONARY_MS);
});

document.addEventListener("mouseleave", () => {
  if (draggedVol || draggedMasterVol) return;
  if (revealMouseStationaryTimeout) {
    clearTimeout(revealMouseStationaryTimeout);
    revealMouseStationaryTimeout = null;
  }
  lastMouseX = -9999;
  lastMouseY = -9999;
  scheduleRevealUpdate();
});

// 缓存元素位置；resize/面板动画后需要重新计算
let resizeRaf = null;
let lastVisualViewportScale = window.visualViewport ? window.visualViewport.scale : 1;
let lastAppScale = parseFloat(document.documentElement.style.getPropertyValue('--app-scale')) || 1;

function handleViewportChange() {
  if (resizeRaf) cancelAnimationFrame(resizeRaf);
  resizeRaf = requestAnimationFrame(() => {
    resizeRaf = null;
    updateAppScale();
    lastVisualViewportScale = window.visualViewport ? window.visualViewport.scale : 1;
    lastAppScale = parseFloat(document.documentElement.style.getPropertyValue('--app-scale')) || 1;
    if (lightingScheme === 'aura') {
      refreshRevealEls();
      updateRevealHighlights();
    }
    resizeGlowCanvas();
    resizeSpectrumCanvas();
    cacheGlowPadRects();
    dpSyncDotsScrollWidth();
  });
}

window.addEventListener("resize", handleViewportChange);

if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", handleViewportChange);
  window.visualViewport.addEventListener("scroll", handleViewportChange);
}

window.addEventListener("load", () => {
  if (lightingScheme === 'aura') {
    refreshRevealEls();
    updateRevealHighlights();
  }
});
if (lightingScheme === 'aura') {
  refreshRevealEls();
  updateRevealHighlights();
}

// .app-scaler 宽度过渡期间元素位置连续变化，过渡结束后再刷新一次缓存，
// 避免过渡最后一帧的位置与缓存有细微偏差。
const appScalerEl = document.querySelector('.app-scaler');
if (appScalerEl) {
  appScalerEl.addEventListener('transitionend', (e) => {
    if (e.propertyName === 'width' && lightingScheme === 'aura') {
      refreshRevealEls();
      updateRevealHighlights();
    }
  });
}

function setBpm(next) {
  bpm = Math.max(40, Math.min(220, Math.round(next)));
  if (topBpmValue) topBpmValue.value = bpm;
  // 重音动画时长为 2 个 16 分音符的 70%，提前一列触发，峰值正好对齐当前播放列
  document.documentElement.style.setProperty("--beat-accent-duration", `${(0.5 * 60 * 0.7) / bpm}s`);
}

function commitBpmInput(input) {
  const val = parseInt(input.value, 10);
  if (!isNaN(val)) setBpm(val);
  else input.value = bpm;
}

[topBpmValue].forEach((input) => {
  if (!input) return;
  input.addEventListener("change", () => commitBpmInput(input));
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      input.blur();
      commitBpmInput(input);
    }
  });
});

function setupBpmStepper(btn, delta) {
  let interval = null;
  let timeout = null;

  function start(e) {
    if (e) e.preventDefault();
    setBpm(bpm + delta);
    timeout = setTimeout(() => {
      interval = setInterval(() => setBpm(bpm + delta), 80);
    }, 350);
  }

  function end() {
    clearTimeout(timeout);
    clearInterval(interval);
  }

  btn.addEventListener("mousedown", start);
  btn.addEventListener("touchstart", start, { passive: false });
  btn.addEventListener("mouseup", end);
  btn.addEventListener("mouseleave", end);
  btn.addEventListener("touchend", end);
}

if (topBpmMinus) setupBpmStepper(topBpmMinus, -1);
if (topBpmPlus) setupBpmStepper(topBpmPlus, 1);

function setScheme(scheme) {
  if (!SCHEMES.includes(scheme)) return;
  lightingScheme = scheme;
  lightingEnabled = scheme !== 'off';
  appEl.setAttribute('data-lighting-scheme', scheme);
  appEl.classList.toggle('lighting-off', !lightingEnabled);

  if (schemeSelector) {
    schemeSelector.querySelectorAll('.scheme-option').forEach((btn) => {
      const active = btn.dataset.scheme === scheme;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  if (lightingToggle) {
    lightingToggle.checked = lightingEnabled;
  }

  if (lightingEnabled) {
    schemeBeforeOff = scheme;
  }

  if (lightingScheme !== 'aura') {
    if (revealRaf) {
      cancelAnimationFrame(revealRaf);
      revealRaf = null;
    }
    refreshSelectedCenters();
  }

  if (!lightingEnabled) {
    stopAccentGlow();
    revealItems.forEach((item) => item.el.style.setProperty("--h-opacity", "0"));
  } else if (lightingScheme === 'aura') {
    refreshRevealEls();
    refreshSelectedCenters();
    scheduleRevealUpdate();
  }
}

if (schemeSelector) {
  schemeSelector.addEventListener('click', (e) => {
    const btn = e.target.closest('.scheme-option');
    if (!btn) return;
    setScheme(btn.dataset.scheme);
  });
}

if (lightingToggle) {
  lightingToggle.addEventListener('change', () => {
    if (lightingToggle.checked) {
      setScheme(schemeBeforeOff);
    } else {
      setScheme('off');
    }
  });
}

setScheme(lightingScheme);

async function applyPatternChannels(name) {
  const kitChannels = kits[currentKit]?.channels ?? {};

  // 自定义/空白节奏：将所有通道恢复为当前套件默认
  if (name === CUSTOM_BLANK_NAME || isCustomRhythm(name)) {
    for (const rowIdx of Object.keys(kitChannels)) {
      const idx = parseInt(rowIdx, 10);
      const defaultKey = kitChannels[rowIdx][0]?.key;
      if (defaultKey && getActiveChannel(idx).key !== defaultKey) {
        await selectChannel(idx, defaultKey);
      }
    }
    return;
  }

  const channels = patternChannels[name] ?? {};

  // 将当前套件中未在预设里指定的通道恢复为默认
  for (const rowIdx of Object.keys(kitChannels)) {
    const idx = parseInt(rowIdx, 10);
    if (!(rowIdx in channels)) {
      const defaultKey = kitChannels[rowIdx][0]?.key;
      if (defaultKey && getActiveChannel(idx).key !== defaultKey) {
        await selectChannel(idx, defaultKey);
      }
    }
  }

  // 应用预设指定的通道
  for (const [rowIdx, channelKey] of Object.entries(channels)) {
    const idx = parseInt(rowIdx, 10);
    if (getActiveChannel(idx).key !== channelKey) {
      await selectChannel(idx, channelKey);
    }
  }
}

function setupChips(container, isRhythm = false) {
  container.addEventListener("click", async (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    if (isRhythm) {
      const name = chip.dataset.rhythm;
      if (!name) return;
      if (name === CUSTOM_BLANK_NAME) {
        await selectRhythm(CUSTOM_BLANK_NAME);
      } else {
        await selectRhythm(name);
      }
    } else {
      const kit = chip.textContent.trim();
      setKit(kit);
    }
  });
}

function setKit(name) {
  if (!kits[name] || currentKit === name) return;
  currentKit = name;
  loadPromise = null;
  sampleBuffers = {};
  // 取消可能挂起的 pad 刷新，避免旧 pad 的 RAF 回调在新 DOM 上操作
  if (padRefreshRaf) {
    cancelAnimationFrame(padRefreshRaf);
    padRefreshRaf = null;
    pendingPadRefresh = false;
  }
  // 即使没有初始化音频，也主动创建上下文并加载新套件采样
  ensureAudio();
  updateTrackLabels();
  buildSequencer();
  buildTrackVolumes();
  syncDomToBank();
  // 未播放时切换采样不应显示进度条
  if (isPlaying) highlightStep(currentStep);
  updatePlayhead(currentStep);
  dpRefreshPads(); // 切换鼓组后刷新打击 pad 的通道标签与层级
  refreshRevealEls();
  // 同步 Sample 选择区高亮
  document.querySelectorAll("#sampleChips .chip").forEach((c) => {
    c.classList.toggle("active", c.textContent.trim() === name);
  });
  refreshSelectedCenters();
  scheduleRevealUpdate();
}

setupChips(document.getElementById("rhythmChips"), true);
setupChips(document.getElementById("sampleChips"));

function buildLanguageSelector() {
  const settingsInner = document.querySelector(".settings-inner");
  if (!settingsInner) return;
  if (document.getElementById("languageSection")) return;

  const section = document.createElement("div");
  section.className = "setting-section";
  section.id = "languageSection";
  section.innerHTML = `
    <label class="section-label" data-i18n="language">Language</label>
    <div class="chip-grid language-chips" id="languageChips">
      <button class="chip" data-lang="en">English</button>
      <button class="chip" data-lang="zh">中文</button>
    </div>
  `;
  settingsInner.insertBefore(section, settingsInner.firstChild);

  const chips = section.querySelectorAll(".chip");
  chips.forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.lang === currentLang);
    chip.addEventListener("click", () => {
      setLanguage(chip.dataset.lang);
      chips.forEach((c) => c.classList.toggle("active", c.dataset.lang === currentLang));
    });
  });
}

buildLanguageSelector();

/* ---------- 节奏可视化（已替换为实时音频频谱） ---------- */
function updateVisualization() {
  // 静态条形图已移除，音频可视化由 drawSpectrum() 通过 requestAnimationFrame 驱动
}

/* ---------- Smart Drums ---------- */
const sdPalette = [
  { color: "#ff5e3a", abbr: "Ki" },
  { color: "#ffd54f", abbr: "HH" },
  { color: "#ff4081", abbr: "Sn" },
  { color: "#69f0ae", abbr: "To" },
  { color: "#00e5ff", abbr: "Cr" },
  { color: "#1de9b6", abbr: "Tb" },
  { color: "#448aff", abbr: "Sh" },
  { color: "#e040fb", abbr: "Cg" },
];

const sdState = instruments.map((name, i) => ({
  name,
  ...sdPalette[i],
  x: 0.15 + Math.random() * 0.7,
  y: 0.15 + Math.random() * 0.7,
}));

let smartDrumsOn = true;
let draggedDot = null;

function buildSmartDrums() {
  sdState.forEach((inst) => {
    const dot = document.createElement("div");
    dot.className = "sd-dot";
    dot.textContent = inst.abbr;
    dot.dataset.name = inst.name;
    dot.style.setProperty("--sd-color", inst.color);
    dot.addEventListener("mousedown", (e) => startDragDot(e, dot));
    dot.addEventListener(
      "touchstart",
      (e) => {
        startDragDot(e, dot);
        e.preventDefault();
      },
      { passive: false }
    );
    dot.addEventListener("click", () => ensureAudio().then(() => playInstrument(inst.name)));
    sdPad.appendChild(dot);
    moveDot(dot, inst.x, inst.y);
  });
}

function sdPosFromEvent(e) {
  const rect = sdPad.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return {
    x: (clientX - rect.left) / rect.width,
    y: (clientY - rect.top) / rect.height,
  };
}

function clampDotPos(x, y) {
  if (!draggedDot) return { x, y };
  const rect = sdPad.getBoundingClientRect();
  const halfX = draggedDot.offsetWidth / 2 / rect.width;
  const halfY = draggedDot.offsetHeight / 2 / rect.height;
  return {
    x: Math.max(halfX, Math.min(1 - halfX, x)),
    y: Math.max(halfY, Math.min(1 - halfY, y)),
  };
}

function moveDot(dot, x, y) {
  dot.style.left = `${x * 100}%`;
  dot.style.top = `${y * 100}%`;
}

function startDragDot(e, dot) {
  draggedDot = dot;
  dot.classList.add("dragging");
  const { x, y } = clampDotPos(sdPosFromEvent(e).x, sdPosFromEvent(e).y);
  moveDot(dot, x, y);
}

window.addEventListener("mousemove", (e) => {
  if (!draggedDot) return;
  const { x, y } = clampDotPos(sdPosFromEvent(e).x, sdPosFromEvent(e).y);
  moveDot(draggedDot, x, y);
});

window.addEventListener("mouseup", () => {
  if (draggedDot) draggedDot.classList.remove("dragging");
  draggedDot = null;
});

window.addEventListener(
  "touchmove",
  (e) => {
    if (!draggedDot) return;
    const { x, y } = clampDotPos(sdPosFromEvent(e).x, sdPosFromEvent(e).y);
    moveDot(draggedDot, x, y);
  },
  { passive: false }
);

window.addEventListener("touchend", () => {
  if (draggedDot) draggedDot.classList.remove("dragging");
  draggedDot = null;
});

sdPower.addEventListener("click", () => {
  smartDrumsOn = !smartDrumsOn;
  sdPower.classList.toggle("active", smartDrumsOn);
  sdPad.classList.toggle("off", !smartDrumsOn);
});

sdDice.addEventListener("click", () => {
  const dots = [...sdPad.querySelectorAll(".sd-dot")];
  dots.forEach((dot, i) => {
    const x = 0.15 + Math.random() * 0.7;
    const y = 0.15 + Math.random() * 0.7;
    sdState[i].x = x;
    sdState[i].y = y;
    moveDot(dot, x, y);
  });
  if (smartDrumsOn) generatePatternFromSmartDrums();
});

function generatePatternFromSmartDrums() {
  bankStates[currentBank] = instruments.map((_, rowIdx) => {
    const inst = sdState[rowIdx];
    const maxLayer = getMaxLayer(rowIdx);
    const density = 0.12 + 0.6 * inst.x; // 简单 -> 复杂
    return Array.from({ length: STEPS }, (_, col) => {
      let prob = density;
      if (inst.name === "Kick" && col % 4 === 0) prob += 0.35;
      if (inst.name === "Snare" && (col === 4 || col === 12)) prob += 0.35;
      if (inst.name === "Hi-Hat" && col % 2 === 0) prob += 0.25;
      return Math.random() < Math.min(0.95, prob) ? maxLayer : 0;
    });
  });
  syncDomToBank();
  updateVisualization();
}

if (bankTabs) {
  bankTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".bank-btn");
    if (!btn) return;
    if (btn.dataset.bank === "merge") {
      dpSetMerged(!mergedTimeline);
      return;
    }
    setBank(parseInt(btn.dataset.bank, 10));
  });
}

document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
applyTranslations();
updatePanelToggleAria();

loadCustomPatterns();
renderRhythmChips();
updateRhythmActions();
renderSampleChips();

buildSequencer();
buildSmartDrums();
buildTrackVolumes();
buildBeatMarkers();
setupTimeSignature();
updatePlayhead(currentStep);
applyPatternAllBanks(currentRhythm);
syncDomToBank();
updateVisualization();
setVolume(volume);
setBpm(bpm);
updateAppHeight();

const saveRhythmBtn = document.getElementById("saveRhythmBtn");
const renameRhythmBtn = document.getElementById("renameRhythmBtn");
const deleteRhythmBtn = document.getElementById("deleteRhythmBtn");

if (saveRhythmBtn) {
  saveRhythmBtn.addEventListener("click", async () => {
    const defaultName = isCustomRhythm(currentRhythm) ? currentRhythm : getUniqueCustomName();
    const name = await openDialogModal({
      title: t("saveRhythm"),
      type: "prompt",
      defaultValue: defaultName,
      confirmText: t("save"),
      cancelText: t("cancel"),
    });
    if (name === null) return;
    const trimmed = name.trim();
    if (!trimmed) return;
    if (isBuiltInRhythm(trimmed)) {
      await openDialogModal({
        title: t("tip"),
        message: t("rhythmNameExists"),
        type: "alert",
        confirmText: t("ok"),
      });
      return;
    }
    if (isCustomRhythm(trimmed) && trimmed !== currentRhythm) {
      const overwrite = await openDialogModal({
        title: t("saveRhythm"),
        message: t("overwriteConfirm"),
        type: "confirm",
        confirmText: t("save"),
        cancelText: t("cancel"),
      });
      if (!overwrite) return;
    }
    await saveCurrentRhythm(trimmed);
  });
}

if (renameRhythmBtn) {
  renameRhythmBtn.addEventListener("click", async () => {
    if (!isCustomRhythm(currentRhythm)) return;
    const newName = await openDialogModal({
      title: t("renameRhythm"),
      type: "prompt",
      defaultValue: currentRhythm,
      confirmText: t("save"),
      cancelText: t("cancel"),
    });
    if (newName === null) return;
    await renameCurrentRhythm(newName);
  });
}

if (deleteRhythmBtn) {
  deleteRhythmBtn.addEventListener("click", async () => {
    if (!isCustomRhythm(currentRhythm)) return;
    const confirmed = await openDialogModal({
      title: t("deleteRhythm"),
      message: t("deleteRhythmConfirm"),
      type: "confirm",
      confirmText: t("deleteRhythm"),
      cancelText: t("cancel"),
      confirmClass: "danger",
    });
    if (confirmed) {
      deleteCurrentRhythm();
    }
  });
}

// UI 已就绪，立即淡出 loader；音频保持按需加载，首次交互（点击 play/pad）时触发
requestAnimationFrame(() => hidePageLoader());

/* =====================================================================
   打击模式 Drum Pad Mode
   8 个大 pad（左四 / 右四）映射到键盘，实时发声并带 aura 光效；
   支持保存到节奏、loop 分层叠加录制、键位自定义、右键/长按切换通道与层级、
   iPad 长按编辑位置与大小（拖动 + 四角缩放）。
   ===================================================================== */
const DP_COUNT = 8;
// pad 视觉顺序（左上→右下）对应的音序器行
const DP_PAD_ROWS = [7, 6, 3, 0, 5, 4, 1, 2]; // Kick, Snare, Hi-Hat, Perc, Tom Hi, Rim, Crash, Ride
const DP_DEFAULT_KEYS = ["e", "r", "u", "i", "d", "f", "j", "k"];
const DP_STORAGE_KEY = "fourfour_dp_keymap2";
const DP_LAYOUT_KEY = "fourfour_dp_layout";
const DP_LONG_PRESS_MS = 480;
const DP_MIN_SIZE_PX = 56;
const DP_TOTAL_STEPS = STEPS * BANKS; // 64：合并时间线/性能缓冲/loop 层宽度

var dpPadModeActive = false; // 被 updatePlayhead 引用，须 var 提升避免 TDZ
var mergedTimeline = false; // 被 advanceStep/playStep/syncDomToBank 等引用，须 var 提升
var dpCurrentTimelineLen = STEPS; // 合并时间线总列数（内容列；末尾空白列由 +/- 按钮手动增减）
var dpStartMarker = 0; // 合并时间线循环起点（0 起，底部绿色标记）
var dpLoopMarker = 15; // 合并时间线循环终点（0 起，底部黄色标记；旧名沿用为终点）
var dpMarkerManual = false; // 用户是否手动设置过循环起点/终点
var dpContentEnd = -1; // 最后一个有内容的全局列
var dpDotsScroll = null; // 合并时间线底部圆点滚动容器（与 seq-scroll 同步滚动）
var dpTapTimes = {}; // 各 pad 上次命中时间（自动测速）
var dpTapIntervals = {}; // 各 pad 的节拍间隔样本（毫秒）
var dpLoopLayers = []; // 已完成录制的 loop 层：{ grid: 8×64, length, startStep }
var dpLoopRecording = false;
var dpLoopCurrent = null; // 正在录制的 loop 层（点击 loop 预备，首次敲击才初始化）
var dpPerformance = []; // 打击性能缓冲：8 行 × 64 列（保存到节奏的数据源）
var dpPerfStart = null; // 停止状态下虚拟节拍时钟起点（performance.now）
let dpPadEls = [];
let dpPadLayers = Array(DP_COUNT).fill(1);
var dpStepEpoch = null; // 被 scheduleAudioStep 引用，须 var 提升避免 TDZ
let dpHitTimeouts = Array(DP_COUNT).fill(null);
let dpMenu = null;
let dpEditing = null; // { index, mode: "move" | "resize", corner }
let dpTouch = null; // { index, x, y, moved, long }
let dpLongPressTimer = null;
let dpEditBar = null;
let dpKeymapModal = null;
let dpKeymapRows = [];
let dpListeningKey = -1;
let dpSuppressClick = false;

const dpStageEl = document.getElementById("padStage");
var dpStepDotsEl = document.getElementById("dpStepDots"); // 被 updatePlayhead 引用，须 var 提升避免 TDZ
const dpSaveBtn = document.getElementById("dpSaveBtn");
const dpLoopBtn = document.getElementById("dpLoopBtn");
const dpLoopClearBtn = document.getElementById("dpLoopClearBtn");
const dpKeymapBtn = document.getElementById("dpKeymapBtn");
const modeSwitchEl = document.getElementById("modeSwitch");

function dpEmptyGrid() {
  return instruments.map(() => Array(DP_TOTAL_STEPS).fill(0));
}
dpPerformance = dpEmptyGrid();

function clampNum(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

/* ---------- 持久化：键位映射 / iPad pad 布局 ---------- */
function dpLoadKeyMap() {
  try {
    const raw = localStorage.getItem(DP_STORAGE_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (
        Array.isArray(arr) &&
        arr.length === DP_COUNT &&
        arr.every((k) => typeof k === "string" && k.length > 0)
      ) {
        return arr;
      }
    }
  } catch (e) {}
  return [...DP_DEFAULT_KEYS];
}
let dpKeyMap = dpLoadKeyMap();

function dpSaveKeyMap() {
  try {
    localStorage.setItem(DP_STORAGE_KEY, JSON.stringify(dpKeyMap));
  } catch (e) {}
}

function dpDefaultLayout() {
  const pads = [];
  for (let i = 0; i < DP_COUNT; i++) {
    // 两行四列：pad0-3 上行（e r u i），pad4-7 下行（d f j k）
    const col = i % 4;
    const row = Math.floor(i / 4);
    pads.push({
      x: 1 + col * 25.2,
      y: 1.5 + row * 50.5,
      w: 23.4,
      h: 47,
    });
  }
  return { pads };
}

function dpLoadLayout() {
  try {
    const raw = localStorage.getItem(DP_LAYOUT_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (data && Array.isArray(data.pads) && data.pads.length === DP_COUNT) {
        return {
          pads: data.pads.map((p) => ({
            x: clampNum(Number(p.x) || 0, 0, 98),
            y: clampNum(Number(p.y) || 0, 0, 98),
            w: clampNum(Number(p.w) || 20, 8, 100),
            h: clampNum(Number(p.h) || 20, 8, 100),
          })),
        };
      }
    }
  } catch (e) {}
  return dpDefaultLayout();
}
let dpLayout = dpLoadLayout();

function dpSaveLayout() {
  try {
    localStorage.setItem(DP_LAYOUT_KEY, JSON.stringify(dpLayout));
  } catch (e) {}
}

/* ---------- 构建 ---------- */
function dpBuildPads() {
  if (!dpStageEl) return;
  dpStageEl.innerHTML = "";
  dpPadEls = [];
  for (let i = 0; i < DP_COUNT; i++) {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "dp-pad";
    el.dataset.dp = String(i);
    el.dataset.row = String(DP_PAD_ROWS[i]); // 供 Reveal 光源层级加权使用
    el.setAttribute("aria-label", `Pad ${i + 1}`);

    const aura = document.createElement("span");
    aura.className = "dp-aura";
    aura.setAttribute("aria-hidden", "true");
    const flash = document.createElement("span");
    flash.className = "dp-flash";
    flash.setAttribute("aria-hidden", "true");
    const label = document.createElement("span");
    label.className = "dp-label";
    const key = document.createElement("span");
    key.className = "dp-key";
    const layers = document.createElement("span");
    layers.className = "dp-layers";
    layers.setAttribute("aria-hidden", "true");

    el.append(aura, flash, label, key, layers);
    // 层级小圆点数量在 dpRefreshPads 中按通道实际最大层级生成（1~3 个）
    for (const corner of ["nw", "ne", "sw", "se"]) {
      const h = document.createElement("span");
      h.className = `dp-handle ${corner}`;
      h.dataset.corner = corner;
      h.setAttribute("aria-hidden", "true");
      el.appendChild(h);
    }

    dpStageEl.appendChild(el);
    dpPadEls.push(el);
    dpBindPadEvents(el, i);
  }
  dpApplyLayout();
  dpRefreshPads();
}

function dpApplyLayout() {
  if (!pointerCoarse || !dpPadEls.length) return;
  dpPadEls.forEach((el, i) => {
    const l = dpLayout.pads[i];
    el.style.left = l.x + "%";
    el.style.top = l.y + "%";
    el.style.width = l.w + "%";
    el.style.height = l.h + "%";
  });
}

function dpRefreshPads() {
  if (!dpPadEls.length) return;
  dpPadEls.forEach((el, i) => {
    const rowIdx = DP_PAD_ROWS[i];
    const channel = getActiveChannel(rowIdx);
    const labelEl = el.querySelector(".dp-label");
    if (labelEl) labelEl.textContent = channelDisplayName(channel);
    const keyEl = el.querySelector(".dp-key");
    if (keyEl) keyEl.textContent = (dpKeyMap[i] || "·").toUpperCase();
    const maxLayer = Math.max(1, getMaxLayer(rowIdx));
    const layer = Math.max(1, Math.min(dpPadLayers[i], maxLayer));
    el.style.setProperty("--layer-ratio", (layer / maxLayer).toFixed(3));
    // 层级圆点数量跟随通道实际最大层级（某些通道只有 2 层就没有必要显示 3 个点）
    const dotsWrap = el.querySelector(".dp-layers");
    if (dotsWrap && dotsWrap.childElementCount !== maxLayer) {
      dotsWrap.innerHTML = "";
      for (let d = 0; d < maxLayer; d++) dotsWrap.appendChild(document.createElement("i"));
    }
    const dots = dotsWrap ? dotsWrap.querySelectorAll("i") : [];
    dots.forEach((dot, d) => dot.classList.toggle("on", d < layer));
    el.setAttribute(
      "aria-label",
      `${channelDisplayName(channel)} — ${t("keyMapPad", { n: i + 1 })} (${(dpKeyMap[i] || "·").toUpperCase()})`
    );
  });
}

/* ---------- pad 事件：桌面点击/右键，iPad 触摸（点按/长按/拖动/缩放） ---------- */
function dpBindPadEvents(el, i) {
  el.addEventListener("click", () => {
    if (dpSuppressClick) {
      dpSuppressClick = false;
      return;
    }
    if (dpEditing) return;
    dpHitPad(i);
  });

  el.addEventListener("contextmenu", (e) => {
    if (pointerCoarse) return;
    e.preventDefault();
    dpOpenMenu(i, { x: e.clientX, y: e.clientY });
  });

  if (pointerCoarse) {
    el.addEventListener("touchstart", (e) => dpTouchStart(e, i), { passive: false });
    el.addEventListener("touchmove", (e) => dpTouchMove(e, i), { passive: false });
    el.addEventListener("touchend", (e) => dpTouchEnd(e, i), { passive: false });
    el.addEventListener("touchcancel", () => dpTouchCancel(i), { passive: false });
  }
}

function dpClearLongPress() {
  if (dpLongPressTimer) {
    clearTimeout(dpLongPressTimer);
    dpLongPressTimer = null;
  }
}

function dpTouchStart(e, i) {
  dpSuppressClick = false; // 每次触摸开始先复位，避免上次拖动的残留标志吞掉本次点击
  if (dpListeningKey >= 0) return;
  if (dpEditing && dpEditing.index !== i) {
    cancelDpEdit();
  }
  const t = e.touches[0];
  if (!t) return;
  dpTouch = { index: i, x: t.clientX, y: t.clientY, moved: false, long: false };
  dpClearLongPress();

  // 已在编辑模式：直接进入移动/缩放，无需等待长按
  if (dpEditing && dpEditing.index === i) {
    const handle = e.target.closest ? e.target.closest(".dp-handle") : null;
    dpTouch.long = true;
    dpEditing.mode = handle ? "resize" : "move";
    dpEditing.corner = handle ? handle.dataset.corner : null;
    return;
  }

  dpLongPressTimer = setTimeout(() => {
    dpLongPressTimer = null;
    if (!dpTouch || dpTouch.index !== i) return;
    dpTouch.long = true;
    dpStartEdit(i);
  }, DP_LONG_PRESS_MS);
}

function dpTouchMove(e, i) {
  if (!dpTouch || dpTouch.index !== i) return;
  const t = e.touches[0];
  if (!t) return;
  const dx = t.clientX - dpTouch.x;
  const dy = t.clientY - dpTouch.y;
  if (dpEditing && dpEditing.index === i) {
    e.preventDefault();
    dpDragPad(i, dx, dy, t.clientX, t.clientY);
    dpTouch.x = t.clientX;
    dpTouch.y = t.clientY;
    return;
  }
  if (!dpTouch.long && Math.hypot(dx, dy) > 12) {
    dpTouch.moved = true;
    dpClearLongPress();
  }
}

function dpTouchEnd(e, i) {
  dpClearLongPress();
  if (!dpTouch || dpTouch.index !== i) return;
  const { moved, long } = dpTouch;
  const wasEditing = dpEditing && dpEditing.index === i;
  dpTouch = null;
  dpSuppressClick = true;
  if (wasEditing) {
    dpSaveLayout();
    return;
  }
  if (long || moved) return;
  dpHitPad(i);
}

function dpTouchCancel(i) {
  dpClearLongPress();
  if (dpTouch && dpTouch.index === i) dpTouch = null;
}

/* ---------- iPad 编辑模式：拖动移动 / 四角缩放 ---------- */
function dpStartEdit(i) {
  closeDpMenu();
  dpEditing = { index: i, mode: "move", corner: null };
  dpPadEls.forEach((el, idx) => el.classList.toggle("editing", idx === i));
  dpShowEditBar(true);
  if (dpStageEl) dpStageEl.classList.add("edit-mode");
  if (navigator.vibrate) {
    try { navigator.vibrate(12); } catch (e) {}
  }
}

function cancelDpEdit() {
  if (!dpEditing) return;
  dpEditing = null;
  dpPadEls.forEach((el) => el.classList.remove("editing", "dragging"));
  dpShowEditBar(false);
  if (dpStageEl) dpStageEl.classList.remove("edit-mode");
  dpSaveLayout();
}

function dpDragPad(i, dx, dy, clientX, clientY) {
  const el = dpPadEls[i];
  const stageRect = dpStageEl ? dpStageEl.getBoundingClientRect() : null;
  if (!el || !stageRect || !stageRect.width || !stageRect.height) return;
  el.classList.add("dragging");
  const l = dpLayout.pads[i];
  if (dpEditing.mode === "move") {
    l.x = clampNum(l.x + (dx / stageRect.width) * 100, 0, 100 - l.w);
    l.y = clampNum(l.y + (dy / stageRect.height) * 100, 0, 100 - l.h);
  } else {
    dpResizePad(i, clientX, clientY, stageRect);
  }
  dpApplyLayout();
}

function dpResizePad(i, clientX, clientY, stageRect) {
  const l = dpLayout.pads[i];
  const px = ((clientX - stageRect.left) / stageRect.width) * 100;
  const py = ((clientY - stageRect.top) / stageRect.height) * 100;
  const minW = Math.max(10, (DP_MIN_SIZE_PX / stageRect.width) * 100);
  const minH = Math.max(10, (DP_MIN_SIZE_PX / stageRect.height) * 100);
  const corner = dpEditing.corner || "se";
  const ax = corner === "nw" || corner === "sw" ? l.x + l.w : l.x; // 固定边（锚点）x
  const ay = corner === "nw" || corner === "ne" ? l.y + l.h : l.y; // 固定边（锚点）y

  if (corner === "nw" || corner === "sw") {
    const newX = clampNum(Math.min(px, ax - minW), 0, Math.max(0, ax));
    l.x = newX;
    l.w = ax - newX;
  } else {
    l.w = clampNum(px - l.x, minW, 100 - l.x);
  }
  if (corner === "nw" || corner === "ne") {
    const newY = clampNum(Math.min(py, ay - minH), 0, Math.max(0, ay));
    l.y = newY;
    l.h = ay - newY;
  } else {
    l.h = clampNum(py - l.y, minH, 100 - l.y);
  }
  dpApplyLayout();
}

function dpShowEditBar(show) {
  if (!dpEditBar) return;
  dpEditBar.classList.toggle("on", show);
}

function dpBuildEditBar() {
  if (!dpStageEl || dpEditBar) return;
  const bar = document.createElement("div");
  bar.className = "dp-edit-bar";

  const hint = document.createElement("span");
  hint.className = "dp-edit-hint";
  hint.textContent = t("dpEditHint");

  const channelBtn = document.createElement("button");
  channelBtn.type = "button";
  channelBtn.textContent = t("dpChannel");
  channelBtn.addEventListener("click", () => {
    if (dpEditing) dpOpenMenu(dpEditing.index, null, true);
  });

  const layerBtn = document.createElement("button");
  layerBtn.type = "button";
  layerBtn.textContent = t("dpLayer");
  layerBtn.addEventListener("click", () => {
    if (dpEditing) dpOpenMenu(dpEditing.index, null, true);
  });

  const doneBtn = document.createElement("button");
  doneBtn.type = "button";
  doneBtn.className = "primary";
  doneBtn.textContent = t("dpDone");
  doneBtn.addEventListener("click", () => cancelDpEdit());

  bar.append(hint, channelBtn, layerBtn, doneBtn);
  dpStageEl.appendChild(bar);
  dpEditBar = bar;
}

/* ---------- 通道 / 层级菜单（桌面右键 / iPad 长按工具栏） ---------- */
function dpOpenMenu(i, pos, fromBar = false) {
  closeDpMenu();
  const rowIdx = DP_PAD_ROWS[i];
  const kit = kits[currentKit];
  const channels = getAllChannelsForKit(kit);
  const currentKey = getActiveChannel(rowIdx).key;
  const maxLayer = Math.max(1, getMaxLayer(rowIdx));
  const curLayer = Math.max(1, Math.min(dpPadLayers[i], maxLayer));

  const menu = document.createElement("div");
  menu.className = "dp-menu";
  menu.dataset.dp = String(i);

  const head = document.createElement("div");
  head.className = "dp-menu-head";
  head.textContent = `${t("keyMapPad", { n: i + 1 })} · ${channelDisplayName(getActiveChannel(rowIdx))}`;
  menu.appendChild(head);

  const chanTitle = document.createElement("div");
  chanTitle.className = "dp-menu-section-title";
  chanTitle.textContent = t("dpMenuChannelSection");
  menu.appendChild(chanTitle);

  channels.forEach((channel) => {
    const opt = document.createElement("button");
    opt.type = "button";
    opt.className = "dp-menu-opt";
    opt.textContent = channelDisplayName(channel);
    opt.setAttribute("aria-selected", String(channel.key === currentKey));
    opt.addEventListener("click", async () => {
      if (channel.key !== currentKey) {
        await selectChannel(rowIdx, channel.key);
        dpPadLayers[i] = Math.min(dpPadLayers[i], Math.max(1, getMaxLayer(rowIdx)));
        dpRefreshPads();
      }
      closeDpMenu();
    });
    menu.appendChild(opt);
  });

  if (maxLayer > 1) {
    const layerTitle = document.createElement("div");
    layerTitle.className = "dp-menu-section-title";
    layerTitle.textContent = t("dpMenuLayerSection");
    menu.appendChild(layerTitle);
    for (let L = 1; L <= maxLayer; L++) {
      const opt = document.createElement("button");
      opt.type = "button";
      opt.className = "dp-menu-opt";
      opt.setAttribute("aria-selected", String(L === curLayer));
      const num = document.createElement("span");
      num.className = "dp-layer-num";
      num.textContent = String(L);
      opt.appendChild(num);
      opt.appendChild(document.createTextNode(`${t("dpLayer")} ${L}`));
      opt.addEventListener("click", () => {
        dpPadLayers[i] = L;
        dpRefreshPads();
        closeDpMenu();
      });
      menu.appendChild(opt);
    }
  }

  document.body.appendChild(menu);
  dpMenu = menu;

  // 定位：右键菜单跟随光标；编辑栏入口贴在 pad 上方
  const vv = window.visualViewport;
  const vvLeft = vv ? vv.offsetLeft : 0;
  const vvTop = vv ? vv.offsetTop : 0;
  const vpW = vv ? vv.width : window.innerWidth;
  const vpH = vv ? vv.height : window.innerHeight;
  requestAnimationFrame(() => {
    const mw = menu.offsetWidth;
    const mh = menu.offsetHeight;
    let left, top;
    if (pos) {
      left = clampNum(pos.x, 8, Math.max(8, vpW - mw - 8));
      top = clampNum(pos.y, 8, Math.max(8, vpH - mh - 8));
    } else {
      const rect = dpPadEls[i] ? dpPadEls[i].getBoundingClientRect() : null;
      if (rect && rect.width > 0) {
        left = clampNum(rect.left + rect.width / 2 - mw / 2, 8, Math.max(8, vpW - mw - 8));
        top = clampNum(rect.top - mh - 8, 8, Math.max(8, vpH - mh - 8));
      } else {
        left = 12;
        top = 12;
      }
    }
    menu.style.left = left + vvLeft + "px";
    menu.style.top = top + vvTop + "px";
  });

  setTimeout(() => {
    document.addEventListener("click", dpOutsideMenuClick, { once: true });
    document.addEventListener("keydown", dpMenuKeydown);
  }, 0);
}

function dpOutsideMenuClick(e) {
  if (dpMenu && !dpMenu.contains(e.target)) closeDpMenu();
}

function dpMenuKeydown(e) {
  if (e.key === "Escape") {
    e.preventDefault();
    closeDpMenu();
  }
}

function closeDpMenu() {
  if (dpMenu) {
    dpMenu.remove();
    dpMenu = null;
  }
  document.removeEventListener("keydown", dpMenuKeydown);
}

/* ---------- 键位映射弹窗 ---------- */
function dpBuildKeymapModal() {
  if (dpKeymapModal) return;
  const modal = document.createElement("div");
  modal.className = "keymap-modal";
  modal.hidden = true;
  modal.innerHTML = `
    <div class="keymap-backdrop"></div>
    <div class="keymap-panel" role="dialog" aria-modal="true" aria-labelledby="keymapTitle">
      <h3 id="keymapTitle"></h3>
      <p class="keymap-hint"></p>
      <div class="keymap-rows"></div>
      <div class="keymap-actions">
        <button type="button" class="dp-pill keymap-reset"></button>
        <button type="button" class="dp-pill primary keymap-close"></button>
      </div>
    </div>`;
  document.body.appendChild(modal);
  dpKeymapModal = modal;

  modal.querySelector("#keymapTitle").textContent = t("keyMapTitle");
  modal.querySelector(".keymap-hint").textContent = t("keyMapHint");
  const resetBtn = modal.querySelector(".keymap-reset");
  resetBtn.textContent = t("keyMapReset");
  resetBtn.addEventListener("click", () => {
    dpKeyMap = [...DP_DEFAULT_KEYS];
    dpSaveKeyMap();
    dpRenderKeymapRows();
    dpRefreshPads();
  });
  const closeBtn = modal.querySelector(".keymap-close");
  closeBtn.textContent = t("keyMapDone");
  closeBtn.addEventListener("click", () => dpCloseKeymap());
  modal.querySelector(".keymap-backdrop").addEventListener("click", () => dpCloseKeymap());
}

function dpRenderKeymapRows() {
  if (!dpKeymapModal) return;
  const rowsEl = dpKeymapModal.querySelector(".keymap-rows");
  rowsEl.innerHTML = "";
  dpKeymapRows = [];
  for (let i = 0; i < DP_COUNT; i++) {
    const rowIdx = DP_PAD_ROWS[i];
    const row = document.createElement("div");
    row.className = "keymap-row";
    const name = document.createElement("span");
    name.className = "keymap-row-name";
    const nameStrong = document.createElement("span");
    nameStrong.textContent = t("keyMapPad", { n: i + 1 });
    const small = document.createElement("small");
    small.textContent = channelDisplayName(getActiveChannel(rowIdx));
    name.append(nameStrong, small);
    const keyBtn = document.createElement("button");
    keyBtn.type = "button";
    keyBtn.className = "keymap-key";
    keyBtn.textContent = (dpKeyMap[i] || "·").toUpperCase();
    keyBtn.addEventListener("click", () => dpStartKeyCapture(i, row));
    row.append(name, keyBtn);
    rowsEl.appendChild(row);
    dpKeymapRows.push({ row, keyBtn, index: i, small });
  }
}

function dpOpenKeymap() {
  dpBuildKeymapModal();
  dpRenderKeymapRows();
  dpKeymapModal.hidden = false;
  document.addEventListener("keydown", dpKeymapModalKeydown);
}

function dpCloseKeymap() {
  dpStopKeyCapture();
  if (dpKeymapModal) dpKeymapModal.hidden = true;
  document.removeEventListener("keydown", dpKeymapModalKeydown);
}

function dpKeymapModalKeydown(e) {
  if (dpListeningKey >= 0) return; // 交由按键捕获处理
  if (e.key === "Escape") {
    e.preventDefault();
    dpCloseKeymap();
  }
}

function dpStartKeyCapture(i, row) {
  if (dpListeningKey >= 0) return;
  dpListeningKey = i;
  dpKeymapRows.forEach((r) => r.row.classList.toggle("listening", r.index === i));
  document.addEventListener("keydown", dpKeyCaptureKeydown);
}

function dpStopKeyCapture() {
  dpListeningKey = -1;
  // 只移除 listening；conflict 提示由调用方保留一段时间后整体重绘清除
  dpKeymapRows.forEach((r) => r.row.classList.remove("listening"));
  document.removeEventListener("keydown", dpKeyCaptureKeydown);
}

function dpKeyCaptureKeydown(e) {
  if (dpListeningKey < 0) return;
  const i = dpListeningKey;
  if (e.key === "Escape") {
    e.preventDefault();
    dpStopKeyCapture();
    return;
  }
  let key = e.key;
  if (key.length !== 1 || key === " ") return; // 仅接受单个可打印字符
  key = key.toLowerCase();
  const conflictIdx = dpKeyMap.findIndex((k, idx) => k === key && idx !== i);
  if (conflictIdx >= 0) {
    const r = dpKeymapRows.find((r) => r.index === i);
    if (r) {
      r.row.classList.add("conflict");
      r.small.textContent = t("keyMapConflict");
      r.small.classList.add("conflict-msg");
      setTimeout(() => dpRenderKeymapRows(), 1100);
    }
    dpStopKeyCapture();
    return;
  }
  e.preventDefault();
  dpKeyMap[i] = key;
  dpSaveKeyMap();
  dpStopKeyCapture();
  dpRenderKeymapRows();
  dpRefreshPads();
}

/* ---------- 命中发声 + aura 光效 + 性能/loop 记录 ---------- */
function dpHitPad(i) {
  const el = dpPadEls[i];
  if (!el) return;
  if (dpEditing && dpEditing.index === i) return;
  ensureAudio().then(() => {
    const rowIdx = DP_PAD_ROWS[i];
    const channel = getActiveChannel(rowIdx);
    const maxLayer = Math.max(1, getMaxLayer(rowIdx));
    const layer = Math.max(1, Math.min(dpPadLayers[i], maxLayer));
    playInstrument(instruments[rowIdx], null, layer, channel.key);

    // 实时量化：loop 录制走原始时间戳 + 自动测速；普通打击写入性能缓冲
    dpRecordHitToGrid(rowIdx, i, maxLayer);

    // 按压 + 变白 + 描边光晕 + aura 扩散（重新触发时重置动画）
    el.classList.remove("hit");
    void el.offsetWidth;
    el.classList.add("hit");
    if (dpHitTimeouts[i]) clearTimeout(dpHitTimeouts[i]);
    dpHitTimeouts[i] = setTimeout(() => {
      el.classList.remove("hit");
      if (lightingScheme === "aura") {
        refreshSelectedCenters();
        scheduleRevealUpdate();
      }
    }, 450);

    if (lightingScheme === "aura") {
      refreshSelectedCenters();
      scheduleRevealUpdate();
    }
    if (navigator.vibrate) {
      try { navigator.vibrate(10); } catch (e) {}
    }
  });
}

// 量化当前命中到时间轴步进。
// 播放中：以音序网格时间轴为准（合并时间线下 0..63）；
// 停止时：以第一次命中为第 0 步起算虚拟节拍时钟，自由打击也能被记录。
function dpQuantizeStep() {
  if (audioCtx && isPlaying && dpStepEpoch != null) {
    const stepDur = 60 / bpm / 4;
    const frac = (audioCtx.currentTime - dpStepEpoch) / stepDur;
    const k = Math.round(frac);
    if (mergedTimeline) {
      // 在 [起点, 终点] 范围内量化（循环长度 = 终点 - 起点 + 1）
      const len = Math.max(1, dpLoopMarker - dpStartMarker + 1);
      const local = (((currentStep - dpStartMarker) + k) % len + len) % len;
      return dpStartMarker + local;
    }
    return ((currentStep + k) % STEPS + STEPS) % STEPS;
  }
  // 停止状态：虚拟时钟
  const stepDurMs = 60000 / bpm / 4;
  if (dpPerfStart == null) {
    dpPerfStart = performance.now();
    return 0;
  }
  const elapsed = performance.now() - dpPerfStart;
  return Math.min(DP_TOTAL_STEPS - 1, Math.round(elapsed / stepDurMs));
}

// 写入性能缓冲 / 进行中的 loop 层。
// loop 录制：点击 loop 只是预备，首次敲击才初始化计时（第一声 = 第 0 步），
// 原始时间戳记录 + 当前 bpm 实时量化写入音序网格；自动测速改变 bpm 时整体重新量化。
function dpRecordHitToGrid(rowIdx, padIndex, maxLayer) {
  if (dpLoopRecording) {
    const now = performance.now();
    if (!dpLoopCurrent) {
      // 首次敲击：虚拟时钟从此开始，避免预备期间的停顿把鼓点推到末尾
      dpPerfStart = now;
      dpLoopCurrent = {
        grid: dpEmptyGrid(),
        rawHits: [],
        touched: new Set(),
        startT: now,
        virtual: !isPlaying,
        lastLocal: -1,
        length: STEPS,
      };
    }
    dpLoopCurrent.rawHits.push({ row: rowIdx, t: now, step: isPlaying ? dpQuantizeStep() : null });
    dpQuantizeLoopCurrent(); // 用当前 bpm 量化原始时间，写入网格 + loop 层
    // 性能缓冲（保存到节奏的数据源）记录本次命中的量化步
    const lastHit = dpLoopCurrent.rawHits[dpLoopCurrent.rawHits.length - 1];
    if (lastHit && lastHit.qStep != null) {
      dpPerformance[rowIdx][lastHit.qStep] = Math.min(maxLayer, (dpPerformance[rowIdx][lastHit.qStep] || 0) + 1);
    }
    dpFeedTempo(padIndex, now); // 自动测速（可能改 bpm → 内部重新量化）
    return;
  }
  // 非 loop 录制：性能缓冲（保存到节奏的数据源）
  const q = dpQuantizeStep();
  if (q != null) dpPerformance[rowIdx][q] = Math.min(maxLayer, (dpPerformance[rowIdx][q] || 0) + 1);
}

// 把当前录制的原始时间戳按 bpm 量化成步进，重建 loop 层网格并实时写入音序网格。
// 每次调用先清掉本层先前写入的格子，避免重复叠加。
function dpQuantizeLoopCurrent() {
  const cur = dpLoopCurrent;
  if (!cur) return;
  cur.touched.forEach((key) => {
    const [b, r, c] = key.split(":").map(Number);
    bankStates[b][r][c] = 0;
  });
  cur.touched = new Set();
  cur.grid = dpEmptyGrid();
  cur.lastLocal = -1;
  const stepDurMs = 60000 / bpm / 4;
  cur.rawHits.forEach((hit) => {
    let step;
    if (cur.virtual) {
      step = Math.round((hit.t - cur.startT) / stepDurMs);
      step = ((step % DP_TOTAL_STEPS) + DP_TOTAL_STEPS) % DP_TOTAL_STEPS;
    } else {
      step = hit.step;
    }
    const local = ((step % DP_TOTAL_STEPS) + DP_TOTAL_STEPS) % DP_TOTAL_STEPS;
    const row = hit.row;
    const maxLayer = Math.max(1, getMaxLayer(row));
    cur.grid[row][local] = Math.min(maxLayer, (cur.grid[row][local] || 0) + 1);
    hit.qStep = step;
    if (local > cur.lastLocal) cur.lastLocal = local;
    const bank = mergedTimeline ? Math.floor(step / STEPS) : currentBank;
    const col = step % STEPS;
    const v = bankStates[bank][row][col] || 0;
    bankStates[bank][row][col] = Math.min(maxLayer, v + 1);
    cur.touched.add(bank + ":" + row + ":" + col);
    if (pads[row] && pads[row][step]) {
      updatePadVisuals(pads[row][step], bankStates[bank][row][col], maxLayer);
    }
  });
  dpRefreshTimelineLength();
}

// 自动测速：同一 pad 连续稳定敲击（≥3 次、偏差 <15%）→ 以此设定 BPM（视为拍）。
// 播放中（叠层录制）以传输 BPM 为准，不自动测速。
function dpFeedTempo(padIndex, now) {
  if (isPlaying) return;
  const prev = dpTapTimes[padIndex];
  dpTapTimes[padIndex] = now;
  if (prev == null) return;
  const interval = now - prev;
  if (interval < 150 || interval > 2000) {
    dpTapIntervals[padIndex] = [];
    return;
  }
  if (!dpTapIntervals[padIndex]) dpTapIntervals[padIndex] = [];
  const arr = dpTapIntervals[padIndex];
  arr.push(interval);
  if (arr.length > 8) arr.shift();
  if (arr.length >= 3) {
    const avg = arr.reduce((a, b) => a + b, 0) / arr.length;
    const maxDev = Math.max(...arr.map((i) => Math.abs(i - avg))) / avg;
    if (maxDev < 0.15) {
      const detected = Math.round(60000 / avg);
      if (detected >= 40 && detected <= 220 && Math.abs(detected - bpm) > 8) {
        setBpm(detected);
        dpQuantizeLoopCurrent(); // BPM 变化 → 用新网格重新量化已录内容
      }
    }
  }
}

function dpPerformanceEmpty() {
  return dpPerformance.every((row) => row.every((v) => v <= 0));
}

/* ---------- 播放闪烁（loop 自动播放 / 网格回放：只闪 pad 上的小圆点） ---------- */
function dpUpdateSoundingPads(step) {
  if (!dpPadModeActive) return;
  // 合并时间线：把当前步映射到 [起点, 终点] 范围内（越界则回绕）
  let s;
  if (mergedTimeline) {
    const len = Math.max(1, dpLoopMarker - dpStartMarker + 1);
    s = dpStartMarker + ((((step - dpStartMarker) % len) + len) % len);
  } else {
    s = step % STEPS;
  }
  const soundingRows = new Set();
  // 音序网格当前步有声音的行
  if (mergedTimeline) {
    const bank = Math.floor(s / STEPS);
    const col = s % STEPS;
    bankStates[bank].forEach((row, r) => {
      if (row[col] > 0) soundingRows.add(r);
    });
  } else {
    bankStates[currentBank].forEach((row, r) => {
      if (row[s] > 0) soundingRows.add(r);
    });
  }
  // loop 层当前步有声音的行
  dpLoopLayers.forEach((layer) => {
    const ls = s % layer.length;
    layer.grid.forEach((row, r) => {
      if (row[ls] > 0) soundingRows.add(r);
    });
  });

  // 播放时只让 pad 上的层级小圆点闪动，不给整个 pad 加效果
  dpPadEls.forEach((el, i) => {
    const on = soundingRows.has(DP_PAD_ROWS[i]);
    el.classList.remove("sounding");
    if (on) {
      void el.offsetWidth; // 重置小圆点闪动动画，保证连续步进每步都闪
      el.classList.add("sounding");
    }
  });
}

// 合并时间线：横向滚动音序网格，让当前播放列保持在可视区域
function dpScrollStepIntoView(step) {
  const seq = dpSeqScroll;
  const padEl = pads[0] && pads[0][step];
  if (!seq || !padEl) return;
  const target = Math.max(0, padEl.offsetLeft - seq.clientWidth / 2 + padEl.clientWidth / 2);
  seq.scrollLeft = target;
  // 直接赋值 scrollLeft 不会触发 scroll 事件，手动同步底部圆点行
  if (mergedTimeline && dpDotsScroll) dpDotsScroll.scrollLeft = target;
}

// 合并时间线：强制 dotsScroll 宽度 = seq-scroll 宽度，dotsGrid 宽度 = seq-scroll 内容宽度，
// 使二者可滚动范围一致、圆点与 pad 列对齐滚动。
// seq-scroll 内容宽度包含 seq-grid + glowCanvas 等，所以用 scrollWidth 而非固定计算值。
// 用 rAF 等待 buildSequencer 后的布局完成；窗口缩放时也需重新同步。
function dpSyncDotsScrollWidth() {
  if (!mergedTimeline) return;
  requestAnimationFrame(() => {
    if (!mergedTimeline || !dpDotsScroll || !dpSeqScroll) return;
    const clientW = dpSeqScroll.clientWidth;
    const contentW = dpSeqScroll.scrollWidth;
    if (clientW > 0) dpDotsScroll.style.width = clientW + "px";
    const grid = dpDotsScroll.querySelector(".merged-dots-grid");
    if (grid && contentW > 0) grid.style.width = contentW + "px";
    // 同步当前滚动位置
    dpDotsScroll.scrollLeft = dpSeqScroll.scrollLeft;
  });
}

/* ---------- 合并时间线：ABCD 合成一条完整时间线 ---------- */
// 布局：内容列；末尾空白列由底部 +/- 按钮手动增减（不再自动保留 8 列）。
// 循环起点（绿色）默认在第 0 列；循环终点（黄色）默认落在最后一个有内容的列，
// 播放到终点后回绕到起点；用户可点击底部圆点自行设置起点/终点。
// reset=true 时按当前内容重置长度与默认标记（切换节奏/模式/初始化时使用）；
// 否则只增不减，保留用户手动添加的末尾空白列。
function dpRefreshTimelineLength(reset = false) {
  let maxStep = -1;
  for (let b = 0; b < BANKS; b++) {
    bankStates[b].forEach((row) => {
      row.forEach((v, c) => {
        if (v > 0) maxStep = Math.max(maxStep, b * STEPS + c);
      });
    });
  }
  dpContentEnd = maxStep;
  if (reset) dpMarkerManual = false;
  if (!dpMarkerManual) {
    dpStartMarker = 0;
    dpLoopMarker = Math.max(15, Math.max(0, maxStep)); // 至少一整小节，保证循环拍感完整
  }
  const minNeeded = Math.max(dpContentEnd, dpLoopMarker, dpStartMarker, -1) + 1;
  if (reset) {
    dpCurrentTimelineLen = Math.max(STEPS, minNeeded);
  } else {
    dpCurrentTimelineLen = Math.max(dpCurrentTimelineLen, minNeeded, STEPS);
  }
}

// 读取/写入全局列（0..63）的内容
function dpGetGlobal(rowIdx, g) {
  const b = Math.floor(g / STEPS);
  const c = g % STEPS;
  return b < BANKS ? bankStates[b][rowIdx][c] : 0;
}
function dpSetGlobal(rowIdx, g, val) {
  const b = Math.floor(g / STEPS);
  const c = g % STEPS;
  if (b < BANKS) bankStates[b][rowIdx][c] = val;
}

// 合并时间线：内容编辑后确保网格长度足够（始终保留 8 列空白）
function dpEnsureTimelineSize() {
  if (!mergedTimeline) return;
  dpRefreshTimelineLength();
  if (pads.length && pads[0].length !== dpCurrentTimelineLen) {
    buildSequencer(dpCurrentTimelineLen);
    buildBeatMarkers();
    syncDomToBank();
    updatePlayhead(currentStep);
  }
}

// 用户点击底部圆点：设置循环起点（绿）/终点（黄）。
// 规则：起点永远在终点之前。
//   - 点击当前起点：无变化。
//   - 点击起点之后的列：该列变为终点（黄），起点不变。
//   - 点击起点之前的列：该列变为新起点（绿），原起点变为终点（黄）。
function dpSetLoopPoint(k) {
  if (!mergedTimeline) return;
  k = Math.max(0, Math.min(dpCurrentTimelineLen - 1, k));
  if (k === dpStartMarker) return; // 点击起点本身：无变化
  if (k > dpStartMarker) {
    dpLoopMarker = k; // 起点之后 → 终点（黄）
  } else {
    dpLoopMarker = dpStartMarker; // 起点之前 → 新起点（绿），原起点变终点（黄）
    dpStartMarker = k;
  }
  dpMarkerManual = true;
  dpApplyMarkerClasses();
}

// 把当前起点/终点的 class 同步到底部圆点（构建后/点击后调用）
function dpApplyMarkerClasses() {
  beatMarkerEls.forEach((marker) => {
    const s = parseInt(marker.dataset.step, 10);
    marker.classList.toggle("start-marker", s === dpStartMarker);
    marker.classList.toggle("loop-marker", s === dpLoopMarker);
  });
}

// 在末尾增加一列空白（底部 + 按钮）：仅扩展网格长度，不动现有内容与标记
function dpAddColumnEnd() {
  if (!mergedTimeline) return;
  if (dpCurrentTimelineLen >= DP_TOTAL_STEPS) return;
  dpCurrentTimelineLen += 1;
  buildSequencer(dpCurrentTimelineLen);
  buildBeatMarkers();
  syncDomToBank();
  updatePlayhead(currentStep);
}

// 删除最后一列（底部 - 按钮）：仅当末列为空白且长度 > 16 时允许；
// 若终点恰在末列，则终点前移到新末列（不低于起点）。
function dpDeleteColumnEnd() {
  if (!mergedTimeline) return;
  if (dpCurrentTimelineLen <= STEPS) return; // 至少保留一整小节
  const lastG = dpCurrentTimelineLen - 1;
  for (let r = 0; r < instruments.length; r++) {
    if (dpGetGlobal(r, lastG) > 0) return; // 末列有内容，不能删
  }
  dpCurrentTimelineLen -= 1;
  if (dpLoopMarker >= dpCurrentTimelineLen) {
    dpLoopMarker = Math.max(dpStartMarker, dpCurrentTimelineLen - 1);
  }
  buildSequencer(dpCurrentTimelineLen);
  buildBeatMarkers();
  syncDomToBank();
  updatePlayhead(currentStep);
}

// 在第一列前插入一列空白：所有内容右移一列，便于在最早敲击前补鼓点
function dpInsertColumnFront() {
  if (!mergedTimeline) return;
  const maxG = Math.min(DP_TOTAL_STEPS - 1, dpCurrentTimelineLen);
  for (let rowIdx = 0; rowIdx < instruments.length; rowIdx++) {
    for (let g = maxG; g >= 0; g--) {
      dpSetGlobal(rowIdx, g + 1, dpGetGlobal(rowIdx, g));
    }
    dpSetGlobal(rowIdx, 0, 0);
  }
  dpStartMarker += 1; // 内容整体右移，起点跟随
  dpLoopMarker += 1; // 终点跟随
  dpRefreshTimelineLength();
  buildSequencer(dpCurrentTimelineLen);
  buildBeatMarkers();
  syncDomToBank();
  updatePlayhead(currentStep);
}

// 删除第一列（前置插入的逆操作）：所有内容左移一列，第 0 列丢弃
function dpDeleteColumnFront() {
  if (!mergedTimeline) return;
  const maxG = Math.min(DP_TOTAL_STEPS - 1, dpCurrentTimelineLen);
  for (let rowIdx = 0; rowIdx < instruments.length; rowIdx++) {
    for (let g = 0; g < maxG; g++) {
      dpSetGlobal(rowIdx, g, dpGetGlobal(rowIdx, g + 1));
    }
    dpSetGlobal(rowIdx, maxG, 0);
  }
  dpStartMarker = Math.max(0, dpStartMarker - 1); // 内容整体左移，起点跟随
  dpLoopMarker = Math.max(0, dpLoopMarker - 1); // 终点跟随
  if (dpLoopMarker < dpStartMarker) dpLoopMarker = dpStartMarker; // 终点不低于起点
  dpRefreshTimelineLength();
  buildSequencer(dpCurrentTimelineLen);
  buildBeatMarkers();
  syncDomToBank();
  updatePlayhead(currentStep);
}

function dpSetMerged(on) {
  if (mergedTimeline === on) return;
  mergedTimeline = on;
  appEl.classList.toggle("merged", on);
  bankTabs.querySelectorAll(".bank-btn").forEach((b) => {
    const isMerge = b.dataset.bank === "merge";
    if (isMerge) {
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    } else {
      b.classList.toggle("active", false);
    }
  });
  // 切换时先停止播放，避免跨模式的时间轴状态错乱
  if (isPlaying) stop();
  lastDrawnStep = -1;
  prevStep = -1;
  if (mergedTimeline) {
    dpRefreshTimelineLength(true); // 切换模式时按当前内容重置长度与默认起点/终点
    currentStep = dpStartMarker; // 未播放时定位到起点
  } else {
    currentStep = 0;
  }
  buildSequencer(mergedTimeline ? dpCurrentTimelineLen : STEPS);
  buildBeatMarkers();
  if (!on) setBank(0);
  syncDomToBank();
  updateVisualization();
  updatePlayhead(currentStep);
  updateAppHeight();
  if (lightingScheme === "aura") {
    refreshRevealEls();
    refreshSelectedCenters();
    scheduleRevealUpdate();
  }
  dpRefreshPads();
}

/* ---------- 保存到节奏：把打击性能写入音序网格并保存为预设节奏 ---------- */
function dpWritePerformanceToBanks() {
  // 把性能缓冲（自上次保存以来的所有打击）合并进当前网格（含 loop 已写入的内容），
  // 不覆盖已有鼓点，叠加封顶到通道最大层级
  for (let g = 0; g < DP_TOTAL_STEPS; g++) {
    const bank = mergedTimeline ? Math.floor(g / STEPS) : 0;
    const col = g % STEPS;
    for (let r = 0; r < instruments.length; r++) {
      const v = dpPerformance[r][g];
      if (v > 0) {
        const cur = bankStates[bank][r][col] || 0;
        bankStates[bank][r][col] = Math.min(getMaxLayer(r), cur + v);
      }
    }
  }
}

async function dpSaveToRhythm() {
  if (dpPerformanceEmpty()) {
    await openDialogModal({
      title: t("tip"),
      message: t("saveEmpty"),
      type: "alert",
      confirmText: t("ok"),
    });
    return;
  }
  dpWritePerformanceToBanks();
  syncDomToBank();
  updateVisualization();
  const defaultName = isCustomRhythm(currentRhythm) ? currentRhythm : getUniqueCustomName();
  const name = await openDialogModal({
    title: t("saveRhythm"),
    type: "prompt",
    defaultValue: defaultName,
    confirmText: t("save"),
    cancelText: t("cancel"),
  });
  if (name === null) return;
  const trimmed = name.trim();
  if (!trimmed) return;
  if (isBuiltInRhythm(trimmed)) {
    await openDialogModal({
      title: t("tip"),
      message: t("rhythmNameExists"),
      type: "alert",
      confirmText: t("ok"),
    });
    return;
  }
  if (isCustomRhythm(trimmed) && trimmed !== currentRhythm) {
    const overwrite = await openDialogModal({
      title: t("saveRhythm"),
      message: t("overwriteConfirm"),
      type: "confirm",
      confirmText: t("save"),
      cancelText: t("cancel"),
    });
    if (!overwrite) return;
  }
  await saveCurrentRhythm(trimmed);
  // 保存成功：清空性能缓冲，回到音序视图，直接在网格上二次编辑新建的节奏
  dpPerformance = dpEmptyGrid();
  dpPerfStart = null;
  dpRefreshTimelineLength(true);
  dpSetMode(false);
}

/* ---------- Loop：分层叠加录制 ---------- */
// 点击 loop：预备录制（不开始计时、不自动播放）——首次敲击才正式开录，
// 第一声 = 第 0 步，避免预备期间的停顿把鼓点堆到时间线末尾。
// 再次点击：停止录制（也不自动播放）；第三次点击：开始播放已有 loop 并叠加录制新层。
// 录制中的每一次打击都会实时写入音序网格，切换到音序模式即可二次编辑。
function dpStartLoopRecord() {
  if (dpLoopRecording) return;
  if (dpLoopLayers.length >= 8) {
    openDialogModal({
      title: t("tip"),
      message: t("loopMax"),
      type: "alert",
      confirmText: t("ok"),
    });
    return;
  }
  // 有 loop 记录时，整条打击时间线以合并模式呈现
  if (!mergedTimeline) dpSetMerged(true);
  dpLoopRecording = true;
  dpLoopCurrent = null; // 首次敲击时初始化
  dpPerfStart = null;
  dpTapTimes = {};
  dpTapIntervals = {};
  dpShowLoopHint();
  dpUpdateLoopUI();
  if (lightingScheme === "aura") {
    refreshSelectedCenters();
    scheduleRevealUpdate();
  }
}

function dpStopLoopRecord() {
  if (!dpLoopRecording) return;
  if (dpLoopCurrent) {
    // 用最终 BPM 统一量化，确保鼓点与用户实际打击速度一致
    dpQuantizeLoopCurrent();
    const span = dpLoopCurrent.lastLocal >= 0 ? dpLoopCurrent.lastLocal + 1 : 0;
    dpLoopCurrent.length = Math.min(DP_TOTAL_STEPS, Math.max(STEPS, Math.ceil(span / STEPS) * STEPS));
    dpLoopLayers.push(dpLoopCurrent);
  }
  dpLoopCurrent = null;
  dpLoopRecording = false;
  dpTapTimes = {};
  dpTapIntervals = {};
  dpRefreshTimelineLength();
  dpEnsureTimelineSize(); // 时间线增长时补齐网格列数与圆点
  dpUpdateLoopUI();
  if (lightingScheme === "aura") {
    refreshSelectedCenters();
    scheduleRevealUpdate();
  }
}

// 预备录制时的提示：先敲底鼓定 BPM（或用 TAP 按钮）
let dpHintTimer = null;
function dpShowLoopHint() {
  const hint = document.getElementById("dpLoopHint");
  if (!hint) return;
  hint.textContent = t("loopBpmHint");
  hint.classList.add("show");
  clearTimeout(dpHintTimer);
  dpHintTimer = setTimeout(() => hint.classList.remove("show"), 4500);
}

// TAP 按钮：连续点击设定 BPM（点击间隔视为一拍）
let dpTapBtnTimes = [];
function dpTapTempo() {
  const now = performance.now();
  dpTapBtnTimes.push(now);
  if (dpTapBtnTimes.length > 8) dpTapBtnTimes.shift();
  if (dpTapBtnTimes.length >= 2) {
    let sum = 0;
    for (let i = 1; i < dpTapBtnTimes.length; i++) sum += dpTapBtnTimes[i] - dpTapBtnTimes[i - 1];
    const avg = sum / (dpTapBtnTimes.length - 1);
    const detected = Math.round(60000 / avg);
    if (detected >= 40 && detected <= 220) setBpm(detected);
  }
}

function dpClearLoops() {
  dpLoopLayers = [];
  dpLoopCurrent = null;
  dpLoopRecording = false;
  dpUpdateLoopUI();
}

function dpUpdateLoopUI() {
  if (!dpLoopBtn) return;
  dpLoopBtn.classList.toggle("recording", dpLoopRecording);
  dpLoopBtn.setAttribute("aria-pressed", String(dpLoopRecording));
  const label = dpLoopBtn.querySelector("span[data-i18n]");
  if (label) label.textContent = dpLoopRecording ? t("loopRecording") : t("loop");
  const badge = dpLoopBtn.querySelector(".dp-loop-count");
  if (badge) {
    badge.textContent = dpLoopLayers.length ? String(dpLoopLayers.length) : "";
    badge.style.display = dpLoopLayers.length ? "" : "none";
  }
  if (dpLoopClearBtn) dpLoopClearBtn.hidden = !dpLoopLayers.length;
}

/* ---------- 步进指示点 ---------- */
function dpBuildStepDots() {
  if (!dpStepDotsEl) return;
  dpStepDotsEl.innerHTML = "";
  for (let i = 0; i < STEPS; i++) {
    const dot = document.createElement("i");
    if (i % 4 === 0) dot.className = "beat";
    dpStepDotsEl.appendChild(dot);
  }
}

function updateDpStepDots(step) {
  if (!dpStepDotsEl || dpStepDotsEl.children.length !== STEPS) return;
  const s = ((step % STEPS) + STEPS) % STEPS; // 合并时间线下显示当前小节内位置
  for (let i = 0; i < STEPS; i++) {
    dpStepDotsEl.children[i].classList.toggle("on", i === s);
  }
}

/* ---------- 模式切换 ---------- */
function dpSetMode(active) {
  if (dpPadModeActive === active) return;
  dpPadModeActive = active;
  appEl.classList.toggle("pad-mode-active", active);
  if (modeSwitchEl) {
    modeSwitchEl.querySelectorAll(".mode-btn").forEach((b) => {
      const isPad = b.dataset.mode === "pad";
      const on = isPad === active;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });
  }
  if (active) {
    // 进入打击模式 = 新建一个空白节奏：音序视图对应为全部清空的状态。
    // 用户打击的内容进入性能缓冲（跨会话保留，直到「保存到节奏」成功后才清空），
    // 点击保存时命名并创建为新节奏
    currentRhythm = CUSTOM_BLANK_NAME;
    bankStates = Array.from({ length: BANKS }, () => instruments.map(() => Array(STEPS).fill(0)));
    accentSteps = [];
    dpMarkerManual = false; // 空白节奏重置循环起点/终点
    dpStartMarker = 0;
    dpLoopMarker = 0;
    buildBeatMarkers();
    syncDomToBank();
    updateVisualization();
    selectRhythmChip(CUSTOM_BLANK_NAME);
    updateRhythmActions();
  } else {
    closeDpMenu();
    cancelDpEdit();
    dpCloseKeymap();
    if (dpLoopRecording) dpStopLoopRecord(); // 离开打击模式时结束进行中的 loop 录制
    dpPadEls.forEach((el) => el.classList.remove("sounding", "hit"));
    // 有 loop 记录时，默认以整条时间线呈现：长度结束在最后一个有声音的 pad
    if (dpLoopLayers.length > 0) {
      dpRefreshTimelineLength(true);
      if (!mergedTimeline) {
        dpSetMerged(true);
      } else if (pads.length && pads[0].length !== dpCurrentTimelineLen) {
        buildSequencer(dpCurrentTimelineLen);
        syncDomToBank();
        updateVisualization();
        updatePlayhead(currentStep);
      }
    }
  }
  if (lightingScheme === "aura") {
    refreshRevealEls();
    refreshSelectedCenters();
    scheduleRevealUpdate();
  }
  updateAppHeight();
}

if (modeSwitchEl) {
  modeSwitchEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".mode-btn");
    if (!btn) return;
    dpSetMode(btn.dataset.mode === "pad");
  });
}

/* ---------- 工具栏：保存到节奏 / Loop / 键位 ---------- */
if (dpSaveBtn) {
  dpSaveBtn.addEventListener("click", () => dpSaveToRhythm());
}

if (dpLoopBtn) {
  dpLoopBtn.addEventListener("click", () => {
    if (dpLoopRecording) {
      // 暂停 loop：不默认开始播放
      dpStopLoopRecord();
    } else {
      // 再次点击 loop：已有 loop 层时开始播放，并叠加录制新层
      if (dpLoopLayers.length > 0 && !isPlaying) start();
      dpStartLoopRecord();
    }
  });
}

if (dpLoopClearBtn) {
  dpLoopClearBtn.addEventListener("click", () => dpClearLoops());
}

const dpTapBtn = document.getElementById("dpTapBtn");
if (dpTapBtn) {
  dpTapBtn.addEventListener("click", () => dpTapTempo());
}

if (dpKeymapBtn) {
  dpKeymapBtn.addEventListener("click", () => dpOpenKeymap());
}

/* ---------- 键盘映射触发 ---------- */
function dpKeydown(e) {
  if (!dpPadModeActive) return;
  if (e.repeat) return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const target = e.target;
  if (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    (target instanceof HTMLElement && target.isContentEditable)
  ) {
    return;
  }
  if (dpKeymapModal && !dpKeymapModal.hidden) return;
  if (dpListeningKey >= 0) return;
  if (dpMenu) return;
  if (dialogModal && !dialogModal.hidden) return;
  if (clearConfirmModal && !clearConfirmModal.hidden) return;
  let key = e.key;
  if (key.length !== 1) return;
  key = key.toLowerCase();
  const idx = dpKeyMap.indexOf(key);
  if (idx < 0) return;
  e.preventDefault();
  dpHitPad(idx);
}
window.addEventListener("keydown", dpKeydown);

/* ---------- 初始化 ---------- */
if (pointerCoarse) appEl.classList.add("dp-coarse");
dpBuildPads();
dpBuildEditBar();
dpBuildStepDots();
dpUpdateLoopUI();
dpRefreshTimelineLength(true);
// 合并时间线：底部圆点行的横向滚动同步在 buildSequencer 内挂到真实滚动元素 seq-scroll 上
// （scroll 事件不冒泡，挂在 sequencer 父元素上无法捕获子元素的滚动）
if (mergedTimeline) {
  appEl.classList.add("merged");
  bankTabs.querySelectorAll(".bank-btn").forEach((b) => {
    const isMerge = b.dataset.bank === "merge";
    if (isMerge) {
      b.classList.add("active");
      b.setAttribute("aria-pressed", "true");
    } else {
      b.classList.remove("active");
    }
  });
}
