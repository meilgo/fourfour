const STEPS = window.FOURFOUR_PRESETS.STEPS;
const instruments = window.FOURFOUR_PRESETS.instruments;
const BANKS = window.FOURFOUR_PRESETS.BANKS;
const MAX_BANKS = window.FOURFOUR_PRESETS.MAX_BANKS || 8;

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
    bankListLabel: "Banks",
    sequenceLabel: "Order",
    addBank: "Add a bank",
    addSlot: "Add a step to the play order",
    rowLoop: "Loop",
    rowBank: "Bank",
    seqSlotEmpty: "Empty step — click to assign a bank",
    setRepeat: "Set repeat count",
    repeatHint: "How many times to play this bank (1-8)",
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
    // Sample manager
    sampleManager: "Samples & Channels",
    back: "Back",
    smSave: "Save",
    smRevertDefault: "Revert",
    smLibraryTitle: "Sample Library",
    smBuiltinSamples: "Built-in Samples",
    smUploadedSamples: "My Uploads",
    smNewFolder: "New Folder",
    smFolderNamePrompt: "Folder name",
    smRootFolder: "Root",
    smKitEditorTitle: "Kit Editor",
    smKitLabel: "Kit",
    smSelectKit: "Please select a kit to start editing",
    smCleanupLibrary: "Delete Unassigned",
    smNewKit: "New Kit",
    smCloneKit: "Clone Built-in",
    smUploadMain: "Click or drop audio files",
    smUploadHint: "Supports wav / mp3 / ogg / m4a / flac / aif",
    smDone: "Done",
    smNoSamples: "No samples uploaded yet",
    smUnassigned: "Unassigned",
    smPreview: "Preview",
    smMissing: "Missing (re-upload)",
    smRename: "Rename",
    smAddKit: "Add Kit",
    smCloneKit: "Clone Current Kit",
    smKitNamePrompt: "Enter kit name",
    smChannelNamePrompt: "Enter channel name",
    smEditKitName: "Edit Kit Name",
    smRenameKit: "Rename Kit",
    smDeleteKit: "Delete Kit",
    smKitChannelCount: " channels",
    smKitSampleCount: " samples",
    smNoChannelsInKit: "No channels in this kit",
    smSamples: "samples",
    smChannelLayers: "Channel Layers",
    smAddLayer: "Add Layer",
    smAssignSamplesToChannel: "Assign Samples to Channel",
    smAssignToLayer: "Assign to Layer",
    smUnassignedSamples: "Unassigned Samples",
    smLayer: "Layer",
    smDeleteLayerConfirm: "Are you sure you want to delete this layer?",
    smLayerCountUpdated: "Layer count updated",
    smLayerAdded: "Layer added",
    smLayerDeleted: "Layer deleted",
    smSampleAssignedToLayer: "Sample assigned to layer",
    smChannelClonedInKit: "Channel cloned in kit",
    smChannelDeletedFromKit: "Channel deleted from kit",
    smRenameChannel: "Rename Channel",
    smDeleteChannel: "Delete Channel",
    smAssignToChannel: "Assign to Channel",
    smCloneChannel: "Clone Channel",
    smKitNameExists: "Kit name already exists",
    smKitCreated: "Kit created",
    smNoCurrentKit: "No current kit",
    smKitCloned: "Kit cloned",
    smKitRenamed: "Kit renamed",
    smDeleteKitConfirm: "Are you sure you want to delete this kit?",
    smKitDeleted: "Kit deleted",
    smNoKits: "No kits yet",
    smNoKitChannels: "No channels yet",
    smSelectChannel: "Please select a channel",
    smNoUnassignedSamples: "No unassigned samples",
    smSampleAssigned: "Sample assigned",
    smChannelRenamed: "Channel renamed",
    smChannelCloned: "Channel cloned",
    smChannelCreated: "Channel created",
    smDeleteChannelConfirm: "Are you sure you want to delete this channel? Samples in the channel will be unassigned",
    smRenamePlaceholder: "Rename",
    smDelete: "Delete",
    smDeleteConfirm: "Delete this sample?",
    smSaved: "Samples saved to this browser",
    smRemoved: "Sample deleted",
    smDecodeFail: "Could not decode this audio",
    smFileRejected: "Unsupported file type",
    smAssigned: "Assigned to {ch}",
    sampleCategory: "Category",
    smAddChannel: "New Channel",
    smChannelNamePrompt: "Channel name",
    smChannelNameExists: "This name is already used by another channel",
    smChannelEmpty: "No samples yet — add some below",
    smNoChannels: "No channels yet. Add one above, or assign a sample to a new channel in the Samples tab",
    smNewChannelOption: "New channel…",
    smDeleteChannel: "Delete channel",
    smDeleteChannelConfirm: "Delete this channel? Its samples will become unassigned.",
    smChannelDeleted: "Channel deleted",
    smAssignTo: "Assign to channel",
    smRemoveLayer: "Remove layer",
    smAddLayer: "Add",
    // Drum pad mode
    seqMode: "Seq",
    padMode: "Pads",
    padModeTitle: "Drum Pads",
    recordToSeq: "Record to seq",
    saveToRhythm: "Save to rhythm",
    loop: "Loop",
    loopRecording: "REC…",
    loopClear: "Clear",
    loopModeTitle: "Layer Bars",
    loopModeFree: "Free",
    loopBars1: "1 Bar",
    loopBars2: "2 Bars",
    loopBars4: "4 Bars",
    loopBarsUnit: "Bars",
    loopUndo: "Undo",
    loopUndoRecording: "Stop recording before undo",
    overdubHint: "Overdub: recording onto the running loop",
    lockedFirstTakeHint: "Fixed loop playing \u2014 tap along to the click",
    saveEmpty: "Nothing to save yet \u2014 hit some pads first",
    loopMax: "Up to 8 loop layers",
    mergedTimeline: "Merge A–D into one continuous timeline",
    tapTempo: "TAP",
    loopBpmHint: "Tap the kick a few times to set BPM first (or use TAP)",
    playNeedLoop: "No loop recorded yet \u2014 tap LOOP and hit some pads to record",
    dpSaveRhythm: "Save as Pad Rhythm",
    dpSaveEmpty: "No loops or arrangement to save yet",
    dpRhythmNeedPadMode: "This rhythm is only available in Pad mode. Switch now?",
    seqRhythmNeedSeqMode: "Sequencer rhythms can't be used in Pad mode",
    goToPadMode: "Switch to Pad",
    dpSaveLoop: "Save as Loop",
    dpSaveLoopNeed: "Record a loop first, then save it",
    dpLoadLoop: "Click to load and edit this Loop",
    dpBankLoaded: "Loaded Loop{n} into workspace",
    dpBankFull: "Loop slots are full",
    dpDeleteLoop: "Delete Loop",
    dpDeleteLoopConfirm: "Delete Loop{n}? This can't be undone.",
    dpArrangePlay: "Arrangement",
    dpArrangeEmpty: "Sequence is empty \u2014 add some Loop slots first",
    dpAccent: "Accent",
    dpAccentNoNote: "No note nearby to accent",
    dpAccentEmpty: "Record a loop before adding accents",
    dpAccentNeedWorkspace: "Accents work on the workspace; stop arrangement first",
    dpAccentArmed: "Play along and hit pads \u2014 snaps to the nearest note as an accent",
    dpSeqAddLoop: "Add a Loop slot",
    dpSeqAddRest: "Add a rest",
    dpRest: "Rest",
    dpReRecordLayer: "Re-record this layer",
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
    bankListLabel: "鼓组",
    sequenceLabel: "顺序",
    addBank: "增加一组 bank",
    addSlot: "增加一个播放步骤",
    rowLoop: "Loop",
    rowBank: "Bank",
    seqSlotEmpty: "空步骤—点击选择一个 bank",
    setRepeat: "设置重复次数",
    repeatHint: "该 bank 连续播放几遍（1-8）",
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
    // 采样 & 通道管理
    sampleManager: "采样 & 鼓组管理",
    back: "返回",
    smSave: "保存",
    smRevertDefault: "恢复默认",
    smLibraryTitle: "采样库",
    smBuiltinSamples: "内置采样",
    smUploadedSamples: "我的上传",
    smNewFolder: "新建文件夹",
    smFolderNamePrompt: "文件夹名称",
    smRootFolder: "根目录",
    smKitEditorTitle: "鼓组编辑器",
    smKitLabel: "鼓组",
    smSelectKit: "请选择一个鼓组开始编辑",
    smCleanupLibrary: "删除未分配",
    smNewKit: "新建鼓组",
    smCloneKit: "克隆内置",
    smUploadMain: "点击或拖入音频文件",
    smUploadHint: "支持 wav / mp3 / ogg / m4a / flac / aif",
    smDone: "完成",
    smNoSamples: "还没有上传的采样",
    smUnassigned: "未分配",
    smPreview: "试听",
    smMissing: "缺失（需重新上传）",
    smRename: "重命名",
    smAddKit: "新增鼓组",
    smCloneKit: "克隆当前鼓组",
    smKitNamePrompt: "输入鼓组名称",
    smChannelNamePrompt: "输入通道名称",
    smEditKitName: "编辑鼓组名",
    smRenameKit: "重命名鼓组",
    smDeleteKit: "删除鼓组",
    smKitChannelCount: " 个通道",
    smKitSampleCount: " 个采样",
    smNoChannelsInKit: "该鼓组还没有通道",
    smSamples: "采样",
    smChannelLayers: "通道层级",
    smAddLayer: "添加层级",
    smAssignSamplesToChannel: "分配采样到通道",
    smAssignToLayer: "分配到层级",
    smUnassignedSamples: "未分配采样",
    smLayer: "层级",
    smDeleteLayerConfirm: "确定要删除这个层级吗？",
    smLayerCountUpdated: "层级数量已更新",
    smLayerAdded: "层级已添加",
    smLayerDeleted: "层级已删除",
    smSampleAssignedToLayer: "采样已分配到层级",
    smChannelClonedInKit: "通道已在鼓组中克隆",
    smChannelDeletedFromKit: "通道已从鼓组中删除",
    smRenameChannel: "重命名通道",
    smDeleteChannel: "删除通道",
    smAssignToChannel: "分配到通道",
    smCloneChannel: "克隆通道",
    smKitNameExists: "鼓组名称已存在",
    smKitCreated: "鼓组已创建",
    smNoCurrentKit: "没有当前鼓组",
    smKitCloned: "鼓组已克隆",
    smKitRenamed: "鼓组已重命名",
    smDeleteKitConfirm: "确定要删除这个鼓组吗？",
    smKitDeleted: "鼓组已删除",
    smNoKits: "还没有鼓组",
    smNoKitChannels: "还没有通道",
    smSelectChannel: "请选择通道",
    smNoUnassignedSamples: "没有未分配的采样",
    smSampleAssigned: "采样已分配",
    smChannelRenamed: "通道已重命名",
    smChannelCloned: "通道已克隆",
    smChannelCreated: "通道已创建",
    smDeleteChannelConfirm: "确定要删除这个通道吗？通道中的采样将被设为未分配",
    smRenamePlaceholder: "重命名",
    smDelete: "删除",
    smDeleteConfirm: "确定要删除这个采样吗？",
    smSaved: "采样已保存到本机浏览器",
    smRemoved: "采样已删除",
    smDecodeFail: "无法解码该音频",
    smFileRejected: "不支持的文件类型",
    smAssigned: "已分配到 {ch}",
    sampleCategory: "分类",
    smAddChannel: "新增通道",
    smChannelNamePrompt: "通道名称",
    smChannelNameExists: "该名称已被其他通道使用",
    smChannelEmpty: "暂无音频，请从下方添加采样",
    smNoChannels: "还没有通道，点击上方新增通道，或在采样库把采样分配到新通道",
    smNewChannelOption: "新建通道…",
    smDeleteChannel: "删除通道",
    smDeleteChannelConfirm: "确定删除该通道？其中的采样将变为未分配。",
    smChannelDeleted: "通道已删除",
    smAssignTo: "分配到通道",
    smRemoveLayer: "移除该层",
    smAddLayer: "添加",
    // Drum pad mode
    seqMode: "音序",
    padMode: "打击",
    padModeTitle: "打击模式",
    recordToSeq: "录制到节奏",
    saveToRhythm: "保存到节奏",
    loop: "Loop",
    loopRecording: "录制中…",
    loopClear: "清空",
    loopModeTitle: "本层小节数",
    loopModeFree: "自由",
    loopBars1: "1 小节",
    loopBars2: "2 小节",
    loopBars4: "4 小节",
    loopBarsUnit: "小节",
    loopUndo: "撤销",
    loopUndoRecording: "请先停止录制再撤销",
    overdubHint: "叠录：正在往运行中的循环上叠加",
    lockedFirstTakeHint: "固定循环播放中——跟着 click 敲即可录制",
    saveEmpty: "还没有打击内容，先敲几个 pad 吧",
    loopMax: "最多叠加 8 层循环",
    mergedTimeline: "将 A–D 合并为一条完整时间线",
    tapTempo: "TAP",
    loopBpmHint: "建议先敲击底鼓确定 BPM，或用 TAP 按钮设置",
    playNeedLoop: "还没有录制 loop，先点 LOOP 敲几下录制吧",
    dpSaveRhythm: "保存为打击节奏",
    dpSaveEmpty: "还没有可保存的 loop 或接龙内容",
    dpRhythmNeedPadMode: "此节奏仅适用于打击模式，是否切换？",
    seqRhythmNeedSeqMode: "打击模式不支持音序节奏",
    goToPadMode: "切换到打击模式",
    dpSaveLoop: "存为 Loop",
    dpSaveLoopNeed: "先录一段 loop，再保存",
    dpLoadLoop: "点击可载入并继续编辑此 Loop",
    dpBankLoaded: "已载入 Loop{n} 到工作区",
    dpBankFull: "Loop 数量已满",
    dpDeleteLoop: "删除 Loop",
    dpDeleteLoopConfirm: "删除 Loop{n}？此操作不可撤销。",
    dpArrangePlay: "接龙",
    dpArrangeEmpty: "序列为空，先添加 Loop 槽",
    dpAccent: "重音",
    dpAccentNoNote: "附近没有音符可加重音",
    dpAccentEmpty: "先录一段 Loop 再叠重音",
    dpAccentNeedWorkspace: "重音作用于工作区，先退出接龙播放",
    dpAccentArmed: "跟着循环敲 pad 即叠加重音（自动吸附到最近音符）",
    dpSeqAddLoop: "加 Loop 槽",
    dpSeqAddRest: "加休止",
    dpRest: "休止",
    dpReRecordLayer: "重录该层",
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
  if (typeof renderBankList === "function") renderBankList();
  if (typeof renderSeqSlots === "function") renderSeqSlots();
  updatePanelToggleAria();
}

let currentKit = "Acoustic";
let currentRhythm = "Rock";
let currentBank = 0;
let bankCount = 2; // 动态 bank 组数（默认 A、B 两组），范围 1..MAX_BANKS
let sequence = [null, null]; // 播放序列槽位：每项 null=空槽 或 { bank, repeat }；全空表示默认顺序播放
let playOrder = []; // buildPlayOrder() 展开后的播放队列 [{ bank, repeat }]
let playSlotIdx = 0; // 当前播放到 playOrder 的第几项
let slotRepeatLeft = 1; // 当前槽位剩余重复遍数
let slotPrimed = false; // 当前槽位是否已进入第一遍（区分启动时的首次回绕）

function makeEmptyBank() {
  return instruments.map(() => Array(STEPS).fill(0));
}
let bankStates = Array.from({ length: bankCount }, makeEmptyBank);

// bank 序号 -> 字母名（A, B, C ...）
function bankName(idx) {
  return String.fromCharCode(65 + idx);
}

// 扩容到 n 组 bank（仅新增空 bank，不缩容、不删除已有内容）
function ensureBankCount(n) {
  const target = Math.max(1, Math.min(MAX_BANKS, n | 0));
  while (bankStates.length < target) bankStates.push(makeEmptyBank());
  bankCount = bankStates.length;
  if (currentBank >= bankCount) currentBank = 0;
}

// 构建播放队列：sequence 非空则用其展开；否则按字母顺序取有内容的 bank 各播 1 遍
function buildPlayOrder() {
  playOrder = [];
  if (sequence.length) {
    sequence.forEach((s, i) => {
      if (s && Number.isInteger(s.bank) && s.bank >= 0 && s.bank < bankCount) {
        playOrder.push({ bank: s.bank, repeat: Math.max(1, s.repeat | 0), slotIdx: i });
      }
    });
  }
  if (!playOrder.length) {
    for (let b = 0; b < bankCount; b++) {
      if (hasActivePads(b)) playOrder.push({ bank: b, repeat: 1, slotIdx: -1 });
    }
    if (!playOrder.length) playOrder.push({ bank: 0, repeat: 1, slotIdx: -1 });
  }
  if (playSlotIdx >= playOrder.length) playSlotIdx = 0;
}

// 复位播放指针到序列首位，供 start/restart 调用
function resetPlayheadSeq() {
  buildPlayOrder();
  playSlotIdx = 0;
  const slot = playOrder[0] || { bank: 0, repeat: 1 };
  slotRepeatLeft = slot.repeat;
  slotPrimed = false;
  setBank(slot.bank);
  currentStep = STEPS - 1; // 使首次 advanceStep 落到第 0 步
}

const sequencer = document.getElementById("sequencer");
const glowCanvas = document.getElementById("glowCanvas");
const bankTabs = document.getElementById("bankTabs");
const bankListEl = document.getElementById("bankList");
const seqSlotsEl = document.getElementById("seqSlots");
let pickingSlot = -1; // 正在拾取 bank 的目标槽位索引（-1 无）
let seqPlayArrangement = false; // 音序模式：当前回放的是接龙序列（true）还是只循环当前选中 Bank（false）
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
const displayStage = document.getElementById("displayStage");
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

/* ---------- 鼓组（套件）持久化 ---------- */
const KIT_STORAGE_KEY = "fourfour_kits_v1";
const KIT_STORAGE_VERSION = 2;

// 内置鼓组的工厂快照：用于恢复被误删的内置鼓组，且保证改名不会销毁原内置
const BUILTIN_KIT_NAMES = Object.keys(window.FOURFOUR_PRESETS.kits).slice();
const BUILTIN_KIT_SNAPSHOT = JSON.parse(JSON.stringify(window.FOURFOUR_PRESETS.kits));
// 被用户明确删除的内置鼓组名（记住删除，避免刷新后又"复活"）
let smDeletedBuiltins = [];

// 会话内（采样 & 鼓组管理打开时）改动只留在内存，点"保存"才落盘
function writeKitsNow() {
  try {
    localStorage.setItem(
      KIT_STORAGE_KEY,
      JSON.stringify({ v: KIT_STORAGE_VERSION, kits, deleted: smDeletedBuiltins })
    );
  } catch (e) {}
}

function saveKits() {
  if (smSession) {
    smMarkDirty();
    return;
  }
  writeKitsNow();
}

function loadKitOverrides() {
  try {
    const raw = localStorage.getItem(KIT_STORAGE_KEY);
    let savedKits = null;
    let deleted = [];
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.v === KIT_STORAGE_VERSION) {
        savedKits = parsed.kits || null;
        deleted = Array.isArray(parsed.deleted) ? parsed.deleted : [];
      } else if (parsed && typeof parsed === "object") {
        // 旧格式：整份鼓组集合，无删除记录
        savedKits = parsed;
      }
    }
    smDeletedBuiltins = deleted.filter((n) => BUILTIN_KIT_NAMES.includes(n));

    // 1) 内置鼓组兜底恢复：缺失的（含被旧版本误删的）一律恢复为工厂状态
    BUILTIN_KIT_NAMES.forEach((name) => {
      if (smDeletedBuiltins.includes(name)) return;
      if (!savedKits || !savedKits[name]) {
        kits[name] = JSON.parse(JSON.stringify(BUILTIN_KIT_SNAPSHOT[name]));
      }
    });
    // 2) 应用已保存的鼓组（对内置的修改 + 自定义鼓组）
    if (savedKits) {
      Object.keys(savedKits).forEach((name) => {
        kits[name] = savedKits[name];
      });
    }
    // 3) 执行用户明确删除过的内置鼓组
    smDeletedBuiltins.forEach((name) => {
      delete kits[name];
    });
  } catch (e) {}
}

// 一键恢复全部内置鼓组（清空删除记录）
function restoreBuiltinKits() {
  smDeletedBuiltins = [];
  BUILTIN_KIT_NAMES.forEach((name) => {
    kits[name] = JSON.parse(JSON.stringify(BUILTIN_KIT_SNAPSHOT[name]));
  });
  saveKits();
  populateKitSelect();
  renderSampleChips();
  if (typeof currentKit !== "string" || !kits[currentKit]) {
    currentKit = BUILTIN_KIT_NAMES[0] || Object.keys(kits)[0];
  }
  if (smKitSelect) smKitSelect.value = currentKit;
  selectKit(currentKit);
  setSmStatus("已恢复内置鼓组", false);
}

// 启动时恢复已保存的鼓组编辑（新建/克隆/改名/采样分配等）
loadKitOverrides();
// 若当前鼓组已被重命名/删除，回退到第一个可用鼓组，避免取到空对象
if (typeof currentKit === "string" && !kits[currentKit]) {
  currentKit = Object.keys(kits)[0] || currentKit;
}
// 恢复的采样若为相对路径（保存于 localhost 环境），需重新补上远端前缀
prefixSamples();

let audioCtx = null;
let masterOut = null;
let spectrumAnalyser = null;
let spectrumCtx = null;
let spectrumDataArray = null;
let spectrumRafId = null;
let spectrumWaking = false; // 频谱渲染循环是否在跑（按需唤醒，能量归零后停靠）
let spectrumBars = []; // 每条状态：value=惯性电平（快攻慢放），peak=峰值保持帽
let spectrumCssW = 0;
let spectrumCssH = 0;
let spectrumBarGrad = null; // 基线锚定的共享垂直渐变（尺寸变化时惰性重建）
let spectrumLastFrame = 0;
let spectrumLastActive = 0;
let sampleBuffers = {};
let loadPromise = null;
// 采样管理：用户自定义采样加载完成前的门控 Promise（见文件末尾的采样管理模块）
let userSamplesReadyPromise = null;

/* ---------- 采样管理状态与元素引用（顶部声明，避免 init 时 TDZ） ---------- */
const USER_SAMPLE_KEY = "fourfour_user_samples_v1";
const USER_SAMPLE_DB = "fourfour_user_samples";
const USER_SAMPLE_STORE = "blobs";
let userSampleLib = []; // [{ id, name, size, rel, url, missing, folder }]
let userSampleFolders = []; // [{ id, name }] 用户采样文件夹；folder:'' 表示根目录
let userFolderCounter = 0;
let userSampleCounter = 0;
let userSampleChannels = []; // [{ key, label, labelZh, samples: [id...] }]
let userChannelCounter = 0;
let currentPreviewId = null; // 当前正在试听的采样 id
let userPreviewSrc = null;
let smStatusTimer = null;
let smSession = null; // 采样 & 鼓组管理的编辑会话（快照 + 脏标记）
let idbPromise = null;
// —— 全屏"采样 & 鼓组管理"界面元素引用 ——
const fullscreenSampleManager = document.getElementById("fullscreenSampleManager");
const smUploadZone = document.getElementById("smUploadZone");
const smFileInput = document.getElementById("smFileInput");
const smLibrary = document.getElementById("smLibrary");
const smStatus = document.getElementById("smStatus");
const smKitEditor = document.getElementById("smKitEditor");
const smKitSelect = document.getElementById("smKitSelect");
const smNewKitBtn = document.getElementById("smNewKitBtn");
const smCloneKitBtn = document.getElementById("smCloneKitBtn");
const smCleanupLibraryBtn = document.getElementById("smCleanupLibraryBtn");
const smBackBtn = document.getElementById("smBackBtn");
const smSaveBtn = document.getElementById("smSaveBtn");
const smRevertBtn = document.getElementById("smRevertBtn");
const sampleManagerBtn = document.getElementById("sampleManagerBtn");
// —— 旧版浮窗/分栏遗留引用（元素已移除，保留声明避免 ReferenceError）——
const smModal = null;
const smDoneBtn = null;
const smCloseBtn = null;
const smTabs = null;
const smTabLibrary = null;
const smAddChannelBtn = null;
const smAddKitBtn = null;
const smChannels = null;
const smKits = null;
const smTabCurrentKit = null;
const smTabSampleLibrary = null;
const smTabKitManager = null;
const smCurrentKitName = null;
const smKitChannelsContainer = null;
const smEditKitNameBtn = null;
const smAddKitChannelBtn = null;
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

const CUSTOM_BLANK_NAME = "__custom__";
const CUSTOM_PATTERN_KEY = "fourfour_custom_patterns";
let customPatterns = {};

/* ---------- 打击模式独立节奏命名空间（声明须于 init 代码之前，避免 TDZ） ---------- */
const DP_RHYTHM_STORAGE_KEY = "fourfour_dp_rhythms_v1";
let dpRhythms = {}; // { [name]: { layers: [{grid,length}], bpm, kit, createdAt } }
let dpCurrentRhythm = null; // 当前选中的打击节奏名 (null = 空白)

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
  if (idx < 0 || idx >= bankStates.length) return;
  if (idx === currentBank) return;
  currentBank = idx;
  bankTabs.querySelectorAll(".bank-btn").forEach((btn) => {
    const on = parseInt(btn.dataset.bank, 10) === currentBank;
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-pressed", String(on));
  });
  syncDomToBank();
  updateVisualization();
}

function advanceBank() {
  for (let i = 1; i < bankStates.length; i++) {
    const nextBank = (currentBank + i) % bankStates.length;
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

// 由存储的 bank 格（每行 [col, layer] 列表）构造一个 bank 网格
function bankFromCells(bankPattern) {
  return instruments.map((_, rowIdx) => {
    const maxLayer = getMaxLayer(rowIdx);
    const row = (bankPattern && bankPattern[rowIdx]) || [];
    return Array.from({ length: STEPS }, (_, col) => {
      const cell = row.find((item) => Array.isArray(item) && item[0] === col);
      return cell ? Math.min(cell[1], maxLayer) : 0;
    });
  });
}

// bankStates 数组变化后同步 bankCount 与 currentBank
function syncBankCount() {
  bankCount = bankStates.length;
  if (currentBank >= bankCount) currentBank = 0;
}

// bank 数量或序列变更后刷新播放队列与两列 UI（renderBankList/renderSeqSlots 为函数声明，已提升）
function onBankingChanged() {
  buildPlayOrder();
  if (typeof renderBankList === "function") renderBankList();
  if (typeof renderSeqSlots === "function") renderSeqSlots();
}

function applyPatternAllBanks(name) {
  sequence = [null, null];
  if (name === CUSTOM_BLANK_NAME) {
    bankStates = Array.from({ length: Math.max(2, bankCount) }, makeEmptyBank);
    syncBankCount();
    accentSteps = [];
    buildBeatMarkers();
    onBankingChanged();
    return;
  }
  if (patterns[name]) {
    const n = Math.max(2, bankCount);
    bankStates = Array.from({ length: n }, (_, bank) =>
      bank === 0
        ? instruments.map((_, rowIdx) => buildPatternRow(name, rowIdx))
        : makeEmptyBank()
    );
    syncBankCount();
    accentSteps = patternAccents[name] ? [...patternAccents[name]] : [];
    buildBeatMarkers();
    onBankingChanged();
    return;
  }
  if (customPatterns[name]) {
    const data = customPatterns[name];
    if (Array.isArray(data.banks) && data.banks.length) {
      // 多 bank（长度可变）：按 banks 数量设定 bankCount
      bankStates = data.banks.map((bankPattern) => bankFromCells(bankPattern));
      syncBankCount();
    } else if (Array.isArray(data.pattern)) {
      // 旧版单 bank：bank 0 填充，其余空白（至少 2 组）
      const n = Math.max(2, bankCount);
      bankStates = Array.from({ length: n }, (_, bank) =>
        bank === 0 ? bankFromCells(data.pattern) : makeEmptyBank()
      );
      syncBankCount();
    } else {
      bankStates = Array.from({ length: Math.max(2, bankCount) }, makeEmptyBank);
      syncBankCount();
    }
    // 还原播放序列（保留空槽 null；旧数据无此字段则保持 [null,null]）
    if (Array.isArray(data.sequence)) {
      sequence = data.sequence.map((s) =>
        s && Number.isInteger(s.bank) && s.bank >= 0 && s.bank < bankCount
          ? { bank: s.bank, repeat: Math.max(1, s.repeat | 0) }
          : null
      );
      while (sequence.length < 2) sequence.push(null);
    }
    accentSteps = data.accents ? [...data.accents] : [];
    buildBeatMarkers();
    onBankingChanged();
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
    bankCount,
    sequence: sequence.map((s) => (s ? { bank: s.bank, repeat: s.repeat } : null)),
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
    bankCount,
    sequence: sequence.map((s) => (s ? { bank: s.bank, repeat: s.repeat } : null)),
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

  // 打击模式节奏芯片
  Object.keys(dpRhythms).forEach((name) => {
    const btn = document.createElement("button");
    btn.className = "chip dp-rhythm-chip";
    btn.dataset.rhythm = name;
    btn.dataset.dpRhythm = "1";
    btn.textContent = name;
    if (dpPadModeActive && dpCurrentRhythm === name) btn.classList.add("active");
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
  // 整体重建：鼓组重命名/新增/克隆/删除后需要同步最新的鼓组名列表
  container.innerHTML = "";
  Object.keys(kits).forEach((name) => {
    const btn = document.createElement("button");
    btn.className = "chip";
    btn.type = "button";
    btn.dataset.kit = name;
    btn.textContent = name;
    container.appendChild(btn);
  });
  // 同步当前鼓组高亮
  const activeName = typeof currentKit === "string" ? currentKit : currentKit && currentKit.name;
  container.querySelectorAll(".chip").forEach((c) => {
    c.classList.toggle("active", c.textContent.trim() === activeName);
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
    // 先等用户自定义采样加载完成并注入套件，确保首次采样解码包含自定义音层
    if (userSamplesReadyPromise) await userSamplesReadyPromise;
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
  // 1024 点 FFT → 512 个 bin，改善左侧低频条的分辨率；
  // 0.68 平滑保留鼓点瞬态，条形惯性由渲染层自己负责
  spectrumAnalyser.fftSize = 1024;
  spectrumAnalyser.smoothingTimeConstant = 0.68;
  masterOut.connect(spectrumAnalyser);

  if (spectrumCanvas) {
    spectrumCtx = spectrumCanvas.getContext("2d");
    resizeSpectrumCanvas();
    // 待机画面由纯 CSS 承担（.screen-idle），频谱渲染等首次播放/试听再唤醒
  }
}

/* ---------- 频谱渲染引擎：对数频率轴 + 惯性，按需唤醒 ---------- */
const SPECTRUM_MIN_BARS = 40;
const SPECTRUM_MAX_BARS = 80;
const SPECTRUM_PITCH = 12; // 目标条距（条宽 + 间隙，px）
const SPECTRUM_GAP = 2; // 条间隙（px）
const SPECTRUM_RELEASE_TAU = 0.14; // 释放惯性时间常数（秒）：快攻慢放
const SPECTRUM_LOW_MIN_BINS = 2.4; // 左侧低频的最小采样带宽，避免多根条重复读同一个 bin
const SPECTRUM_PARK_ENERGY = 0.004; // 平均能量低于该值视为静默
const SPECTRUM_PARK_DELAY = 700; // 静默持续该时长后停靠渲染循环（毫秒）

function spectrumAverageRange(data, start, end) {
  const len = data.length;
  if (!len) return 0;
  const from = Math.max(0, Math.min(len - 1, start));
  const to = Math.max(from + 0.001, Math.min(len, end));
  const first = Math.floor(from);
  const last = Math.min(len - 1, Math.ceil(to) - 1);
  let sum = 0;
  let weight = 0;

  for (let b = first; b <= last; b++) {
    const left = Math.max(from, b);
    const right = Math.min(to, b + 1);
    const w = Math.max(0, right - left);
    sum += data[b] * w;
    weight += w;
  }

  return weight > 0 ? sum / weight : data[first];
}

function resizeSpectrumCanvas() {
  if (!spectrumCanvas || !spectrumCtx) return;
  const rect = spectrumCanvas.getBoundingClientRect();
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  // 显式固定 CSS 尺寸，避免 canvas 按固有（attribute）尺寸渲染，
  // 防止高分屏下画布把右侧扬声器挤出 display-stage 而被裁剪
  spectrumCanvas.style.width = rect.width + "px";
  spectrumCanvas.style.height = rect.height + "px";
  spectrumCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
  spectrumCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
  spectrumCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  spectrumCssW = rect.width;
  spectrumCssH = rect.height;
  spectrumBarGrad = null; // 基线位置随尺寸变化，渲染帧内惰性重建
  spectrumSyncBars();
}

// 条数随宽度自适应（目标间距 12px，限制在 40–80 之间），数量变化时重建状态数组
function spectrumSyncBars() {
  if (!spectrumCssW) return;
  const usable = Math.max(0, spectrumCssW - 12);
  const count = Math.max(
    SPECTRUM_MIN_BARS,
    Math.min(SPECTRUM_MAX_BARS, Math.round(usable / SPECTRUM_PITCH))
  );
  if (spectrumBars.length !== count) {
    spectrumBars = Array.from({ length: count }, () => ({ value: 0 }));
  }
}

// 播放或试听发出声音时唤醒渲染循环；停靠由 drawSpectrum 内按能量自动完成
function wakeSpectrum() {
  if (!spectrumCtx || spectrumWaking) return;
  spectrumWaking = true;
  spectrumLastFrame = performance.now();
  spectrumLastActive = spectrumLastFrame;
  drawSpectrum();
}

function drawSpectrum() {
  if (spectrumRafId) {
    cancelAnimationFrame(spectrumRafId);
    spectrumRafId = null;
  }

  function frame() {
    if (!spectrumAnalyser || !spectrumCtx || !spectrumCanvas) {
      parkSpectrum();
      return;
    }

    const now = performance.now();
    const dt = Math.min(0.1, Math.max(0.001, (now - spectrumLastFrame) / 1000));
    spectrumLastFrame = now;

    const binCount = spectrumAnalyser.frequencyBinCount;
    if (!spectrumDataArray || spectrumDataArray.length !== binCount) {
      spectrumDataArray = new Uint8Array(binCount);
    }
    spectrumAnalyser.getByteFrequencyData(spectrumDataArray);

    // 对数频率轴 40Hz–16kHz：每条用浮点 bin 区间加权取样；
    // 左侧低频额外保留最小采样带宽，避免前排条读到同一 bin 而整块跳动。
    // 高频做 +tilt 补偿（鼓机采样高频能量天然衰减，否则右侧常年扒底）
    const fMin = 40;
    const nyquist = audioCtx.sampleRate / 2;
    const fMax = Math.min(16000, nyquist * 0.95);
    const n = spectrumBars.length;
    const logSpan = Math.log(fMax / fMin);

    let energy = 0;
    for (let i = 0; i < n; i++) {
      const f0 = fMin * Math.exp((logSpan * i) / n);
      const f1 = fMin * Math.exp((logSpan * (i + 1)) / n);
      const b0 = (f0 / nyquist) * binCount;
      const b1 = (f1 / nyquist) * binCount;
      const lowBias = 1 - i / Math.max(1, n - 1);
      const minBins = 1 + (SPECTRUM_LOW_MIN_BINS - 1) * lowBias * lowBias;
      const center = (b0 + b1) / 2;
      const halfWidth = Math.max((b1 - b0) / 2, minBins / 2);
      const avg = spectrumAverageRange(spectrumDataArray, center - halfWidth, center + halfWidth);
      const tilt = 0.65 + 0.55 * (i / Math.max(1, n - 1));
      const level = Math.min(1, (avg / 255) * tilt);

      const bar = spectrumBars[i];
      // 惯性：攻击瞬时跟随，释放按 τ 指数回落
      bar.value = level > bar.value ? level : bar.value * Math.exp(-dt / SPECTRUM_RELEASE_TAU);
      energy += bar.value;
    }
    energy /= n;

    // 绘制：画布透明（凹陷屏幕底色透出），纯 fillRect 无 shadowBlur
    spectrumCtx.clearRect(0, 0, spectrumCssW, spectrumCssH);
    const baseY = spectrumCssH - 3; // 底部基线
    const maxH = spectrumCssH - 6; // 顶部留 3px 呼吸空间 + 3px 基线
    const usable = Math.max(0, spectrumCssW - 12);
    const barW = (usable - (n - 1) * SPECTRUM_GAP) / n;
    if (maxH > 0 && barW > 0) {
      if (!spectrumBarGrad) {
        // 共享垂直渐变锚定满刻度：条底恒为深灰，条顶随高度趋向纯白
        spectrumBarGrad = spectrumCtx.createLinearGradient(0, baseY, 0, baseY - maxH);
        spectrumBarGrad.addColorStop(0, "#4b4b4f");
        spectrumBarGrad.addColorStop(0.55, "#a9a9ae");
        spectrumBarGrad.addColorStop(0.85, "#e2e2e4");
        spectrumBarGrad.addColorStop(1, "#ffffff");
      }
      for (let i = 0; i < n; i++) {
        const bar = spectrumBars[i];
        const x = 6 + i * (barW + SPECTRUM_GAP);
        const bh = bar.value * maxH;
        if (bh > 0.5) {
          spectrumCtx.fillStyle = spectrumBarGrad;
          spectrumCtx.fillRect(x, baseY - bh, barW, bh);
        }
      }
    }

    // 生命周期：有能量即续帧；静默超过阈值则停靠，避免 60fps 空转
    if (energy > SPECTRUM_PARK_ENERGY) {
      spectrumLastActive = now;
    } else if (now - spectrumLastActive > SPECTRUM_PARK_DELAY) {
      parkSpectrum();
      return;
    }
    spectrumRafId = requestAnimationFrame(frame);
  }

  frame();
}

function parkSpectrum() {
  spectrumWaking = false;
  if (spectrumRafId) {
    cancelAnimationFrame(spectrumRafId);
    spectrumRafId = null;
  }
  spectrumBars.forEach((bar) => {
    bar.value = 0;
  });
}

async function loadChannelBuffers(channel) {
  const key = channel.key;
  const urls = channel.samples;
  if (!urls || sampleBuffers[key]) return;

  const urlList = (Array.isArray(urls) ? urls : [urls]).map(resolveSampleRef);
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
      map.set(key, { key, label, labelZh: kit?.labelsZh?.[idx] || "", samples, rowIdx: idx, isExtra: false });
    }
  });
  // Extra alternate channels (e.g. 808 Conga)
  Object.values(kit?.channels || {}).forEach((list) => {
    list.forEach((ch) => {
      if (!map.has(ch.key)) {
        map.set(ch.key, { ...ch, rowIdx: -1, isExtra: true });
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

function playInstrument(name, when, layer, channelKey, step, forceAccent) {
  const buffers = sampleBuffers[channelKey ?? name];
  if (!audioCtx || !buffers || buffers.length === 0) return;
  wakeSpectrum(); // 试听/演奏即唤醒频谱；静默后由能量衰减自动停靠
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
  const isAccent = forceAccent === true || accentSteps.includes(step);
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
  // 打击模式与音序完全隔离：不回放音序网格（仅下方 loop 层发声）
  if (!dpPadModeActive) {
    bankStates[bank].forEach((row, rowIdx) => {
      const layer = row[col];
      if (layer > 0) {
        const channel = getActiveChannel(rowIdx);
        playInstrument(instruments[rowIdx], when, layer, channel.key, step);
      }
    });
  }
  // 打击模式 loop 层：仅在打击模式回放（与音序隔离，不泄漏到音序模式）
  if (dpPadModeActive) {
    if (dpPlayArrangement) {
      // 接龙模式：按当前段的 bank 层快照发声（休止段不发）
      const seg = dpArrOrder[dpArrSeg];
      if (seg && seg.type === "bank") {
        const bk = dpBanks[seg.bank];
        if (bk) playLayersAt(bk.layers, dpArrSegStep, when);
      }
    } else {
      // 工作区模式：循环回到第 0 步记录锚点；locked 录第一遍整拍 click 带数拍
      if (step === 0) dpLoopAnchorTime = when;
      if (dpLoopMode === "locked" && dpLoopRecording && dpLoopLayers.length === 0 && step % 4 === 0) {
        dpClick(when, step === 0);
      }
      playLayersAt(dpLoopLayers, step, when, (dpLoopRecording && dpReRecordIdx >= 0) ? dpReRecordIdx : -1);
    }
  }
}

// 对给定层集在步位 s 发声（工作区与接龙共用）：短层按自身长度自然循环，offset 之前静音。
// 不传 step：重音(accentSteps)是音序概念，与打击无关；传入会造成各次打击音量不一致。
function playLayersAt(layers, s, when, skipIdx) {
  for (let li = 0; li < layers.length; li++) {
    if (li === skipIdx) continue; // 重录时默该层
    const layer = layers[li];
    const off = layer.offset || 0;
    if (s < off) continue; // 本层尚未“进入”
    const pos = (s - off) % layer.length;
    for (let r = 0; r < instruments.length; r++) {
      const v = layer.grid[r][pos];
      if (v > 0) {
        const acc = (layer.accents && layer.accents[r]) ? layer.accents[r][pos] : 0;
        const channel = getActiveChannel(r);
        playInstrument(instruments[r], when, Math.min(v, getMaxLayer(r)), channel.key, undefined, acc === 1);
      }
    }
  }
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
  for (let bank = 0; bank < bankStates.length; bank++) {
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
  // 打击模式与音序完全独立：不驱动音序播放头，只刷新 pad 发声小圆点
  if (dpPadModeActive) {
    dpUpdateSoundingPads(step);
    dpUpdateBeatNumbers(step);
    return;
  }
  // 显示区左缘已与第一列 pad 对齐；列间距 6px，列数取当前网格实际值
  // （合并时间线下为 64，旧版硬编码 16 会导致播放头越出显示区）
  const cols = dpGridCols();
  playheadBar.style.width = `calc((100% - ${(cols - 1) * 6}px) / ${cols})`;
  playheadBar.style.left = `calc(${step} * ((100% - ${(cols - 1) * 6}px) / ${cols} + 6px))`;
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

// 打击模式播放头循环长度：取所有已录 loop 层的最大跨度（至少一个小节 = STEPS）。
// 打击模式与音序完全独立，loop 长度由用户录制的实际跨度决定（几小节都行），不再受 64 列上限。
function dpPlayheadLoopLength() {
  // locked 且尚未录入任何层：播放头空跑本层预设长度网格（配合数拍）
  if (dpLoopMode === "locked" && dpLoopLayers.length === 0) return dpFixedLen();
  let len = STEPS;
  dpLoopLayers.forEach((l) => {
    const end = (l.offset || 0) + Math.max(1, Math.floor(l.length) || 0);
    if (end > len) len = end;
  });
  return len;
}

function advanceStep() {
  const secondsPerBeat = 60.0 / bpm;
  nextNoteTime += 0.25 * secondsPerBeat; // 16th note = 1/4 beat
  // 打击模式：与音序完全隔离，播放头按已录 loop 的完整长度循环，
  // 不受音序 16 步限制，避免超出部分的鼓点被截断、节奏与实录不一致。
  if (dpPadModeActive) {
    if (dpPlayArrangement) {
      // 接龙模式：在展开段序列上推进；currentStep = 展开时间线全局步（供播放头/拍号）
      if (dpArrOrder.length) {
        dpArrSegStep++;
        const seg = dpArrOrder[dpArrSeg];
        if (seg && dpArrSegStep >= seg.steps) {
          dpArrRepLeft--;
          if (dpArrRepLeft <= 0) {
            dpArrSeg = (dpArrSeg + 1) % dpArrOrder.length;
            dpArrRepLeft = dpArrOrder[dpArrSeg].repeat;
          }
          dpArrSegStep = 0;
          dpUpdateSeqSlotHighlight();
        }
      }
      dpArrGlobalStep = (dpArrGlobalStep + 1) % (dpArrTotal || 1);
      currentStep = dpArrGlobalStep;
      return;
    }
    currentStep = (currentStep + 1) % dpPlayheadLoopLength();
    return;
  }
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
    if (seqPlayArrangement && currentStep === 0) {
      // 回到第 0 步：区分“新遍开始”与“完成一遍”
      if (!slotPrimed) {
        slotPrimed = true; // 当前 bank 第一遍刚开始，不计入重复
      } else if (slotRepeatLeft > 1) {
        slotRepeatLeft -= 1; // 本 bank 还要重复，保持当前 bank
      } else {
        // 本槽最后一遍结束，推进到下一槽
        if (!playOrder.length) buildPlayOrder();
        playSlotIdx = (playSlotIdx + 1) % playOrder.length;
        const slot = playOrder[playSlotIdx];
        slotRepeatLeft = slot.repeat;
        slotPrimed = true; // 新槽第一遍开始
        setBank(slot.bank);
        updateSeqSlotHighlight();
      }
    }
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
    // locked 录第一遍：可闻步落在整拍时闪一下拍子点
    if (dpPadModeActive && dpLoopMode === "locked" && dpLoopRecording && dpLoopLayers.length === 0 && lastDrawnStep % 4 === 0) {
      dpPulseBeatDot(lastDrawnStep === 0);
    }
    prevStep = lastDrawnStep;
  }
  drawRaf = requestAnimationFrame(drawLoop);
}

async function start() {
  if (isPlaying || isLoadingAudio) return;
  // 打击模式与音序完全隔离：free 尚无任何 loop 时，不发出音序节奏——提示先录制。
  // locked 允许无层启动（空跑固定网格 + 数拍，供边听边 punch）。
  if (dpPadModeActive && !dpPlayArrangement && dpLoopMode === "free" && dpLoopLayers.length === 0 && !dpLoopRecording) {
    dpShowHint(t("playNeedLoop"));
    return;
  }
  await ensureAudio();
  if (isPlaying || isLoadingAudio) return;
  isPlaying = true;
  playBtn.classList.add("playing");
  if (typeof dpArrangePlayBtnEl !== "undefined" && dpArrangePlayBtnEl) dpArrangePlayBtnEl.classList.toggle("playing", dpPadModeActive ? dpPlayArrangement : seqPlayArrangement);
  appEl.classList.add("is-playing");
  dpRefreshBeatNumbers();
  playheadBar.classList.add("on");
  displayStage.classList.remove("is-idle");
  wakeSpectrum();
  dpPerfStart = null; // 播放开始后打击量化改由音序网格时间轴驱动
  refreshSelectedCenters();
  schedulePlaySourceFade();
  scheduleRevealUpdate();
  // 让第一拍在极短的缓冲后响起，并把 currentStep 重置到第一拍之前
  // 合并时间线：置于终点，使首次 advanceStep 回绕到起点（绿点）
  nextNoteTime = audioCtx.currentTime - (60.0 / bpm / 4) + 0.05;
  if (dpPadModeActive) {
    if (dpPlayArrangement) {
      buildDpArrangement(); // 重置接龙游标（dpArrSegStep 预置为首段 steps-1，首次 advanceStep 落到 0）
      currentStep = 0;
    } else {
      currentStep = dpPlayheadLoopLength() - 1; // 首次 advanceStep 回到第 0 步
    }
  } else if (mergedTimeline) {
    currentStep = dpLoopMarker;
  } else if (seqPlayArrangement) {
    resetPlayheadSeq(); // 接龙播放：按播放序列从首位开始（随槽位切换 Bank）
  } else {
    currentStep = STEPS - 1; // 主播放：只循环当前选中的 Bank，不自动切换（首次 advanceStep 落到第 0 步）
  }
  lastDrawnStep = -1;
  notesInQueue.length = 0;
  updateSeqSlotHighlight();
  scheduler();
  drawLoop();
}

function stop() {
  isPlaying = false;
  dpRefreshBeatNumbers();
  prevStep = -1;
  lastDrawnStep = -1;
  playBtn.classList.remove("playing");
  if (typeof dpArrangePlayBtnEl !== "undefined" && dpArrangePlayBtnEl) dpArrangePlayBtnEl.classList.remove("playing");
  dpPlayArrangement = false;
  seqPlayArrangement = false;
  lastDpHighlightSlot = -1;
  appEl.classList.remove("is-playing");
  playheadBar.classList.remove("on");
  displayStage.classList.add("is-idle");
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
  // 停止时清除序列槽位呼吸高亮
  lastHighlightSlot = -1;
  document.querySelectorAll(".seq-slot.playing-current").forEach((el) => el.classList.remove("playing-current"));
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
  // 效果层兜底：暂停立即熄灭播放按钮光源（不走淡出），并在 1s 内屏蔽
  // 传输按钮的所有 Reveal 高光，避免暂停后鼠标移动时上边缘出现突兀光源。
  playSourceFade = 0;
  playSourceFadeTarget = 0;
  transportRevealBlockUntil = performance.now() + 1000;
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
  else { dpPlayArrangement = false; seqPlayArrangement = false; start(); } // 主播放：只循环当前 Bank/工作区，非接龙
});

if (restartBtn) {
  restartBtn.addEventListener("click", async () => {
    await ensureAudio();
    if (schedulerTimer) clearTimeout(schedulerTimer);
    if (drawRaf) cancelAnimationFrame(drawRaf);
    notesInQueue.length = 0;
    // 合并时间线：置于终点，使首次 advanceStep 回绕到起点
    if (mergedTimeline) {
      currentStep = dpLoopMarker;
    } else if (isPlaying) {
      resetPlayheadSeq(); // 播放中从头播放：复位序列指针（内部会设 currentStep=STEPS-1）
      updateSeqSlotHighlight();
    } else {
      currentStep = STEPS - 1; // 未在播放：交给 start() 里的 resetPlayheadSeq 统一处理
    }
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
  bankStates = Array.from({ length: bankCount }, makeEmptyBank);
  accentSteps = [];
  buildBeatMarkers();
  buildPlayOrder();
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
function openDialogModal({ title, message = "", type = "alert", defaultValue = "", confirmText, cancelText, confirmClass = "", cancelClass = "" }) {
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
      dialogCancelBtn.className = "dialog-modal-btn cancel" + (cancelClass ? " " + cancelClass : "");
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
  ? ".pad, .chip, .play-btn, .bank-btn, .vol-bar, .track-btn, .dp-pad, .dp-pill, .seq-slot.filled"
  : ".pad, .chip, .step-btn, .play-btn, .panel-toggle, .toggle, .bank-btn, .vol-bar, .track-btn, .morph-menu, .dp-pad, .dp-pill, .seq-slot.filled";
let revealEls = [];
let revealItems = []; // 缓存元素中心点，避免 mousemove 时强制重排
let revealRaf = null;
let lastMouseX = -9999;
let lastMouseY = -9999;
// 播放按钮光源的淡入淡出系数（0..1）：播放/暂停时让相邻传输按钮的高光
// 在约 260ms 内渐变，而不是单帧硬跳变。
let playSourceFade = 0;
let playSourceFadeTarget = 0;
let playSourceFadeRaf = null;
let playSourceFadeLast = 0;
// 键盘暂停后的效果层兜底：在该时间戳之前，强制传输按钮不产生任何 Reveal 高光
// （避免暂停瞬间上边缘出现突兀光源）。
let transportRevealBlockUntil = 0;

function tickPlaySourceFade(now) {
  playSourceFadeRaf = null;
  if (lightingScheme !== "aura" || !lightingEnabled || lightingTier !== "full") {
    playSourceFade = playSourceFadeTarget;
    return;
  }
  const dt = playSourceFadeLast ? now - playSourceFadeLast : 16;
  playSourceFadeLast = now;
  const step = dt / 260; // 全程约 260ms
  if (playSourceFade < playSourceFadeTarget) playSourceFade = Math.min(playSourceFadeTarget, playSourceFade + step);
  else if (playSourceFade > playSourceFadeTarget) playSourceFade = Math.max(playSourceFadeTarget, playSourceFade - step);
  updateRevealHighlights();
  if (playSourceFade !== playSourceFadeTarget) {
    playSourceFadeRaf = requestAnimationFrame(tickPlaySourceFade);
  } else if (playSourceFade === 0) {
    // 淡出完成：移除残留的播放按钮光源
    selectedCenters = selectedCenters.filter(
      (c) => !c.isPlay || c.el.classList.contains("playing")
    );
    updateRevealHighlights();
  }
}

function schedulePlaySourceFade() {
  playSourceFadeTarget = isPlaying ? 1 : 0;
  if (lightingTier !== "full" || lightingScheme !== "aura" || !lightingEnabled) {
    playSourceFade = playSourceFadeTarget;
    return;
  }
  if (playSourceFadeRaf) return;
  playSourceFadeLast = 0;
  playSourceFadeRaf = requestAnimationFrame(tickPlaySourceFade);
}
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
        isPlay: el.classList.contains("play-btn"),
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
      // 播放按钮光源在淡出期间保留，让相邻按钮高光平滑消失
      if (center.isPlay && playSourceFade > 0) return true;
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
        isPlay: el.classList.contains("play-btn"),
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
	    // 效果层兜底：键盘暂停后短暂屏蔽传输按钮的所有高光
	    if (
	      item.el.classList.contains("play-btn") &&
      performance.now() < transportRevealBlockUntil
    ) {
      item.el.style.setProperty("--h-opacity", "0");
      return;
    }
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
	        // 播放按钮光源带淡入淡出系数，避免播放/暂停瞬间硬跳变
	        const fade = center.isPlay ? playSourceFade : 1;
	        if (fade <= 0) return;
	        const dx = center.cx - item.cx;
	        const dy = center.cy - item.cy;
	        const dist = Math.hypot(dx, dy);
	        const ratio = (center.layerRatio ?? 1) * fade;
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
      // 打击节奏在音序模式 → 提示切换
      if (chip.dataset.dpRhythm && !dpPadModeActive) {
        const go = await openDialogModal({
          title: t("tip"),
          message: t("dpRhythmNeedPadMode"),
          type: "confirm",
          confirmText: t("goToPadMode"),
          cancelText: t("cancel"),
        });
        if (go) dpSetMode(true);
        return;
      }
      // 音序节奏在打击模式 → 提示不支持
      if (!chip.dataset.dpRhythm && dpPadModeActive && name !== CUSTOM_BLANK_NAME) {
        dpShowHint(t("seqRhythmNeedSeqMode"));
        return;
      }
      // 正常加载
      if (chip.dataset.dpRhythm) {
        // 打击节奏：恢复 loop layers + banks/seq（接龙）
        dpLoopLayers = dpRhythms[name].layers.map((l) => ({ grid: l.grid, length: l.length, offset: l.offset || 0, accents: l.accents || dpNewAccents(l.length) }));
        dpRestoreBanksSeq(dpRhythms[name]);
        dpCurrentRhythm = name;
        if (dpRhythms[name].bpm) setBpm(dpRhythms[name].bpm);
        if (dpRhythms[name].kit && dpRhythms[name].kit !== currentKit) setKit(dpRhythms[name].kit);
        selectDpRhythmChip(name);
        if (dpPadModeActive) { renderDpBankList(); renderDpSeqSlots(); dpUpdateLoopUI(); }
      } else if (name === CUSTOM_BLANK_NAME) {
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
  // 鼓组可能被重命名/删除，传入的旧名字不存在时回退到第一个可用鼓组
  if (!kits[name]) {
    const fallback = Object.keys(kits)[0];
    if (!fallback) return;
    name = fallback;
  }
  if (currentKit === name) return;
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

/* ---------- Bank 列表 + 播放序列（两列） ---------- */
const MAX_SLOT_REPEAT = 8;

/* ---------- 圆形拖拽（长按 ~0.3s 起拖，触屏/鼠标统一；跟随手指的圆形拖拽层，替代 HTML5 方形拖影） ----------
   源：bank 圆钮 / 接龙槽位；目标：槽位（.seq-slot）或打击模式“+”（.dp-slot-add）。
   轻点（未达长按阈值）不进入拖拽，由元素自身 click 处理；拖拽完成后吞掉紧随的 click。 */
let _circleDragState = null;
function _circleGhostLabel(payload) {
  if (payload.kind === "bank") return bankName(payload.bank);
  if (payload.kind === "slot") {
    if (dpPadModeActive) { const it = dpSeq[payload.index]; return it && it.type === "bank" ? bankName(it.bank) : ""; }
    const s = sequence[payload.index]; return s ? bankName(s.bank) : "";
  }
  return "";
}
function _circlePositionGhost(x, y, g) { g.style.left = x + "px"; g.style.top = y + "px"; }
function _circleDragBegin(e, payload, srcEl) {
  if (e.button != null && e.button !== 0) return; // 仅主指针
  if (_circleDragState) return;                    // 已有拖拽进行中
  const startX = e.clientX, startY = e.clientY;
  const st = { payload, srcEl, startX, startY, ghost: null, active: false, target: null, timer: 0, onMove: null, onUp: null };
  _circleDragState = st;
  st.timer = setTimeout(() => {
    st.active = true;
    const g = document.createElement("div");
    g.className = "dp-drag-ghost";
    g.textContent = _circleGhostLabel(payload);
    document.body.appendChild(g);
    st.ghost = g;
    _circlePositionGhost(startX, startY, g);
    if (srcEl) srcEl.classList.add("dragging");
    if (typeof navigator !== "undefined" && navigator.vibrate) { try { navigator.vibrate(8); } catch (_e) {} }
  }, 300);
  st.onMove = (ev) => {
    if (st.active) {
      ev.preventDefault();
      _circlePositionGhost(ev.clientX, ev.clientY, st.ghost);
      const el = document.elementFromPoint(ev.clientX, ev.clientY);
      const tgt = el && el.closest ? el.closest(".seq-slot, .dp-slot-add") : null;
      if (st.target && st.target !== tgt) st.target.classList.remove("drop-hover");
      if (tgt) tgt.classList.add("drop-hover");
      st.target = tgt;
    } else if (Math.abs(ev.clientX - startX) > 8 || Math.abs(ev.clientY - startY) > 8) {
      if (st.timer) { clearTimeout(st.timer); st.timer = 0; } // 起拖前移动=判为点击/滚动，取消长按
    }
  };
  st.onUp = () => { _circleDragFinish(st); _circleDragCleanup(st); };
  window.addEventListener("pointermove", st.onMove, { passive: false });
  window.addEventListener("pointerup", st.onUp);
  window.addEventListener("pointercancel", st.onUp);
}
function _circleDragFinish(st) {
  if (!st.active) return; // 未达长按阈值：按普通点击处理
  const tgt = st.target, p = st.payload, modeDp = dpPadModeActive;
  const blocker = (ev) => { ev.stopPropagation(); ev.preventDefault(); };
  window.addEventListener("click", blocker, { capture: true, once: true });
  setTimeout(() => window.removeEventListener("click", blocker, { capture: true }), 350);
  if (!tgt) return;
  if (tgt.classList.contains("dp-slot-add")) {
    if (modeDp && p.kind === "bank") dpSetSeqBank(-2, p.bank);
    return;
  }
  const i = Number(tgt.dataset.slot);
  if (Number.isNaN(i)) return;
  if (modeDp) {
    if (p.kind === "bank") dpSetSeqBank(i, p.bank);
    else if (p.kind === "slot" && p.index !== i) dpMoveSeqSlot(p.index, i);
  } else {
    if (p.kind === "bank") setSlotBank(i, p.bank);
    else if (p.kind === "slot" && p.index !== i) moveSeqSlot(p.index, i);
  }
}
function _circleDragCleanup(st) {
  if (st.timer) clearTimeout(st.timer);
  window.removeEventListener("pointermove", st.onMove);
  window.removeEventListener("pointerup", st.onUp);
  window.removeEventListener("pointercancel", st.onUp);
  if (st.ghost && st.ghost.parentNode) st.ghost.parentNode.removeChild(st.ghost);
  if (st.target) st.target.classList.remove("drop-hover");
  if (st.srcEl) st.srcEl.classList.remove("dragging");
  if (_circleDragState === st) _circleDragState = null;
}

// 渲染第 1 列：动态 bank 圆按钮 + 末尾“+”
function renderBankList() {
  if (!bankListEl) return;
  if (dpPadModeActive) { renderDpBankList(); return; }
  bankListEl.innerHTML = "";
  for (let b = 0; b < bankCount; b++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "bank-btn" + (b === currentBank ? " active" : "");
    btn.dataset.bank = b;
    btn.textContent = bankName(b);
    btn.setAttribute("aria-label", t("bankPattern", { n: b + 1 }));
    btn.setAttribute("aria-pressed", String(b === currentBank));
    btn.addEventListener("click", () => {
      if (pickingSlot >= 0) {
        setSlotBank(pickingSlot, b);
        exitPicking();
      } else {
        setBank(b);
      }
    });
    btn.addEventListener("pointerdown", (e) => _circleDragBegin(e, { kind: "bank", bank: b }, btn));
    bankListEl.appendChild(btn);
  }
  const add = document.createElement("button");
  add.type = "button";
  add.className = "bank-add";
  add.textContent = "+";
  add.title = t("addBank");
  add.setAttribute("aria-label", t("addBank"));
  add.disabled = bankCount >= MAX_BANKS;
  add.addEventListener("click", addBank);
  bankListEl.appendChild(add);
  appendBankRowCaption("rowBank");
  refreshRevealEls(); // bank 按钮 DOM 重建后刷新 Reveal 缓存，使新 bank 立即参与光效
}

// 渲染第 2 列：播放序列槽位（圆形，可空可填）+ 末尾“+”
function renderSeqSlots() {
  if (!seqSlotsEl) return;
  if (dpPadModeActive) { renderDpSeqSlots(); return; }
  seqSlotsEl.innerHTML = "";
  sequence.forEach((slot, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.slot = i;
    if (slot) {
      btn.className = "seq-slot filled";
      btn.textContent = bankName(slot.bank);
      btn.setAttribute("aria-label", `${bankName(slot.bank)} \u00d7${slot.repeat}`);
      const dots = document.createElement("span");
      dots.className = "slot-repdots";
      const shown = Math.min(slot.repeat, 4);
      for (let d = 0; d < shown; d++) {
        const dot = document.createElement("i");
        dot.className = "rep-dot";
        dots.appendChild(dot);
      }
      if (slot.repeat > 4) {
        const more = document.createElement("i");
        more.className = "rep-num";
        more.textContent = String(slot.repeat);
        dots.appendChild(more);
      }
      btn.appendChild(dots);
    } else {
      btn.className = "seq-slot";
      btn.setAttribute("aria-label", t("seqSlotEmpty"));
    }
    if (pickingSlot === i) btn.classList.add("pick-target");
    // 交互：长按拖动（bank 拖入设 bank / 拖动本槽重排，触屏与鼠标统一圆形拖拽）/ 点击 / 双击清除 / 右键设次数
    btn.addEventListener("pointerdown", (e) => _circleDragBegin(e, { kind: "slot", index: i }, btn));
    btn.addEventListener("click", () => {
      if (sequence[i]) {
        setBank(sequence[i].bank); // 已填：预览该 bank
      } else {
        enterPicking(i); // 空槽：进入拾取态
      }
    });
    btn.addEventListener("dblclick", () => {
      if (sequence[i]) clearSlot(i);
    });
    btn.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      if (sequence[i]) promptSetRepeat(i);
    });
    seqSlotsEl.appendChild(btn);
  });
  const add = document.createElement("button");
  add.type = "button";
  add.className = "slot-add";
  add.textContent = "+";
  add.title = t("addSlot");
  add.setAttribute("aria-label", t("addSlot"));
  add.disabled = sequence.length >= MAX_BANKS * 2;
  add.addEventListener("click", addSlot);
  seqSlotsEl.appendChild(add);
  lastHighlightSlot = -1; // DOM 重建，强制下次重新评估呼吸高亮
  refreshRevealEls(); // 槽位 DOM 重建后刷新 Reveal 缓存，使已填槽位可被点亮
}

// —— 打击模式：顶部栏 pad 专用渲染（Loop bank + 接龙序列）——
function dpBankLabel(i) { return bankName(i); }

// bank 行右侧小标题：打击模式显示 Loop，音序模式显示 Bank
function appendBankRowCaption(key) {
  if (!bankListEl) return;
  const cap = document.createElement("span");
  cap.className = "bank-row-caption";
  cap.setAttribute("data-i18n", key);
  cap.textContent = t(key);
  bankListEl.appendChild(cap);
}

// 深拷贝一组层（断开与 bank 快照的引用，避免编辑互污染）
function dpCloneLayers(layers) {
  return (layers || []).map((l) => ({
    length: l.length,
    offset: l.offset || 0,
    grid: l.grid.map((row) => row.slice()),
    accents: (l.accents ? l.accents.map((row) => row.slice()) : dpNewAccents(l.length)),
  }));
}

// 点击已存 LoopX：把它的层快照还原回工作区再编辑（D6）
function dpLoadBank(i) {
  if (i < 0 || i >= dpBanks.length) return;
  if (dpLoopRecording) dpStopLoopRecord();
  dpLoopLayers = dpCloneLayers(dpBanks[i].layers);
  dpEditingBank = i;
  dpSelectedBank = i;
  dpReRecordIdx = -1;
  dpShowHint(t("dpBankLoaded", { n: bankName(i) }));
  dpUpdateLoopUI();
  renderDpBankList();
}

// 一段 bank 的总长度（步）= max(offset + length)
function dpLayersLength(layers) {
  let n = 0;
  (layers || []).forEach((l) => {
    const len = (l.offset || 0) + (l.length || 0);
    if (len > n) n = len;
  });
  return n;
}

// 「存为 LoopX」：把工作区所有层快照存入下一个空 bank（或覆盖正在编辑的 bank），随后清空工作区（D4/D6）
function dpSaveAsLoopBank() {
  if (!dpLoopLayers.length) {
    dpShowHint(t("dpSaveLoopNeed"));
    return;
  }
  const layers = dpCloneLayers(dpLoopLayers);
  const length = dpLayersLength(layers);
  if (dpEditingBank >= 0 && dpEditingBank < dpBanks.length) {
    // 覆盖正在编辑的 bank
    dpBanks[dpEditingBank].layers = layers;
    dpBanks[dpEditingBank].length = length;
    dpBanks[dpEditingBank].name = bankName(dpEditingBank);
  } else {
    if (dpBanks.length >= MAX_BANKS) {
      dpShowHint(t("dpBankFull"));
      return;
    }
    dpBanks.push({ name: bankName(dpBanks.length), layers, length });
  }
  dpClearLoops(); // 重置工作区与 bank 编辑态，并重新渲染 Loop 行 + 静默持久化
}

// 删除一个已存 Loop bank：从 dpBanks 移除，并同步接龙槽位对该 bank 的引用（丢弃/前移索引）
async function dpDeleteBank(i) {
  if (i < 0 || i >= dpBanks.length) return;
  const go = await openDialogModal({
    title: t("tip"),
    message: t("dpDeleteLoopConfirm", { n: bankName(i) }),
    type: "confirm",
    confirmText: t("ok"),
    cancelText: t("cancel"),
  });
  if (!go) return;
  dpBanks.splice(i, 1);
  dpSeq = dpSeq.reduce((acc, slot) => {
    if (slot && slot.type === "bank") {
      if (slot.bank === i) return acc; // 引用被删 bank 的槽直接丢弃
      if (slot.bank > i) slot.bank -= 1; // 索引前移
    }
    acc.push(slot);
    return acc;
  }, []);
  if (dpEditingBank === i) dpEditingBank = -1; else if (dpEditingBank > i) dpEditingBank -= 1;
  if (dpSelectedBank === i) dpSelectedBank = -1; else if (dpSelectedBank > i) dpSelectedBank -= 1;
  if (dpPickingSlot >= dpSeq.length) dpPickingSlot = -1;
  buildDpArrangement();
  renderDpBankList();
  renderDpSeqSlots();
  dpUpdateLoopUI();
  dpSaveToRhythmSilent();
}

function renderDpBankList() {
  if (!bankListEl) return;
  bankListEl.innerHTML = "";
  dpBanks.forEach((bk, i) => {
    const cell = document.createElement("span");
    cell.className = "bank-cell";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "bank-btn" + (i === dpSelectedBank ? " active" : "");
    btn.dataset.dpBank = i;
    btn.textContent = dpBankLabel(i);
    btn.title = t("dpLoadLoop");
    btn.setAttribute("aria-label", t("rowLoop") + " " + bankName(i));
    btn.addEventListener("click", () => {
      if (dpPickingSlot !== -1 && typeof dpSetSeqBank === "function") { dpSetSeqBank(dpPickingSlot, i); dpExitPicking(); }
      else { dpLoadBank(i); }
    });
    btn.addEventListener("pointerdown", (e) => _circleDragBegin(e, { kind: "bank", bank: i }, btn));
    cell.appendChild(btn);
    const del = document.createElement("button");
    del.type = "button";
    del.className = "bank-del";
    del.textContent = "\u00d7";
    del.title = t("dpDeleteLoop");
    del.setAttribute("aria-label", t("dpDeleteLoop") + " " + bankName(i));
    del.addEventListener("click", (e) => { e.stopPropagation(); dpDeleteBank(i); });
    cell.appendChild(del);
    bankListEl.appendChild(cell);
  });
  appendBankRowCaption("rowLoop");
  refreshRevealEls(); // Loop bank 按钮 DOM 重建后刷新 Reveal 缓存，使刚保存的 Loop 立即参与光效
}

// 序列接龙渲染：完整编辑（拖放/点击换 bank/右键设次数/双击删除 + 两个“+”）
function renderDpSeqSlots() {
  if (!seqSlotsEl) return;
  seqSlotsEl.innerHTML = "";
  dpSeq.forEach((slot, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.slot = i;
    if (slot && slot.type === "bank") {
      btn.className = "seq-slot filled";
      btn.textContent = dpBankLabel(slot.bank);
      btn.appendChild(dpMakeRepDots(slot.repeat));
      btn.setAttribute("aria-label", dpBankLabel(slot.bank) + " ×" + (slot.repeat || 1));
    } else if (slot && slot.type === "rest") {
      btn.className = "seq-slot rest";
      const bars = Math.max(1, slot.bars || 1);
      const rep = Math.max(1, slot.repeat || 1);
      btn.textContent = t("dpRest") + (bars * rep > 1 ? "×" + (bars * rep) : "");
      btn.setAttribute("aria-label", t("dpRest"));
    } else {
      btn.className = "seq-slot";
    }
    if (dpPickingSlot === i) btn.classList.add("pick-target");
    // 长按拖动（Loop 拖入换 bank / 拖动本槽重排，触屏与鼠标统一圆形拖拽）
    btn.addEventListener("pointerdown", (e) => _circleDragBegin(e, { kind: "slot", index: i }, btn));
    // 点击：进入拾取态以换 bank
    btn.addEventListener("click", () => {
      if (dpPickingSlot === i) { dpExitPicking(); return; }
      dpEnterPicking(i);
    });
    btn.addEventListener("dblclick", () => dpClearSeqSlot(i));
    btn.addEventListener("contextmenu", (e) => { e.preventDefault(); dpPromptSeqRepeat(i); });
    seqSlotsEl.appendChild(btn);
  });
  // 单一“+”：点击追加休止槽；把顶部 Loop 拖到此处可追加该 Loop（重排顺序：直接拖动槽位）
  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "slot-add dp-slot-add";
  addBtn.textContent = "+";
  addBtn.title = t("dpSeqAddRest");
  addBtn.setAttribute("aria-label", t("dpSeqAddRest"));
  addBtn.addEventListener("click", dpAddSeqRestSlot);
  seqSlotsEl.appendChild(addBtn);
  lastDpHighlightSlot = -1; // DOM 重建，下次重新评估呼吸高亮
  refreshRevealEls(); // 槽位 DOM 重建后刷新 Reveal 缓存，使已填槽位可被点亮
}

function dpMakeRepDots(repeat) {
  const dots = document.createElement("span");
  dots.className = "slot-repdots";
  const rep = Math.max(1, repeat || 1);
  const shown = Math.min(rep, 4);
  for (let d = 0; d < shown; d++) {
    const dot = document.createElement("i");
    dot.className = "rep-dot";
    dots.appendChild(dot);
  }
  if (rep > 4) {
    const more = document.createElement("i");
    more.className = "rep-num";
    more.textContent = String(rep);
    dots.appendChild(more);
  }
  return dots;
}

// 向接龙槽位写入 bank（i=-2 追加新槽；i>=0 替换；同 bank 递增 repeat）
function dpSetSeqBank(i, bankIdx) {
  if (bankIdx < 0 || bankIdx >= dpBanks.length) return;
  if (i === -2) {
    dpSeq.push({ type: "bank", bank: bankIdx, repeat: 1 });
  } else if (i >= 0 && i < dpSeq.length) {
    const cur = dpSeq[i];
    if (cur && cur.type === "bank" && cur.bank === bankIdx) {
      cur.repeat = Math.min(MAX_SLOT_REPEAT, (cur.repeat || 1) + 1);
    } else {
      dpSeq[i] = { type: "bank", bank: bankIdx, repeat: 1 };
    }
  } else {
    return;
  }
  buildDpArrangement();
  renderDpSeqSlots();
  dpSaveToRhythmSilent();
}

function dpAddSeqLoopSlot() {
  if (dpBanks.length === 0) { dpShowHint(t("dpSaveLoopNeed")); return; }
  dpEnterPicking(-2); // 拾取态：点 Loop → 追加为新槽
}

function dpAddSeqRestSlot() {
  dpSeq.push({ type: "rest", bars: 1, repeat: 1 });
  buildDpArrangement();
  renderDpSeqSlots();
  dpSaveToRhythmSilent();
}

function dpClearSeqSlot(i) {
  if (i < 0 || i >= dpSeq.length) return;
  dpSeq.splice(i, 1);
  if (dpPickingSlot === i) dpPickingSlot = -1;
  buildDpArrangement();
  renderDpSeqSlots();
  dpSaveToRhythmSilent();
}

// 拖动重排接龙槽位顺序（把 from 槽移到 to 槽位置）
function dpMoveSeqSlot(from, to) {
  if (from === to || from < 0 || from >= dpSeq.length || to < 0 || to >= dpSeq.length) return;
  const [item] = dpSeq.splice(from, 1);
  dpSeq.splice(to, 0, item);
  if (dpPickingSlot >= 0) dpPickingSlot = -1;
  buildDpArrangement();
  renderDpSeqSlots();
  dpSaveToRhythmSilent();
}

async function dpPromptSeqRepeat(i) {
  const slot = dpSeq[i];
  if (!slot) return;
  const val = await openDialogModal({
    title: t("setRepeat"),
    message: t("repeatHint"),
    type: "prompt",
    defaultValue: String(slot.repeat || 1),
    confirmText: t("ok"),
    cancelText: t("cancel"),
  });
  if (val === null) return;
  const n = parseInt(val, 10);
  if (Number.isNaN(n)) return;
  slot.repeat = Math.max(1, Math.min(MAX_SLOT_REPEAT, n));
  buildDpArrangement();
  renderDpSeqSlots();
  dpSaveToRhythmSilent();
}

// pad 版拾取态：高亮顶部 Loop 行为可拾
function dpEnterPicking(i) {
  dpPickingSlot = i;
  renderDpSeqSlots();
  if (bankListEl) bankListEl.querySelectorAll(".bank-btn").forEach((b) => b.classList.add("pickable"));
}

function dpExitPicking() {
  dpPickingSlot = -1;
  renderDpSeqSlots();
  if (bankListEl) bankListEl.querySelectorAll(".bank-btn").forEach((b) => b.classList.remove("pickable"));
}

// 接龙播放时更新当前段对应槽位呼吸高亮
var lastDpHighlightSlot = -1;
function dpUpdateSeqSlotHighlight() {
  const entry = dpArrOrder.length ? dpArrOrder[dpArrSeg] : null;
  const slotIdx = entry ? entry.slotIdx : -1;
  if (slotIdx === lastDpHighlightSlot) return;
  lastDpHighlightSlot = slotIdx;
  if (!seqSlotsEl) return;
  seqSlotsEl.querySelectorAll(".seq-slot").forEach((el) => {
    el.classList.toggle("playing-current", Number(el.dataset.slot) === slotIdx && slotIdx >= 0);
  });
}

// 由 dpSeq 展开接龙播放队列与总步数（bank 段 steps=bank.length；rest 段 steps=bars*STEPS）
function buildDpArrangement() {
  dpArrOrder = [];
  dpArrTotal = 0;
  dpSeq.forEach((s, i) => {
    if (!s) return;
    if (s.type === "bank") {
      const bk = dpBanks[s.bank];
      if (!bk) return;
      const steps = Math.max(1, bk.length || dpLayersLength(bk.layers));
      const repeat = Math.max(1, s.repeat || 1);
      dpArrOrder.push({ type: "bank", bank: s.bank, steps, repeat, slotIdx: i });
      dpArrTotal += steps * repeat;
    } else if (s.type === "rest") {
      const steps = Math.max(1, s.bars || 1) * STEPS;
      const repeat = Math.max(1, s.repeat || 1);
      dpArrOrder.push({ type: "rest", steps, repeat, slotIdx: i });
      dpArrTotal += steps * repeat;
    }
  });
  dpArrSeg = 0;
  dpArrSegStep = -1; // advanceStep 先自增再判断：首步落到 (0,0)
  dpArrRepLeft = dpArrOrder[0] ? dpArrOrder[0].repeat : 1;
  dpArrGlobalStep = -1;
}

// 向槽位写入 bank（同 bank 递增重复次数）
function setSlotBank(i, bank) {
  if (i < 0 || i >= sequence.length) return;
  if (bank < 0 || bank >= bankCount) return;
  const cur = sequence[i];
  if (cur && cur.bank === bank) {
    cur.repeat = Math.min(MAX_SLOT_REPEAT, cur.repeat + 1);
  } else {
    sequence[i] = { bank, repeat: 1 };
  }
  buildPlayOrder();
  renderSeqSlots();
  autoSaveCustomRhythm();
}

// 播放中更新序列槽位的呼吸高亮：当前 playSlotIdx 对应槽位加 .playing-current
let lastHighlightSlot = -1;
function updateSeqSlotHighlight() {
  const entry = (seqPlayArrangement && playOrder.length) ? playOrder[playSlotIdx] : null;
  const slotIdx = entry ? entry.slotIdx : -1;
  if (slotIdx === lastHighlightSlot) return;
  lastHighlightSlot = slotIdx;
  const container = document.getElementById("seqSlots");
  if (!container) return;
  container.querySelectorAll(".seq-slot").forEach((el) => {
    el.classList.toggle("playing-current", Number(el.dataset.slot) === slotIdx && slotIdx >= 0);
  });
}

function clearSlot(i) {
  if (i < 0 || i >= sequence.length) return;
  sequence[i] = null;
  buildPlayOrder();
  renderSeqSlots();
  autoSaveCustomRhythm();
}

async function promptSetRepeat(i) {
  const slot = sequence[i];
  if (!slot) return;
  const val = await openDialogModal({
    title: t("setRepeat"),
    message: t("repeatHint"),
    type: "prompt",
    defaultValue: String(slot.repeat),
    confirmText: t("ok"),
    cancelText: t("cancel"),
  });
  if (val === null) return;
  const n = parseInt(val, 10);
  if (Number.isNaN(n)) return;
  slot.repeat = Math.max(1, Math.min(MAX_SLOT_REPEAT, n));
  buildPlayOrder();
  renderSeqSlots();
  autoSaveCustomRhythm();
}

function addBank() {
  if (bankCount >= MAX_BANKS) return;
  ensureBankCount(bankCount + 1);
  buildPlayOrder();
  renderBankList();
}

function addSlot() {
  sequence.push(null);
  renderSeqSlots();
}

// 拖动重排播放序列槽位顺序（把 from 槽移到 to 槽位置）
function moveSeqSlot(from, to) {
  if (from === to || from < 0 || from >= sequence.length || to < 0 || to >= sequence.length) return;
  const [item] = sequence.splice(from, 1);
  sequence.splice(to, 0, item);
  if (pickingSlot >= 0) pickingSlot = -1;
  buildPlayOrder();
  renderSeqSlots();
  autoSaveCustomRhythm();
}

function enterPicking(i) {
  pickingSlot = i;
  renderSeqSlots();
  if (bankListEl) {
    bankListEl.querySelectorAll(".bank-btn").forEach((b) => b.classList.add("pickable"));
  }
}

function exitPicking() {
  pickingSlot = -1;
  renderSeqSlots();
  if (bankListEl) {
    bankListEl.querySelectorAll(".bank-btn").forEach((b) => b.classList.remove("pickable"));
  }
}

// 点击两列以外区域时取消拾取态
if (bankTabs) {
  bankTabs.addEventListener("click", (e) => {
    if (pickingSlot >= 0 && !e.target.closest(".seq-slot") && !e.target.closest(".bank-btn")) {
      exitPicking();
    }
    if (dpPickingSlot !== -1 && !e.target.closest(".seq-slot") && !e.target.closest(".bank-btn") && !e.target.closest(".slot-add")) {
      dpExitPicking();
    }
  });
}

document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
applyTranslations();
updatePanelToggleAria();

initUserSampleManager();
loadCustomPatterns();
loadDpRhythms();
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
// 打击模式与音序模式为两种完全独立的模式，不再做任何联动。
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
var dpLoopLayers = []; // 已完成录制的 loop 层：{ grid: 8×N, length, offset }
var dpLoopRecording = false;
var dpLoopCurrent = null; // 正在录制的 loop 层（点击 loop 预备，首次敲击才初始化）
var dpPerfStart = null; // 停止状态下虚拟节拍时钟起点（performance.now）
// 打击模式 loop 双模型：free=自由录制（敲多长算多长）；locked=固定长度（录制时循环常驻）
var dpLoopMode = "free";
var dpLoopBars = 2; // 本次录制层的小节数（1-8，可为任意正整数）
var dpLoopAnchorTime = 0; // 最近一次 step0 的调度音频时刻（对齐用）
var dpLoopRecordStartStep = 0; // 叠录开始时播放头所在 master 步，作为本层 offset
var dpLoopRecordStartTime = 0; // 按下录制的音频时刻（本层内部量化的时间基准）
// —— 打击模式 Loop bank + 接龙序列（与音序 bankStates/sequence 完全隔离，pad 独立一套）——
var dpBanks = [];              // 每个 = 一整段可变长 loop 快照 { name, layers:[{grid,length,offset}], length }
var dpSeq = [];                // 接龙序列：{ type:'bank', bank, repeat } | { type:'rest', bars }
var dpPlayArrangement = false; // 当前回放的是接龙（而非工作区）
var dpReRecordIdx = -1;        // 工作区内被指定“重录”的层下标；-1=普通叠录/新录
var dpEditingBank = -1;        // 当前工作区是从哪个 bank 载入回编辑的（-1=全新）
var dpSelectedBank = -1;       // 顶部 Loop 按钮选中态
var dpPickingSlot = -1;        // pad 序列拾取态：目标槽下标（-1 无）
// 接龙播放游标
var dpArrOrder = []; var dpArrSeg = 0; var dpArrSegStep = 0; var dpArrRepLeft = 1; var dpArrTotal = 0; var dpArrGlobalStep = 0;
// 重音叠录：逐音符吸附到最近已有音符（±DP_ACCENT_SNAP_WIN 步）
var DP_ACCENT_SNAP_WIN = 2;
var dpAccentMode = false;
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
const dpSaveBtn = document.getElementById("dpSaveBtn");
const dpLoopBtn = document.getElementById("dpLoopBtn");
const dpLoopClearBtn = document.getElementById("dpLoopClearBtn");
const dpLoopModeBtn = document.getElementById("dpLoopModeBtn");
const dpLoopUndoBtn = document.getElementById("dpLoopUndoBtn");
const dpSaveLoopBtn = document.getElementById("dpSaveLoopBtn");
const dpArrangePlayBtnEl = document.getElementById("dpArrangePlayBtn");
const dpAccentBtn = document.getElementById("dpAccentBtn");
const dpLayerChipsEl = document.getElementById("dpLayerChips");
const dpBeatNumbersEl = document.getElementById("dpBeatNumbers");
const dpKeymapBtn = document.getElementById("dpKeymapBtn");
const modeSwitchEl = document.getElementById("modeSwitch");

function dpEmptyGrid(width = DP_TOTAL_STEPS) {
  return instruments.map(() => Array(width).fill(0));
}

// 与 grid 同形的 0/1 重音标记网格（仅 grid[r][pos]>0 的格可置 1）
function dpNewAccents(len) {
  return instruments.map(() => Array(Math.max(1, len | 0)).fill(0));
}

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
    if (dpAccentMode) {
      // 重音叠录：吸附到最近已有音符加/取消重音，内部处理发声，不新增音符层
      dpApplyAccentAt(rowIdx, i, channel.key, maxLayer);
    } else {
      playInstrument(instruments[rowIdx], null, layer, channel.key);
      // 实时量化：loop 录制走原始时间戳 + 自动测速；普通打击写入性能缓冲
      dpRecordHitToGrid(rowIdx, i, maxLayer);
    }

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

// locked 固定长度（步数）：小节数 × 每小节步数
function dpFixedLen() {
  return Math.max(STEPS, (Math.floor(dpLoopBars) || 1) * STEPS);
}

// 已建立 loop 的最大长度（叠录时新层对齐到它）
function dpLoopEstablishedLen() {
  let len = 0;
  dpLoopLayers.forEach((l) => {
    const nl = Math.floor(l.length) || 0;
    if (nl > len) len = nl;
  });
  return len;
}

// 把一个音频时刻 at 映射到运行中循环的步位（0..len-1）：以 step0 锚点 + 当前 bpm 量化。
// 用音频时钟统一，容忍 at 落在锚点之前（调度前瞻）经取模回映到本循环末尾。
function dpStepFromAudio(at, len) {
  if (!(len > 0)) return 0;
  const stepDur = 60 / bpm / 4;
  if (!(stepDur > 0)) return 0;
  const loopDur = stepDur * len;
  let phase = at - dpLoopAnchorTime;
  phase = ((phase % loopDur) + loopDur) % loopDur; // [0, loopDur)
  let step = Math.round(phase / stepDur);
  step = ((step % len) + len) % len;
  return step;
}

// 把一个命中写入网格（同格后击覆盖，绝不回叠）
function dpPlaceLoopHit(cur, hit, step, len) {
  const row = hit.row;
  if (row < 0 || row >= cur.grid.length) return;
  if (step < 0 || step >= len) return;
  const maxLayer = Math.max(1, getMaxLayer(row));
  const hitLayer = Math.max(1, Math.min(hit.layer ?? 1, maxLayer));
  cur.grid[row][step] = hitLayer;
}

// locked 数拍用的轻量 click：短促方波，强拍音高/音量略高；走 masterOut。
function dpClick(when, strong) {
  if (!audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = "square";
    osc.frequency.value = strong ? 1500 : 900;
    const t0 = Math.max(when, audioCtx.currentTime);
    const peak = strong ? 0.16 : 0.09;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + 0.001);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.05);
    osc.connect(g);
    g.connect(masterOut || audioCtx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.06);
  } catch (e) {}
}

// locked 录第一遍时的视觉拍子脉冲（与 click 同步）：闪一下 #dpBeatDot
function dpPulseBeatDot(strong) {
  const el = document.getElementById("dpBeatDot");
  if (!el) return;
  el.classList.remove("beat", "beat-strong");
  void el.offsetWidth; // 重置动画
  el.classList.add(strong ? "beat-strong" : "beat");
}

// 面板拍号（1 2 3 4）显隐：仅锁定模式且传输在跑/录制中时显示
function dpRefreshBeatNumbers() {
  const el = dpBeatNumbersEl;
  if (!el) return;
  const show = dpPadModeActive && ((dpLoopMode === "locked" && (isPlaying || dpLoopRecording)) || (dpPlayArrangement && isPlaying));
  el.classList.toggle("show", show);
  if (!show) {
    el.querySelectorAll(".beat-digit").forEach((s) => s.classList.remove("active"));
  }
}

// 当前拍高亮（每小节 4 拍）+ 多小节时显示“小节 x/N”
function dpUpdateBeatNumbers(step) {
  const el = dpBeatNumbersEl;
  if (!el || !el.classList.contains("show")) return;
  const digits = el.querySelectorAll(".beat-digit");
  const inBar = ((step % STEPS) + STEPS) % STEPS;
  const beat = Math.min(digits.length - 1, Math.floor(inBar / 4));
  for (let i = 0; i < digits.length; i++) digits[i].classList.toggle("active", i === beat);
  // 小节计数（总小节 >1 才显示）：总数按 master 全局跨度，非本层长度
  const barEl = el.querySelector(".dp-bar-indicator");
  if (barEl) {
    let total;
    let bar;
    if (dpPlayArrangement) {
      // 接龙：总长取展开时间线，当前小节按全局步计算
      total = Math.max(1, Math.ceil(dpArrTotal / STEPS));
      bar = Math.min(total, Math.floor(((step % dpArrTotal) + dpArrTotal) % dpArrTotal / STEPS) + 1);
    } else {
      let masterLen = dpPlayheadLoopLength();
      if (dpLoopCurrent) {
        const projEnd = (dpLoopCurrent.offset || 0) + Math.max(1, dpLoopCurrent.length || 0);
        if (projEnd > masterLen) masterLen = projEnd;
      }
      total = Math.max(1, Math.ceil(masterLen / STEPS));
      bar = Math.min(total, Math.floor(step / STEPS) + 1);
    }
    if (total > 1) {
      barEl.textContent = bar + "/" + total;
      barEl.classList.add("show");
    } else {
      barEl.classList.remove("show");
      barEl.textContent = "";
    }
  }
}

// 在 rowIdx 行、距 masterStep ±win 的圆形窗口内，找最近的“已有音符”格；命中返回 {li,pos}，否则 null
function dpAccentNearestNote(rowIdx, masterStep, win) {
  const L = dpPlayheadLoopLength();
  if (L <= 0 || !dpLoopLayers.length) return null;
  const ts = ((masterStep % L) + L) % L;
  for (let d = 0; d <= win; d++) {
    const deltas = d === 0 ? [0] : [-d, d];
    for (const delta of deltas) {
      const m = (((ts + delta) % L) + L) % L;
      for (let li = 0; li < dpLoopLayers.length; li++) {
        const layer = dpLoopLayers[li];
        if (rowIdx < 0 || rowIdx >= layer.grid.length) continue;
        const off = layer.offset || 0, len = Math.max(1, layer.length || 0);
        if (m < off) continue;
        const pos = (m - off) % len;
        if (layer.grid[rowIdx][pos] > 0) return { li, pos };
      }
    }
  }
  return null;
}

// 重音叠录：按当前播放头时刻吸附到该 pad 行最近的已有音符，只叠加（置 1）不取消。
// 不新增音符层；命中才发声反馈，未命中仅提示。要求传输在跑且处于工作区（非接龙/非录制）。
function dpApplyAccentAt(rowIdx, padIndex, channelKey, maxLayer) {
  const L = dpPlayheadLoopLength();
  if (!audioCtx || !isPlaying || dpPlayArrangement || dpLoopRecording || L <= 0 || !dpLoopLayers.length) {
    dpShowHint(t("dpAccentNeedWorkspace"));
    return;
  }
  const tapStep = dpStepFromAudio(audioCtx.currentTime, L);
  const tgt = dpAccentNearestNote(rowIdx, tapStep, DP_ACCENT_SNAP_WIN);
  if (!tgt) { dpShowHint(t("dpAccentNoNote")); return; }
  const layer = dpLoopLayers[tgt.li];
  // 确保 accents 存在且与当前行/长度对齐（旧数据或长度变化时补齐）
  if (!Array.isArray(layer.accents) || layer.accents.length !== instruments.length) {
    layer.accents = dpNewAccents(layer.length);
  }
  const rowLen = Math.max(1, layer.length | 0);
  if (!Array.isArray(layer.accents[rowIdx]) || layer.accents[rowIdx].length < rowLen) {
    layer.accents[rowIdx] = Array(rowLen).fill(0);
  }
  // 只叠加不取消：录制中敲到已带重音的音符仍保持重音
  layer.accents[rowIdx][tgt.pos] = 1;
  // 反馈发声：峰值预览（重音）
  playInstrument(instruments[rowIdx], null, maxLayer, channelKey, undefined, true);
  dpSaveToRhythmSilent();
}

// 记录进行中的 loop 层。打击模式与音序完全独立：
// 按下 loop 只是预备，首次敲击定时间基准，再次按下 loop 结束。
// free 首遍用相对时间；locked/叠录用音频时钟对齐到正在播放的循环起点。不使用自动测速。
function dpRecordHitToGrid(rowIdx, padIndex, maxLayer) {
  if (!dpLoopRecording) return;
  const now = performance.now();
  const at = audioCtx ? audioCtx.currentTime : null;
  if (!dpLoopCurrent) {
    dpPerfStart = now;
    // 初始网格宽度按当前上下文：locked=固定长度；free 叠录=既有长度；否则 STEPS
    let initLen = STEPS;
    if (dpLoopMode === "locked") initLen = dpFixedLen();
    else if (dpLoopLayers.length > 0) initLen = dpLoopEstablishedLen() || STEPS;
    dpLoopCurrent = {
      grid: dpEmptyGrid(initLen),
      accents: dpNewAccents(initLen),
      rawHits: [],
      startT: now,
      lastLocal: -1,
      length: initLen,
    };
  }
  // 记录 pad 当前选定的实际层级，回放时据此发声（而非命中计数），避免层泄漏/串音
  const hitLayer = Math.max(1, Math.min(dpPadLayers[padIndex], maxLayer));
  dpLoopCurrent.rawHits.push({ row: rowIdx, t: now, at, layer: hitLayer });
  dpQuantizeLoopCurrent(); // 量化并重建 loop 层网格
}

// 按当前上下文三选一量化，重建当前录制层网格（仅 loop 层，绝不写入音序网格）。
function dpQuantizeLoopCurrent() {
  const cur = dpLoopCurrent;
  if (!cur) return;
  const alignedClock = isPlaying && dpLoopAnchorTime > 0;

  // A) locked：本层独立长度 + offset。内部量化用“相对按下时刻的经过步数”
  //    （与主循环长度无关，允许本层比现有循环更长、跨多个旧循环）；offset 则按音频时钟定主循环位
  if (dpLoopMode === "locked") {
    const len = dpFixedLen();                  // 本层小节数 × STEPS
    const offset = dpLoopRecordStartStep || 0;  // 叠录起始步（首层为 0）
    const stepDur = 60 / bpm / 4;               // 每步时长（秒）
    cur.length = len;
    cur.offset = offset;
    cur.grid = dpEmptyGrid(len);
    cur.accents = dpNewAccents(len);
    let last = -1;
    cur.rawHits.forEach((hit) => {
      const at = hit.at != null ? hit.at : dpLoopRecordStartTime;
      let local = stepDur > 0 ? Math.round((at - dpLoopRecordStartTime) / stepDur) : 0;
      if (!(local >= 0)) local = 0;
      const step = ((local % len) + len) % len;
      dpPlaceLoopHit(cur, hit, step, len);
      if (step > last) last = step;
    });
    cur.lastLocal = last;
    return;
  }

  // B) free 叠录（已有层且正在播放）：对齐到既有循环长度与起点
  if (dpLoopLayers.length > 0 && alignedClock) {
    const len = dpLoopEstablishedLen() || STEPS;
    cur.length = len;
    cur.grid = dpEmptyGrid(len);
    cur.accents = dpNewAccents(len);
    let last = -1;
    cur.rawHits.forEach((hit) => {
      const at = hit.at != null ? hit.at : dpLoopAnchorTime;
      const step = dpStepFromAudio(at, len);
      dpPlaceLoopHit(cur, hit, step, len);
      if (step > last) last = step;
    });
    cur.lastLocal = last;
    return;
  }

  // C) free 首遍：以首个命中为第 0 步，绝对步不回绕，长度向上取整到整小节
  const stepDurMs = 60000 / bpm / 4;
  let maxStep = -1;
  cur.rawHits.forEach((hit) => {
    let step = Math.round((hit.t - cur.startT) / stepDurMs);
    if (!(step >= 0)) step = 0;
    hit.qStep = step;
    if (step > maxStep) maxStep = step;
  });
  const length = maxStep < 0 ? STEPS : Math.max(STEPS, (Math.floor(maxStep / STEPS) + 1) * STEPS);
  cur.length = length;
  cur.grid = dpEmptyGrid(length);
  cur.accents = dpNewAccents(length);
  cur.lastLocal = maxStep;
  cur.rawHits.forEach((hit) => dpPlaceLoopHit(cur, hit, hit.qStep, length));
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

/* ---------- 播放闪烁（loop 自动播放：只闪 pad 上的小圆点） ---------- */
function dpUpdateSoundingPads(step) {
  if (!dpPadModeActive) return;
  const soundingRows = new Set();
  // loop 层当前步有声音的行（各层按自身长度取模，支持超出 16 步的长 loop）
  dpLoopLayers.forEach((layer) => {
    const len = Math.max(1, layer.length);
    const ls = ((step % len) + len) % len;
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
  for (let b = 0; b < bankStates.length; b++) {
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
  return b < bankStates.length ? bankStates[b][rowIdx][c] : 0;
}
function dpSetGlobal(rowIdx, g, val) {
  const b = Math.floor(g / STEPS);
  const c = g % STEPS;
  if (b < bankStates.length) bankStates[b][rowIdx][c] = val;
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
    ensureBankCount(Math.max(bankCount, BANKS)); // 合并时间线跨 BANKS 组网格，先扩容避免越界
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

// 保存为打击节奏（独立命名空间 dpRhythms，不触碰音序 bankStates / customPatterns）
// 节奏的核心是「接龙内容」：已存的各 Loop bank + 接龙序列 dpSeq；工作区 layers 仅作草稿一并保存。
// 存为 Loop 会清空工作区，故此处不能以 layers 是否有内容作为可保存的判据。
async function dpSaveToRhythm() {
  const hasArrangement = dpBanks.length > 0 || dpSeq.length > 0;
  if (!dpLoopLayers.length && !hasArrangement) {
    dpShowHint(t("dpSaveEmpty"));
    return;
  }
  const defaultName = getUniqueDpRhythmName();
  const name = await openDialogModal({
    title: t("dpSaveRhythm"),
    type: "prompt",
    defaultValue: defaultName,
    confirmText: t("save"),
    cancelText: t("cancel"),
  });
  if (name === null) return;
  const trimmed = name.trim();
  if (!trimmed) return;
  dpRhythms[trimmed] = {
    layers: dpLoopLayers.map((l) => ({ grid: l.grid, length: l.length, offset: l.offset || 0, accents: l.accents || dpNewAccents(l.length) })),
    banks: dpSerializeBanks(),
    seq: dpSerializeSeq(),
    bpm,
    kit: currentKit,
    mode: dpLoopMode,
    bars: dpLoopBars,
    createdAt: Date.now(),
  };
  dpCurrentRhythm = trimmed;
  saveDpRhythmsToStorage();
  renderRhythmChips();
  selectDpRhythmChip(trimmed);
}

// banks 序列化：去 grid 之外的冗余（保留 grid/length/offset），每层不带 rawHits
function dpSerializeBanks() {
  return dpBanks.map((bk) => ({
    name: bk.name,
    length: bk.length || dpLayersLength(bk.layers),
    layers: (bk.layers || []).map((l) => ({ grid: l.grid, length: l.length, offset: l.offset || 0, accents: l.accents || dpNewAccents(l.length) })),
  }));
}
// seq 序列化：原样（{type,bank,repeat}|{type,bars}），bank 下标越界则剔除
function dpSerializeSeq() {
  return dpSeq.map((s) => {
    if (!s) return null;
    if (s.type === "bank") {
      if (s.bank < 0 || s.bank >= dpBanks.length) return null;
      return { type: "bank", bank: s.bank, repeat: Math.max(1, s.repeat | 0) };
    }
    if (s.type === "rest") return { type: "rest", bars: Math.max(1, s.bars | 0), repeat: Math.max(1, s.repeat | 0) };
    return null;
  }).filter((s) => s);
}
// 静默持久化：仅当已有当前节奏时，把 banks/seq/layers 写回，不弹命名框
function dpSaveToRhythmSilent() {
  if (!dpCurrentRhythm || !dpRhythms[dpCurrentRhythm]) return;
  dpRhythms[dpCurrentRhythm].banks = dpSerializeBanks();
  dpRhythms[dpCurrentRhythm].seq = dpSerializeSeq();
  dpRhythms[dpCurrentRhythm].layers = dpLoopLayers.map((l) => ({ grid: l.grid, length: l.length, offset: l.offset || 0, accents: l.accents || dpNewAccents(l.length) }));
  saveDpRhythmsToStorage();
}
// 从节奏对象还原 dpBanks/dpSeq（旧数据无 banks/seq → 空数组，向后兼容）
function dpRestoreBanksSeq(r) {
  dpBanks = (r && Array.isArray(r.banks)) ? r.banks.map((bk) => ({
    name: bk.name,
    length: bk.length || dpLayersLength(bk.layers),
    layers: dpCloneLayers(bk.layers),
  })) : [];
  dpSeq = (r && Array.isArray(r.seq)) ? r.seq.filter((s) => s && (s.type === "bank" ? (s.bank >= 0 && s.bank < dpBanks.length) : s.type === "rest")).map((s) => {
    if (s.type === "bank") return { type: "bank", bank: s.bank, repeat: Math.max(1, s.repeat | 0) };
    return { type: "rest", bars: Math.max(1, s.bars | 0), repeat: Math.max(1, s.repeat | 0) };
  }) : [];
  dpEditingBank = -1;
  dpSelectedBank = -1;
  dpReRecordIdx = -1;
}

/* ---------- Loop：分层叠加录制 ---------- */
// 点击 loop：预备录制（不开始计时、不自动播放）——首次敲击才正式开录，
// 第一声 = 第 0 步，避免预备期间的停顿把鼓点堆到时间线末尾。
// 再次点击：停止录制（也不自动播放）；第三次点击：开始播放已有 loop 并叠加录制新层。
// 录制中的每一次打击实时量化写入当前 loop 层网格（仅存在于打击模式）。
function dpStartLoopRecord() {
  if (dpLoopRecording) return;
  if (dpReRecordIdx < 0 && dpLoopLayers.length >= 8) {
    openDialogModal({
      title: t("tip"),
      message: t("loopMax"),
      type: "alert",
      confirmText: t("ok"),
    });
    return;
  }
  dpLoopRecording = true;
  dpLoopCurrent = null; // 首次敲击时初始化
  // locked 叠录：以按下时刻在 master 循环中的步位作为本层 offset（与命中同一音频时钟）
  dpLoopRecordStartTime = audioCtx ? audioCtx.currentTime : 0;
  if (dpLoopMode === "locked" && dpLoopLayers.length > 0 && isPlaying && audioCtx) {
    // 吸附到小节头（floor）：避免按在非整小节位置造成“1.5 小节”这种错位、且保证主循环恒为整小节
    const rawStep = dpStepFromAudio(dpLoopRecordStartTime, dpPlayheadLoopLength());
    dpLoopRecordStartStep = Math.floor(rawStep / STEPS) * STEPS;
  } else {
    dpLoopRecordStartStep = 0; // 首层（或 free）固定从头开始
  }
  // 重录指定层：沿用该层原 offset，并把本层小节数对齐到该层长度（录制结束时替换而非新增）
  if (dpReRecordIdx >= 0 && dpReRecordIdx < dpLoopLayers.length) {
    const src = dpLoopLayers[dpReRecordIdx];
    dpLoopRecordStartStep = src.offset || 0;
    if (dpLoopMode === "locked") {
      dpLoopBars = Math.max(1, Math.round((src.length || STEPS) / STEPS));
      saveDpLoopPref();
    }
  }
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
    // 长度/对齐已由 dpQuantizeLoopCurrent 按当前模式确定，此处仅收束入已录层
    const srcOffset = (dpReRecordIdx >= 0 && dpReRecordIdx < dpLoopLayers.length) ? (dpLoopLayers[dpReRecordIdx].offset || 0) : 0;
    dpQuantizeLoopCurrent();
    if (dpReRecordIdx >= 0 && dpReRecordIdx < dpLoopLayers.length) {
      if (dpLoopMode !== "locked") dpLoopCurrent.offset = srcOffset; // free 重录保留原位
      dpLoopLayers[dpReRecordIdx] = dpLoopCurrent; // 替换而非新增
    } else {
      dpLoopLayers.push(dpLoopCurrent);
    }
  }
  dpLoopCurrent = null;
  dpLoopRecording = false;
  dpReRecordIdx = -1;
  dpTapTimes = {};
  dpTapIntervals = {};
  dpUpdateLoopUI();
  if (lightingScheme === "aura") {
    refreshSelectedCenters();
    scheduleRevealUpdate();
  }
}

// 录制状态机（Loop 键与 L 键共用）：
// 录制中→停止（locked 不停传输，循环继续）；未录制→根据模式预备/开始。
function dpToggleLoopRecord() {
  if (dpLoopRecording) {
    dpStopLoopRecord();
    return;
  }
  if (dpLoopMode === "locked") {
    // 固定长度：录制时循环常驻，即使还没有层也启动空网格（+数拍），往运行中的网格 punch
    if (!isPlaying) start();
    dpStartLoopRecord();
  } else {
    // 自由：首遍空录（静音）；已有层则开始播放并在运行循环上叠录
    if (dpLoopLayers.length > 0 && !isPlaying) start();
    dpStartLoopRecord();
  }
}

// 当前模式按钮文案：free=自由；locked=N 小节
function dpLoopModeText() {
  if (dpLoopMode === "locked") {
    const key = "loopBars" + dpLoopBars;
    const s = t(key);
    return s && s !== key ? s : dpLoopBars + " " + t("loopBarsUnit");
  }
  return t("loopModeFree");
}

// 切换录制模式（先停当前录制，避免跨模式脏数据）
function dpSetLoopMode(mode, bars) {
  if (dpLoopRecording) dpStopLoopRecord();
  dpLoopMode = mode;
  if (mode === "locked" && bars) dpLoopBars = bars;
  saveDpLoopPref();
  dpUpdateLoopUI();
}

// 撤销最后一个已录 loop 层
function dpUndoLoopLayer() {
  if (dpLoopRecording) {
    dpShowHint(t("loopUndoRecording"));
    return;
  }
  if (!dpLoopLayers.length) return;
  dpLoopLayers.pop();
  if (dpReRecordIdx >= dpLoopLayers.length) dpReRecordIdx = -1;
  dpUpdateLoopUI();
}

// 工作区层芯片：列出 1..N；点击切换“重录该层”；右键/长按删除该层
function dpRenderLayerChips() {
  if (!dpLayerChipsEl) return;
  const show = dpPadModeActive && dpLoopLayers.length > 0;
  dpLayerChipsEl.hidden = !show;
  if (!show) { dpLayerChipsEl.innerHTML = ""; return; }
  dpLayerChipsEl.innerHTML = "";
  dpLoopLayers.forEach((layer, k) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "dp-layer-chip" + (k === dpReRecordIdx ? " active" : "");
    chip.textContent = String(k + 1);
    chip.title = t("dpReRecordLayer");
    chip.setAttribute("aria-label", t("dpReRecordLayer"));
    chip.setAttribute("aria-pressed", String(k === dpReRecordIdx));
    chip.addEventListener("click", () => dpSelectReRecord(k));
    chip.addEventListener("contextmenu", (e) => { e.preventDefault(); dpDeleteLayer(k); });
    dpLayerChipsEl.appendChild(chip);
  });
}

// 选中某层进入重录态（再点则取消）；录制中不切换
function dpSelectReRecord(k) {
  if (dpLoopRecording) return;
  dpReRecordIdx = (dpReRecordIdx === k) ? -1 : k;
  dpShowHint(dpReRecordIdx >= 0 ? t("dpReRecordLayer") + " " + (k + 1) : "");
  dpRenderLayerChips();
}

// 删除工作区指定层
function dpDeleteLayer(k) {
  if (dpLoopRecording) return;
  if (k < 0 || k >= dpLoopLayers.length) return;
  dpLoopLayers.splice(k, 1);
  if (dpReRecordIdx === k) dpReRecordIdx = -1;
  else if (dpReRecordIdx > k) dpReRecordIdx--;
  dpUpdateLoopUI();
}

let dpLoopMenuEl = null;
function dpCloseLoopMenu() {
  if (dpLoopMenuEl) {
    dpLoopMenuEl.remove();
    dpLoopMenuEl = null;
    document.removeEventListener("click", dpLoopMenuOutside);
  }
}
function dpLoopMenuOutside(e) {
  if (dpLoopMenuEl && !dpLoopMenuEl.contains(e.target)) dpCloseLoopMenu();
}
function dpOpenLoopModeMenu(anchor) {
  dpCloseLoopMenu();
  const menu = document.createElement("div");
  menu.className = "dp-menu dp-loop-menu";
  const title = document.createElement("div");
  title.className = "dp-menu-section-title";
  title.textContent = t("loopModeTitle");
  menu.appendChild(title);
  const opts = [
    { label: t("loopModeFree"), mode: "free", bars: null, sel: dpLoopMode === "free" },
  ];
  // 本层小节数 1-8（任意正整数，非 2 的幂亦可选）
  for (let b = 1; b <= 8; b++) {
    const key = "loopBars" + b;
    const s = t(key);
    const label = s && s !== key ? s : b + " " + t("loopBarsUnit");
    opts.push({ label, mode: "locked", bars: b, sel: dpLoopMode === "locked" && dpLoopBars === b });
  }
  opts.forEach((o) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "dp-menu-opt";
    b.textContent = o.label;
    b.setAttribute("aria-selected", String(o.sel));
    b.addEventListener("click", () => {
      dpSetLoopMode(o.mode, o.bars);
      dpCloseLoopMenu();
    });
    menu.appendChild(b);
  });
  document.body.appendChild(menu);
  dpLoopMenuEl = menu;
  requestAnimationFrame(() => {
    const vv = window.visualViewport;
    const vvLeft = vv ? vv.offsetLeft : 0;
    const vvTop = vv ? vv.offsetTop : 0;
    const vpW = vv ? vv.width : window.innerWidth;
    const vpH = vv ? vv.height : window.innerHeight;
    const rect = anchor.getBoundingClientRect();
    const mw = menu.offsetWidth;
    const mh = menu.offsetHeight;
    const left = clampNum(rect.left + rect.width / 2 - mw / 2, 8, Math.max(8, vpW - mw - 8));
    const top = clampNum(rect.bottom + 6, 8, Math.max(8, vpH - mh - 8));
    menu.style.left = left + vvLeft + "px";
    menu.style.top = top + vvTop + "px";
  });
  setTimeout(() => document.addEventListener("click", dpLoopMenuOutside), 0);
}

// 预备录制时的提示：先敲底鼓定 BPM（或用 TAP 按钮）
let dpHintTimer = null;
function dpShowHint(text) {
  const hint = document.getElementById("dpLoopHint");
  if (!hint) return;
  hint.textContent = text;
  hint.classList.add("show");
  clearTimeout(dpHintTimer);
  dpHintTimer = setTimeout(() => hint.classList.remove("show"), 4500);
}
function dpShowLoopHint() {
  if (dpLoopLayers.length > 0) {
    dpShowHint(t("overdubHint"));
  } else if (dpLoopMode === "locked") {
    dpShowHint(t("lockedFirstTakeHint"));
  } else {
    dpShowHint(t("loopBpmHint"));
  }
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
  dpEditingBank = -1;
  dpSelectedBank = -1;
  dpReRecordIdx = -1;
  dpUpdateLoopUI();
  if (dpPadModeActive) { renderDpBankList(); dpSaveToRhythmSilent(); }
}

/* ---------- 打击节奏持久化与加载 ---------- */
function loadDpRhythms() {
  try {
    const raw = localStorage.getItem(DP_RHYTHM_STORAGE_KEY);
    if (raw) dpRhythms = JSON.parse(raw);
  } catch (e) { dpRhythms = {}; }
}
function saveDpRhythmsToStorage() {
  try { localStorage.setItem(DP_RHYTHM_STORAGE_KEY, JSON.stringify(dpRhythms)); } catch (e) {}
}
// loop 偏好（上次选的模式/小节数）单独存；需在 dpLoopMode/dpLoopBars 声明之后调用
const DP_LOOP_PREF_STORAGE_KEY = "fourfour_dp_loop_pref_v1";
function saveDpLoopPref() {
  try { localStorage.setItem(DP_LOOP_PREF_STORAGE_KEY, JSON.stringify({ mode: dpLoopMode, bars: dpLoopBars })); } catch (e) {}
}
function loadDpLoopPref() {
  try {
    const raw = localStorage.getItem(DP_LOOP_PREF_STORAGE_KEY);
    if (!raw) return;
    const p = JSON.parse(raw);
    if (p && (p.mode === "free" || p.mode === "locked")) dpLoopMode = p.mode;
    if (p && (p.bars === 1 || p.bars === 2 || p.bars === 4)) dpLoopBars = p.bars;
  } catch (e) {}
}
function selectDpRhythmChip(name) {
  document.querySelectorAll(".dp-rhythm-chip").forEach((c) => {
    c.classList.toggle("active", c.dataset.rhythm === name);
  });
}
function getUniqueDpRhythmName() {
  let n = 1;
  while (dpRhythms[t("dpSaveRhythm") + " " + n]) n++;
  return t("dpSaveRhythm") + " " + n;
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
  if (dpLoopUndoBtn) dpLoopUndoBtn.hidden = !dpLoopLayers.length || dpLoopRecording;
  if (dpSaveLoopBtn) {
    dpSaveLoopBtn.hidden = !dpLoopLayers.length;
    const letter = dpEditingBank >= 0 ? bankName(dpEditingBank) : bankName(Math.min(dpBanks.length, MAX_BANKS - 1));
    const letterEl = dpSaveLoopBtn.querySelector(".dp-save-loop-letter");
    if (letterEl) letterEl.textContent = letter;
  }
  if (dpArrangePlayBtnEl) dpArrangePlayBtnEl.hidden = false; // 接龙播放常驻（音序/打击都有，且作为第二行最右列使两排按钮上下对齐）
  if (dpAccentBtn) {
    dpAccentBtn.hidden = !(dpPadModeActive && dpLoopLayers.length > 0);
    dpAccentBtn.classList.toggle("recording", dpAccentMode);
    dpAccentBtn.setAttribute("aria-pressed", String(dpAccentMode));
  }
  if (dpLoopModeBtn) {
    const mt = dpLoopModeBtn.querySelector(".dp-loop-mode-text");
    if (mt) mt.textContent = dpLoopModeText();
    dpLoopModeBtn.classList.toggle("locked", dpLoopMode === "locked");
  }
  dpRenderLayerChips();
  dpRefreshBeatNumbers();
}

/* ---------- 模式切换 ---------- */
function dpSetMode(active) {
  if (dpPadModeActive === active) return;
  dpPadModeActive = active;
  appEl.classList.toggle("pad-mode-active", active);
  // 「保存到节奏」按钮在打击模式下始终可见（保存为打击节奏）
  if (dpSaveBtn) dpSaveBtn.style.display = "";
  if (modeSwitchEl) {
    modeSwitchEl.querySelectorAll(".mode-btn").forEach((b) => {
      const isPad = b.dataset.mode === "pad";
      const on = isPad === active;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });
  }
  if (active) {
    // 进入打击模式：加载打击模式节奏（默认空白），不触碰音序 bankStates
    if (dpCurrentRhythm && dpRhythms[dpCurrentRhythm]) {
      const r = dpRhythms[dpCurrentRhythm];
      dpLoopLayers = r.layers.map((l) => ({ grid: l.grid, length: l.length, offset: l.offset || 0, accents: l.accents || dpNewAccents(l.length) }));
      dpRestoreBanksSeq(r);
      dpLoopMode = r.mode === "locked" ? "locked" : "free";
      if (r.bars) dpLoopBars = r.bars;
    } else {
      dpLoopLayers = [];
      dpRestoreBanksSeq(null);
      dpCurrentRhythm = null;
    }
    selectDpRhythmChip(dpCurrentRhythm);
    dpUpdateLoopUI();
    renderBankList();
    renderSeqSlots();
  } else {
    closeDpMenu();
    dpCloseLoopMenu();
    cancelDpEdit();
    dpCloseKeymap();
    dpAccentMode = false; // 退出打击模式复位重音叠录开关
    if (dpLoopRecording) dpStopLoopRecord(); // 离开打击模式时结束进行中的 loop 录制
    dpPadEls.forEach((el) => el.classList.remove("sounding", "hit"));
    renderBankList(); // 退回音序：顶部栏重渲染为音序 bank/序列
    renderSeqSlots();
    dpUpdateLoopUI(); // 接龙播放按钮已移到顶栏，需显式隐藏（非 .pad-mode 容器）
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
  dpLoopBtn.addEventListener("click", () => dpToggleLoopRecord());
}

if (dpLoopClearBtn) {
  dpLoopClearBtn.addEventListener("click", () => dpClearLoops());
}

if (dpLoopModeBtn) {
  dpLoopModeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dpOpenLoopModeMenu(dpLoopModeBtn);
  });
}

if (dpLoopUndoBtn) {
  dpLoopUndoBtn.addEventListener("click", () => dpUndoLoopLayer());
}

if (dpSaveLoopBtn) {
  dpSaveLoopBtn.addEventListener("click", () => dpSaveAsLoopBank());
}

// 接龙播放：与“播放工作区”互斥（起一个先停另一个）
async function dpToggleArrangePlay() {
  if (isLoadingAudio) return;
  if (isPlaying && dpPlayArrangement) { stop(); return; }
  buildDpArrangement();
  if (!dpArrOrder.length) { dpShowHint(t("dpArrangeEmpty")); return; }
  if (isPlaying) stop(); // 从工作区切到接龙
  dpPlayArrangement = true;
  await start();
}

if (dpArrangePlayBtnEl) {
  dpArrangePlayBtnEl.addEventListener("click", () => {
    if (dpPadModeActive) { dpToggleArrangePlay(); return; }
    // 音序模式：接龙播放 = 按槽位顺序跑整条接龙序列（会随槽位切换 Bank），与主播放（只循环当前 Bank）区分
    if (isLoadingAudio) return;
    if (isPlaying && seqPlayArrangement) { stop(); return; }
    if (isPlaying) stop(); // 正以主播放循环单 Bank：先停再起接龙
    dpPlayArrangement = false;
    seqPlayArrangement = true;
    start();
  });
}

// 重音叠录：像 Loop 录制一样——按下进入录制态（自动起播），跟着循环敲 pad 即时吸附叠加，再按退出。
function dpToggleAccentMode() {
  if (dpAccentMode) {
    dpAccentMode = false; // 退出录制态，保持播放，不强制停
    dpUpdateLoopUI();
    return;
  }
  if (dpPlayArrangement) { dpShowHint(t("dpAccentNeedWorkspace")); return; }
  if (!dpLoopLayers.length) { dpShowHint(t("dpAccentEmpty")); return; }
  if (dpLoopRecording) dpStopLoopRecord(); // 先提交进行中的录音层，再叠重音
  dpPlayArrangement = false;
  if (!isPlaying) start(); // 需听循环、拿 playhead 时刻
  dpAccentMode = true;
  dpUpdateLoopUI();
  dpShowHint(t("dpAccentArmed"));
}

if (dpAccentBtn) {
  dpAccentBtn.addEventListener("click", () => dpToggleAccentMode());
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
  // L 键切换 loop 录制（仅打击模式）
  if (key === "l" && dpPadModeActive) {
    e.preventDefault();
    dpToggleLoopRecord();
    return;
  }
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
loadDpLoopPref(); // 恢复上次 loop 模式/小节数（此处 dpLoopMode/dpLoopBars 已完成声明与初始化）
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

/* ============================================================
   采样管理 Sample Manager（自定义采样）
   - 上传/试听/重命名/删除/分类（分类 = 分配到某个 pad 通道）
   - 元数据存 localStorage，音频 Blob 存 IndexedDB（刷新后仍可用）
   - 分类后的采样作为新音层注入所有套件对应通道，音序器直接可播放
   （状态与元素引用在文件顶部声明）
   ============================================================ */

/* ---------- IndexedDB：存储采样音频 Blob ---------- */
function idbOpen() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(USER_SAMPLE_DB, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(USER_SAMPLE_STORE)) {
        db.createObjectStore(USER_SAMPLE_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
function idb() {
  if (!idbPromise) idbPromise = idbOpen();
  return idbPromise;
}
function idbPutBlob(id, blob) {
  return idb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(USER_SAMPLE_STORE, "readwrite");
        tx.objectStore(USER_SAMPLE_STORE).put(blob, id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      })
  );
}
function idbGetBlob(id) {
  return idb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(USER_SAMPLE_STORE, "readonly");
        const req = tx.objectStore(USER_SAMPLE_STORE).get(id);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      })
  );
}
function idbDeleteBlob(id) {
  return idb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(USER_SAMPLE_STORE, "readwrite");
        tx.objectStore(USER_SAMPLE_STORE).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      })
  );
}

/* ---------- 持久化 ---------- */
function writeUserSamplesNow() {
  try {
    localStorage.setItem(
      USER_SAMPLE_KEY,
      JSON.stringify({
        library: userSampleLib.map((l) => ({
          id: l.id,
          name: l.name,
          size: l.size,
          rel: l.rel,
          folder: l.folder || "",
        })),
        folders: userSampleFolders.map((f) => ({ id: f.id, name: f.name })),
        folderCounter: userFolderCounter,
        channels: userSampleChannels.map((c) => ({
          key: c.key,
          label: c.label,
          labelZh: c.labelZh || "",
          samples: c.samples,
        })),
        counter: userSampleCounter,
        channelCounter: userChannelCounter,
      })
    );
  } catch {}
}

// 会话内只标脏，"保存"时统一落盘
function persistUserSamples() {
  if (smSession) {
    smMarkDirty();
    return;
  }
  writeUserSamplesNow();
}

/* ---------- 注入音序器套件 ---------- */
const isUserLayerUrl = (s) => typeof s === "string" && s.indexOf("blob:") === 0;

function libEntryById(id) {
  return userSampleLib.find((l) => l.id === id) || null;
}

// 将通道采样项解析为可播放 URL：内置是相对路径，用户层则存的是 "usN" id
function resolveSampleRef(ref) {
  if (typeof ref === "string" && /^us\d+$/.test(ref)) {
    const e = libEntryById(ref);
    return e && e.url ? e.url : ref;
  }
  return ref;
}

// 通道采样项的展示名：用户采样显示其上传名，内置层显示文件名
function sampleRefName(ref) {
  if (typeof ref === "string" && /^us\d+$/.test(ref)) {
    const e = libEntryById(ref);
    return e ? (e.missing ? e.name + "（缺失）" : e.name) : ref;
  }
  return String(ref).split("/").pop().split("?")[0] || ref;
}

// 采样重命名后，实时同步右侧鼓组编辑器中所有引用该采样的块名（不重建 DOM，保留滚动位置）
function syncSampleNameInKitEditor(sampleId, name) {
  if (!smKitEditor || !sampleId) return;
  smKitEditor.querySelectorAll('.sm-kit-sample[data-sample-id="' + sampleId + '"]').forEach((chip) => {
    const el = chip.querySelector(".sm-kit-sample-name");
    if (el) {
      el.textContent = name;
      el.title = name;
    }
  });
}

// 从所有鼓组的通道（含内置基础通道与附加通道）移除某个用户采样引用
function removeSampleIdFromKits(id) {
  Object.values(kits).forEach((kit) => {
    if (!kit) return;
    Object.keys(kit.samples || {}).forEach((key) => {
      const arr = kit.samples[key];
      if (Array.isArray(arr)) kit.samples[key] = arr.filter((s) => s !== id);
    });
    Object.values(kit.channels || {}).forEach((list) => {
      (list || []).forEach((ch) => {
        if (Array.isArray(ch.samples)) ch.samples = ch.samples.filter((s) => s !== id);
      });
    });
  });
}

// 将用户通道注入每个套件的 channels.user 分组，
// 使自定义通道出现在通道选择菜单（morph 菜单）并可被音序器调用
function syncUserSamplesToKits() {
  // 1) 清理旧的"分类注入"残留（blob URL 直接塞进标准通道 samples）
  Object.values(kits).forEach((kit) => {
    if (!kit || !kit.samples) return;
    Object.keys(kit.samples).forEach((key) => {
      const arr = kit.samples[key];
      if (Array.isArray(arr)) kit.samples[key] = arr.filter((s) => !isUserLayerUrl(s));
    });
  });
  // 2) 重建用户通道分组（key 唯一，直接用 "user" 分组名覆盖旧注入）
  //    层内保留 "usN" id（播放时由 resolveSampleRef 解析为 URL），内置采样层则保留原路径
  const isLoadableLayer = (id) => {
    if (typeof id !== "string" || !id) return false;
    if (/^us\d+$/.test(id)) {
      const e = libEntryById(id);
      return !!(e && !e.missing && e.url);
    }
    return true;
  };
  const injected = userSampleChannels
    .map((ch) => ({
      key: ch.key,
      label: ch.label || ch.key,
      labelZh: ch.labelZh || ch.label || ch.key,
      samples: (ch.samples || []).filter(isLoadableLayer),
    }))
    .filter((ch) => ch.samples.length > 0);
  Object.values(kits).forEach((kit) => {
    if (!kit) return;
    if (!kit.channels) kit.channels = {};
    kit.channels.user = injected;
  });
}

function refreshUserSampleUI() {
  syncDomToBank();
  buildTrackVolumes();
  dpRefreshPads();
  updateVisualization();
  refreshSelectedCenters();
  scheduleRevealUpdate();
}

/* ---------- 启动加载 ---------- */
// 旧版数据迁移：把按标准通道分类（cat）的采样转成用户通道，避免旧音层丢失
function migrateOldCatData() {
  const withCat = userSampleLib.filter((l) => l.cat);
  if (!withCat.length || userSampleChannels.length) return;
  const groups = {};
  withCat.forEach((l) => {
    (groups[l.cat] = groups[l.cat] || []).push(l.id);
  });
  Object.keys(groups).forEach((cat) => {
    userSampleChannels.push({
      key: "uc" + (++userChannelCounter),
      label: t(cat),
      labelZh: t(cat),
      samples: groups[cat],
    });
  });
  withCat.forEach((l) => {
    l.cat = "";
  });
}

async function loadUserSamples() {
  try {
    const saved = JSON.parse(localStorage.getItem(USER_SAMPLE_KEY) || "null");
    if (saved && Array.isArray(saved.library)) {
      userSampleLib = saved.library.map((l) => ({
        id: l.id,
        name: l.name || "sample",
        size: l.size || 0,
        rel: l.rel || "user://" + l.id,
        cat: l.cat || "", // 旧字段，迁移后清空
        folder: l.folder || "",
        url: "",
        missing: true,
      }));
      userSampleCounter = saved.counter || userSampleLib.length;
    }
    if (saved && Array.isArray(saved.folders)) {
      userSampleFolders = saved.folders
        .filter((f) => f && f.id)
        .map((f) => ({ id: String(f.id), name: f.name || "未命名文件夹" }));
      userFolderCounter = saved.folderCounter || userSampleFolders.reduce(
        (m, f) => Math.max(m, parseInt(String(f.id).replace(/^uf/, ""), 10) || 0), 0);
      // 引用了不存在文件夹的采样归回根目录
      const validIds = new Set(userSampleFolders.map((f) => f.id));
      userSampleLib.forEach((l) => {
        if (l.folder && !validIds.has(l.folder)) l.folder = "";
      });
    }
    if (saved && Array.isArray(saved.channels)) {
      userSampleChannels = saved.channels.map((c) => ({
        key: c.key,
        label: c.label || c.key,
        labelZh: c.labelZh || "",
        samples: Array.isArray(c.samples) ? c.samples.slice() : [],
      }));
      userChannelCounter = saved.channelCounter || userSampleChannels.length;
    }
    migrateOldCatData();
    persistUserSamples();
    await Promise.all(
      userSampleLib.map(async (l) => {
        try {
          const blob = await idbGetBlob(l.id);
          if (blob) {
            l.url = URL.createObjectURL(blob);
            l.missing = false;
          }
        } catch {}
      })
    );
  } catch {}
  syncUserSamplesToKits();
  // 初始构建（同步）已完成后，刷新 pad 显示，让自定义通道生效
  try {
    refreshUserSampleUI();
  } catch {}
}

/* ---------- 上传 ---------- */
function sanitizeFilename(name) {
  const base = name.replace(/\.[a-z0-9]+$/i, "");
  const ext = (name.match(/\.[a-z0-9]+$/i) || [""])[0];
  const safe = base.replace(/[^a-zA-Z0-9._-]+/g, "_").replace(/^_+|_+$/g, "");
  return (safe || "sample") + ext.toLowerCase();
}

async function smAddFiles(files) {
  const accepted = /\.(wav|mp3|ogg|m4a|aac|flac|mp4|aif|aiff)$/i;
  let added = 0;
  const list = Array.from(files || []);
  for (const file of list) {
    const ok = accepted.test(file.name) || (file.type && file.type.indexOf("audio/") === 0);
    if (!ok) continue;
    const id = "us" + (++userSampleCounter);
    const entry = {
      id,
      name: file.name,
      size: file.size,
      rel: "user://" + sanitizeFilename(file.name),
      url: URL.createObjectURL(file),
      missing: false,
      folder: "",
    };
    try {
      await idbPutBlob(id, file);
      added++;
    } catch {}
    userSampleLib.push(entry);
    // 会话内新增：记录以便"恢复默认"时回滚
    if (smSession) smSession.addedSampleIds.push(id);
  }
  persistUserSamples();
  syncUserSamplesToKits();
  renderUserSampleList();
  refreshUserSampleUI();
  if (added) setSmStatus(t("smSaved"), false);
  else if (list.length) setSmStatus(t("smFileRejected"), true);
}

/* ---------- 试听 ---------- */
// 通用单次音频试听：解码并播放一次，自动释放
async function previewAudioUrl(url) {
  if (!url) return;
  await ensureAudio();
  try {
    const res = await fetch(url);
    const arr = await res.arrayBuffer();
    const buf = await audioCtx.decodeAudioData(arr);
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.8, audioCtx.currentTime + 0.008);
    src.connect(g);
    g.connect(masterOut || audioCtx.destination);
    src.start();
  } catch (e) {
    setSmStatus(t("smDecodeFail"), true);
  }
}

function updateUserPreviewButtons() {
  document.querySelectorAll(".sm-play").forEach((btn) => {
    const isActive = currentPreviewId && btn.dataset.id === currentPreviewId;
    btn.classList.toggle("playing", !!isActive);
    btn.dataset.active = isActive ? "1" : "0";
  });
}

async function toggleUserPreview(entry, btn) {
  if (userPreviewSrc) {
    try { userPreviewSrc.stop(); } catch {}
    userPreviewSrc = null;
    currentPreviewId = null;
  }
  if (btn.dataset.active === "1") {
    updateUserPreviewButtons();
    return;
  }
  if (entry.missing) {
    setSmStatus(t("smMissing"), true);
    return;
  }
  await ensureAudio();
  try {
    const res = await fetch(entry.url);
    const arr = await res.arrayBuffer();
    const buf = await audioCtx.decodeAudioData(arr);
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.8, audioCtx.currentTime + 0.008);
    src.connect(g);
    g.connect(masterOut || audioCtx.destination);
    src.onended = () => {
      userPreviewSrc = null;
      currentPreviewId = null;
      updateUserPreviewButtons();
    };
    src.start();
    userPreviewSrc = src;
    currentPreviewId = entry.id;
    updateUserPreviewButtons();
  } catch (e) {
    setSmStatus(t("smDecodeFail"), true);
  }
}

/* ---------- 列表渲染 ---------- */

// 枚举所有内置鼓组的采样音频（去重，保留首次出现的鼓组名作为来源标签）
let builtinSamplesCache = null;
function getBuiltinSamples() {
  if (builtinSamplesCache) return builtinSamplesCache;
  const map = new Map(); // url -> { url, name, kit }
  Object.keys(BUILTIN_KIT_SNAPSHOT).forEach((kitName) => {
    const kit = BUILTIN_KIT_SNAPSHOT[kitName];
    getAllChannelsForKit(kit).forEach((ch) => {
      (ch.samples || []).forEach((url) => {
        if (typeof url !== "string" || map.has(url)) return;
        map.set(url, {
          url,
          name: decodeURIComponent(String(url).split("/").pop().split("?")[0] || url),
          kit: kitName,
        });
      });
    });
  });
  builtinSamplesCache = Array.from(map.values());
  return builtinSamplesCache;
}

// 内置采样试听（与用户采样共用停止/高亮逻辑）
async function toggleBuiltinPreview(bItem, btn) {
  if (userPreviewSrc) {
    try { userPreviewSrc.stop(); } catch {}
    userPreviewSrc = null;
    currentPreviewId = null;
  }
  if (btn.dataset.active === "1") {
    updateUserPreviewButtons();
    return;
  }
  await ensureAudio();
  try {
    const res = await fetch(bItem.url);
    const arr = await res.arrayBuffer();
    const buf = await audioCtx.decodeAudioData(arr);
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.8, audioCtx.currentTime + 0.008);
    src.connect(g);
    g.connect(masterOut || audioCtx.destination);
    src.onended = () => {
      userPreviewSrc = null;
      currentPreviewId = null;
      updateUserPreviewButtons();
    };
    src.start();
    userPreviewSrc = src;
    currentPreviewId = bItem.url;
    updateUserPreviewButtons();
  } catch (e) {
    setSmStatus(t("smDecodeFail"), true);
  }
}

function renderUserSampleList() {
  if (!smLibrary) return;
  const prevScroll = smLibrary.scrollTop;
  smLibrary.innerHTML = "";

  // —— 分区一：我的上传（文件夹 + 根目录采样） ——
  const userSec = document.createElement("div");
  userSec.className = "sm-lib-section user";
  const userHead = document.createElement("h4");
  userHead.className = "sm-section-title";
  userHead.textContent = t("smUploadedSamples");
  const newFolderBtn = document.createElement("button");
  newFolderBtn.type = "button";
  newFolderBtn.className = "sm-folder-add";
  newFolderBtn.textContent = "+ " + t("smNewFolder");
  newFolderBtn.title = t("smNewFolder");
  newFolderBtn.addEventListener("click", () => promptNewFolder(userSec));
  userHead.appendChild(newFolderBtn);
  userSec.appendChild(userHead);

  userSampleFolders.forEach((folder) => {
    const items = userSampleLib.filter((l) => l.folder === folder.id);
    userSec.appendChild(buildUserFolder(folder, items));
  });

  // 根目录：作为可接收拖回的"根文件夹"
  const rootItems = userSampleLib.filter((l) => !l.folder || !userSampleFolders.some((f) => f.id === l.folder));
  userSec.appendChild(buildUserRoot(rootItems));
  smLibrary.appendChild(userSec);

  // —— 分区二：内置采样（按鼓组分文件夹，可折叠；异常不影响上方上传区） ——
  try {
    const builtinSec = document.createElement("div");
    builtinSec.className = "sm-lib-section builtin";
    const builtinHead = document.createElement("h4");
    builtinHead.className = "sm-section-title";
    builtinHead.textContent = t("smBuiltinSamples");
    builtinSec.appendChild(builtinHead);
    const groups = new Map(); // kit 名 -> 采样数组
    getBuiltinSamples().forEach((bItem) => {
      if (!groups.has(bItem.kit)) groups.set(bItem.kit, []);
      groups.get(bItem.kit).push(bItem);
    });
    groups.forEach((items, kitName) => {
      builtinSec.appendChild(buildBuiltinFolder(kitName, items));
    });
    smLibrary.appendChild(builtinSec);
  } catch (err) {
    console.error("内置采样区渲染失败:", err);
  }

  smLibrary.scrollTop = prevScroll;
  updateUserPreviewButtons();
}

/* ---------- 用户采样文件夹 ---------- */

function folderById(id) {
  return userSampleFolders.find((f) => f.id === id) || null;
}

function smMarkFolderDirty() {
  if (smSession) smMarkDirty();
  else writeUserSamplesNow();
}

// 行内输入通用提交逻辑：Enter 直接提交（不经 blur，避免竞态），失焦提交，Esc 取消；
// isComposing 守卫防止中文输入法按 Enter 确认候选词时误提交空值
function attachInlineCommit(input, onCommit) {
  let done = false;
  const commit = () => {
    if (done) return;
    done = true;
    onCommit(input.value.trim());
  };
  input.addEventListener("keydown", (e) => {
    if (e.isComposing || e.keyCode === 229) return; // IME 合成中：Enter 是确认候选词，不提交
    if (e.key === "Enter") {
      e.preventDefault();
      commit();
    } else if (e.key === "Escape") {
      done = true;
      onCommit("");
    }
  });
  input.addEventListener("blur", commit);
}

// 新建文件夹：标题栏按钮点击后行内输入
function promptNewFolder(container) {
  if (container.querySelector(".sm-folder-new-input")) return;
  const input = document.createElement("input");
  input.type = "text";
  input.className = "sm-input sm-folder-new-input";
  input.placeholder = t("smFolderNamePrompt");
  input.autocomplete = "off";
  attachInlineCommit(input, (name) => {
    if (name) {
      userSampleFolders.push({ id: "uf" + (++userFolderCounter), name });
      smMarkFolderDirty();
    }
    renderUserSampleList();
  });
  const title = container.querySelector(".sm-section-title");
  if (title) title.insertAdjacentElement("afterend", input);
  else container.insertBefore(input, container.firstChild);
  // 延迟聚焦：等按钮 click 事件链结束，防止浏览器把焦点移回按钮导致立即 blur
  setTimeout(() => input.focus(), 0);
}

// 行内重命名文件夹
function startFolderRename(folderEl, labelEl, folder) {
  if (folderEl.querySelector("input.sm-input")) return;
  const input = document.createElement("input");
  input.type = "text";
  input.className = "sm-input";
  input.value = folder.name;
  input.autocomplete = "off";
  labelEl.style.display = "none";
  folderEl.insertBefore(input, labelEl.nextSibling);
  input.focus();
  input.select();
  attachInlineCommit(input, (name) => {
    if (name && name !== folder.name) {
      folder.name = name;
      smMarkFolderDirty();
    }
    renderUserSampleList();
  });
}

// 删除文件夹：其中的采样移回根目录
async function deleteFolder(folder) {
  const cnt = userSampleLib.filter((l) => l.folder === folder.id).length;
  const ok = await openDialogModal({
    title: t("tip"),
    message: cnt
      ? "确定删除文件夹「" + folder.name + "」吗？其中的 " + cnt + " 个采样将移回根目录。"
      : "确定删除文件夹「" + folder.name + "」吗？",
    type: "confirm",
    confirmText: t("smDelete"),
    confirmClass: "danger",
  });
  if (!ok) return;
  userSampleLib.forEach((l) => { if (l.folder === folder.id) l.folder = ""; });
  userSampleFolders = userSampleFolders.filter((f) => f.id !== folder.id);
  smMarkFolderDirty();
  renderUserSampleList();
}

// 把用户采样移动到某文件夹（'' = 根目录）
function moveSampleToFolder(sampleId, folderId) {
  const entry = libEntryById(sampleId);
  if (!entry) return false;
  const target = folderId && folderById(folderId) ? folderId : "";
  if ((entry.folder || "") === target) return false;
  entry.folder = target;
  smMarkFolderDirty();
  return true;
}

// 用户采样文件夹：可折叠 + 重命名 + 删除 + 接收采样拖入
function buildUserFolder(folder, items) {
  const el = document.createElement("details");
  el.className = "sm-folder user-folder";
  el.dataset.folderId = folder.id;

  const summary = document.createElement("summary");
  summary.className = "sm-folder-summary";
  const icon = document.createElement("span");
  icon.className = "sm-folder-icon";
  icon.setAttribute("aria-hidden", "true");
  const label = document.createElement("span");
  label.className = "sm-folder-label";
  label.textContent = folder.name;
  label.title = folder.name;
  const count = document.createElement("span");
  count.className = "sm-folder-count";
  count.textContent = String(items.length);

  const renameBtn = document.createElement("button");
  renameBtn.type = "button";
  renameBtn.className = "sm-folder-action";
  renameBtn.textContent = "\u270E";
  renameBtn.title = t("smRename");
  renameBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    startFolderRename(summary, label, folder);
  });

  const delBtn = document.createElement("button");
  delBtn.type = "button";
  delBtn.className = "sm-folder-action danger";
  delBtn.textContent = "\u00D7";
  delBtn.title = t("smDelete");
  delBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    deleteFolder(folder);
  });

  summary.append(icon, label, count, renameBtn, delBtn);

  // 拖入采样 → 移入该文件夹
  summary.addEventListener("dragover", (e) => {
    if (!e.dataTransfer) return;
    const types = Array.from(e.dataTransfer.types || []);
    if (!types.includes("userfolder/move")) return;
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = "move";
    summary.classList.add("drop-target");
  });
  summary.addEventListener("dragleave", () => summary.classList.remove("drop-target"));
  summary.addEventListener("drop", (e) => {
    const sid = e.dataTransfer.getData("userfolder/move");
    summary.classList.remove("drop-target");
    if (!sid) return;
    e.preventDefault();
    e.stopPropagation();
    if (moveSampleToFolder(sid, folder.id)) renderUserSampleList();
  });

  el.appendChild(summary);

  const body = document.createElement("div");
  body.className = "sm-folder-body";
  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "sm-empty sm-folder-empty";
    empty.textContent = "空文件夹，把采样拖进来";
    body.appendChild(empty);
  }
  items.forEach((entry) => body.appendChild(buildUserSampleItem(entry)));
  el.appendChild(body);
  return el;
}

// 根目录容器：展示未分文件夹的采样，可接收拖回
function buildUserRoot(items) {
  const wrap = document.createElement("div");
  wrap.className = "sm-user-root";
  wrap.dataset.folderId = "";

  const head = document.createElement("div");
  head.className = "sm-user-root-head";
  const label = document.createElement("span");
  label.textContent = t("smRootFolder");
  const count = document.createElement("span");
  count.className = "sm-folder-count";
  count.textContent = String(items.length);
  head.append(label, count);

  head.addEventListener("dragover", (e) => {
    if (!e.dataTransfer) return;
    const types = Array.from(e.dataTransfer.types || []);
    if (!types.includes("userfolder/move")) return;
    e.preventDefault();
    head.classList.add("drop-target");
  });
  head.addEventListener("dragleave", () => head.classList.remove("drop-target"));
  head.addEventListener("drop", (e) => {
    const sid = e.dataTransfer.getData("userfolder/move");
    head.classList.remove("drop-target");
    if (!sid) return;
    e.preventDefault();
    if (moveSampleToFolder(sid, "")) renderUserSampleList();
  });

  wrap.appendChild(head);
  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "sm-empty";
    empty.textContent = t("smNoSamples");
    wrap.appendChild(empty);
  }
  items.forEach((entry) => wrap.appendChild(buildUserSampleItem(entry)));
  return wrap;
}

// 内置采样文件夹：按鼓组分组的可折叠容器（默认收起）
function buildBuiltinFolder(kitName, items) {
  const folder = document.createElement("details");
  folder.className = "sm-folder";

  const summary = document.createElement("summary");
  summary.className = "sm-folder-summary";
  const icon = document.createElement("span");
  icon.className = "sm-folder-icon";
  icon.setAttribute("aria-hidden", "true");
  const label = document.createElement("span");
  label.className = "sm-folder-label";
  label.textContent = kitDisplayName(kitName);
  const count = document.createElement("span");
  count.className = "sm-folder-count";
  count.textContent = String(items.length);
  summary.append(icon, label, count);
  folder.appendChild(summary);

  const body = document.createElement("div");
  body.className = "sm-folder-body";
  items.forEach((bItem) => body.appendChild(buildBuiltinSampleItem(bItem)));
  folder.appendChild(body);
  return folder;
}

// 内置鼓组文件夹标题：中文界面下显示中文名
function kitDisplayName(kitName) {
  if (currentLang === "zh" && typeof KIT_LABELS_ZH === "object" && KIT_LABELS_ZH[kitName]) {
    return KIT_LABELS_ZH[kitName];
  }
  return kitName;
}

// 内置采样条目：试听 + 分配（通道/层级），无重命名与删除
function buildBuiltinSampleItem(bItem) {
  const kit = kits[currentKit];
  const item = document.createElement("div");
  item.className = "sm-item builtin";
  item.draggable = true;
  item.dataset.sampleUrl = bItem.url;
  item.title = bItem.name + " · " + bItem.kit + " · 拖拽到右侧通道即可分配";
  item.addEventListener("dragstart", (e) => {
    try {
      e.dataTransfer.setData("sample/id", bItem.url);
      e.dataTransfer.effectAllowed = "copy";
    } catch (err) {}
    item.classList.add("dragging");
  });
  item.addEventListener("dragend", () => item.classList.remove("dragging"));

  const play = document.createElement("button");
  play.type = "button";
  play.className = "sm-play";
  play.dataset.id = bItem.url;
  play.title = t("smPreview");
  play.textContent = "\u25B6";
  play.addEventListener("click", () => toggleBuiltinPreview(bItem, play));

  const info = document.createElement("div");
  info.className = "sm-info";
  const name = document.createElement("span");
  name.className = "sm-name";
  name.textContent = bItem.name;
  name.title = bItem.name;
  const meta = document.createElement("span");
  meta.className = "sm-meta";
  meta.textContent = bItem.kit;
  info.append(name, meta);

  // 分配到通道 + 层级（与用户采样同一套交互）
  const assignWrap = document.createElement("div");
  assignWrap.className = "sm-assign";

  const chSel = document.createElement("select");
  chSel.className = "sm-cat";
  chSel.setAttribute("aria-label", t("smAssignTo"));
  const noneOpt = document.createElement("option");
  noneOpt.value = "";
  noneOpt.textContent = t("smUnassigned");
  chSel.appendChild(noneOpt);
  (kit ? getAllChannelsForKit(kit) : []).forEach((ch) => {
    const opt = document.createElement("option");
    opt.value = ch.key;
    opt.textContent = channelDisplayName(ch) || ch.label || ch.key;
    chSel.appendChild(opt);
  });

  const layerSel = document.createElement("select");
  layerSel.className = "sm-layer";
  layerSel.setAttribute("aria-label", "选择层级");
  layerSel.hidden = true;

  const assignment = kit ? findSampleAssignment(kit, bItem.url) : null;

  const refreshLayerOptions = (channelKey, selectedIndex) => {
    const access = kit ? channelSampleAccess(kit, channelKey) : null;
    const len = access ? access.arr.length : 0;
    layerSel.innerHTML = "";
    for (let i = 0; i <= len; i += 1) {
      const opt = document.createElement("option");
      opt.value = String(i);
      opt.textContent = i < len ? "第 " + (i + 1) + " 层" : "新增第 " + (i + 1) + " 层";
      layerSel.appendChild(opt);
    }
    const safe = Number.isInteger(selectedIndex) ? Math.min(selectedIndex, len) : len;
    layerSel.value = String(Math.max(0, safe));
  };

  if (assignment) {
    chSel.value = assignment.channelKey;
    refreshLayerOptions(assignment.channelKey, assignment.index);
    layerSel.hidden = false;
  } else {
    chSel.value = "";
  }

  const commitAssign = (layerIndex) => {
    if (!kit || !chSel.value) return;
    if (assignSampleToLayer(kit, chSel.value, bItem.url, layerIndex)) {
      saveKits();
      renderUserSampleList();
      renderKitEditor(kit);
    }
  };

  chSel.addEventListener("change", () => {
    if (!kit) return;
    if (!chSel.value) {
      layerSel.hidden = true;
      if (unassignSampleFromKit(kit, bItem.url)) {
        saveKits();
        renderUserSampleList();
        renderKitEditor(kit);
      }
      return;
    }
    const access = channelSampleAccess(kit, chSel.value);
    const curIdx = access ? access.arr.indexOf(bItem.url) : -1;
    refreshLayerOptions(chSel.value, curIdx === -1 ? Number.MAX_SAFE_INTEGER : curIdx);
    layerSel.hidden = false;
    commitAssign(Number(layerSel.value));
  });
  layerSel.addEventListener("change", () => commitAssign(Number(layerSel.value)));

  assignWrap.appendChild(chSel);
  assignWrap.appendChild(layerSel);

  item.append(play, info, assignWrap);
  return item;
}

// 用户上传采样条目：试听 + 分配 + 重命名 + 删除
function buildUserSampleItem(entry) {
  const kit = kits[currentKit];
  const item = document.createElement("div");
  item.className = "sm-item" + (entry.missing ? " missing" : "");
  item.draggable = true;
  item.dataset.sampleId = entry.id;
  item.title = entry.name + (entry.missing ? "（缺失，需重新上传）" : " · 拖到右侧通道分配，或拖到左侧文件夹归类");
  // 拖拽：sample/id 供右侧鼓组编辑器分配；userfolder/move 供左侧文件夹归类
  item.addEventListener("dragstart", (e) => {
    try {
      e.dataTransfer.setData("sample/id", entry.id);
      e.dataTransfer.setData("userfolder/move", entry.id);
      e.dataTransfer.effectAllowed = "copyMove";
    } catch (err) {}
    item.classList.add("dragging");
  });
  item.addEventListener("dragend", () => item.classList.remove("dragging"));

  const play = document.createElement("button");
  play.type = "button";
  play.className = "sm-play";
  play.dataset.id = entry.id;
  play.title = t("smPreview");
  play.textContent = "\u25B6";
  play.addEventListener("click", () => toggleUserPreview(entry, play));

  const info = document.createElement("div");
  info.className = "sm-info";
  const name = document.createElement("span");
  name.className = "sm-name";
  name.textContent = entry.name;
  name.title = entry.name;
  const meta = document.createElement("span");
  meta.className = "sm-meta";
  meta.textContent = entry.missing ? t("smMissing") : (entry.size / 1024).toFixed(0) + " KB";
  info.append(name, meta);

  // 分配到通道 + 层级：列出当前鼓组的所有通道；选定通道后再选择具体层级
  const assignWrap = document.createElement("div");
  assignWrap.className = "sm-assign";

  const chSel = document.createElement("select");
  chSel.className = "sm-cat";
  chSel.setAttribute("aria-label", t("smAssignTo"));
  const noneOpt = document.createElement("option");
  noneOpt.value = "";
  noneOpt.textContent = t("smUnassigned");
  chSel.appendChild(noneOpt);

  const kitChannels = kit ? getAllChannelsForKit(kit) : [];
  kitChannels.forEach((ch) => {
    const opt = document.createElement("option");
    opt.value = ch.key;
    opt.textContent = channelDisplayName(ch) || ch.label || ch.key;
    chSel.appendChild(opt);
  });
  const newOpt = document.createElement("option");
  newOpt.value = "__new__";
  newOpt.textContent = t("smNewChannelOption");
  chSel.appendChild(newOpt);

  // 第二层：层级选择（选通道后出现）
  const layerSel = document.createElement("select");
  layerSel.className = "sm-layer";
  layerSel.setAttribute("aria-label", "选择层级");
  layerSel.hidden = true;

  const assignment = kit ? findSampleAssignment(kit, entry.id) : null;

  const refreshLayerOptions = (channelKey, selectedIndex) => {
    const access = kit ? channelSampleAccess(kit, channelKey) : null;
    const len = access ? access.arr.length : 0;
    layerSel.innerHTML = "";
    for (let i = 0; i <= len; i += 1) {
      const opt = document.createElement("option");
      opt.value = String(i);
      opt.textContent = i < len ? "第 " + (i + 1) + " 层" : "新增第 " + (i + 1) + " 层";
      layerSel.appendChild(opt);
    }
    const safe = Number.isInteger(selectedIndex) ? Math.min(selectedIndex, len) : len;
    layerSel.value = String(Math.max(0, safe));
  };

  if (assignment) {
    chSel.value = assignment.channelKey;
    refreshLayerOptions(assignment.channelKey, assignment.index);
    layerSel.hidden = false;
  } else {
    chSel.value = "";
  }

  const commitAssign = (layerIndex) => {
    if (!kit || !chSel.value || chSel.value === "__new__") return;
    if (assignSampleToLayer(kit, chSel.value, entry.id, layerIndex)) {
      saveKits();
      renderUserSampleList();
      renderKitEditor(kit);
    }
  };

  chSel.addEventListener("change", () => {
    if (chSel.value === "__new__") {
      chSel.value = assignment ? assignment.channelKey : "";
      // 行内输入新通道名
      const input = document.createElement("input");
      input.type = "text";
      input.className = "sm-input";
      input.placeholder = t("smChannelNamePrompt");
      chSel.parentNode.replaceChild(input, chSel);
      input.focus();
      input.select();
      let newChannelDone = false;
      const saveNewChannel = () => {
        if (newChannelDone) return; // 防止 Enter + blur 重复触发
        newChannelDone = true;
        const chName = input.value.trim();
        if (chName) {
          const ch = addUserChannel(chName);
          if (ch && kit) {
            assignSampleToLayer(kit, ch.key, entry.id, null);
            saveKits();
          }
        }
        renderUserSampleList();
        if (kit) renderKitEditor(kit);
      };
      input.addEventListener("blur", saveNewChannel);
      input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") saveNewChannel();
      });
      return;
    }
    if (!kit) return;
    if (!chSel.value) {
      // 取消分配
      layerSel.hidden = true;
      if (unassignSampleFromKit(kit, entry.id)) {
        saveKits();
        renderUserSampleList();
        renderKitEditor(kit);
      }
      return;
    }
    // 默认层级：若该采样已在此通道，则停留在它当前所在的层；否则追加到末尾
    const access = kit ? channelSampleAccess(kit, chSel.value) : null;
    const curIdx = access ? access.arr.indexOf(entry.id) : -1;
    refreshLayerOptions(chSel.value, curIdx === -1 ? Number.MAX_SAFE_INTEGER : curIdx);
    layerSel.hidden = false;
    commitAssign(Number(layerSel.value));
  });

  layerSel.addEventListener("change", () => {
    commitAssign(Number(layerSel.value));
  });

  assignWrap.appendChild(chSel);
  assignWrap.appendChild(layerSel);

  // 行内重命名：直接输入新名字，Enter 或失焦即生效，无需弹窗确认
  const renameInput = document.createElement("input");
  renameInput.type = "text";
  renameInput.className = "sm-input";
  renameInput.placeholder = t("smRenamePlaceholder");
  renameInput.autocomplete = "off";
  renameInput.setAttribute("aria-label", t("smRename"));
  renameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      commitUserRename(entry, renameInput);
    } else if (e.key === "Escape") {
      renameInput.value = "";
      renameInput.blur();
    }
  });
  renameInput.addEventListener("blur", () => commitUserRename(entry, renameInput, "sample"));

  const del = document.createElement("button");
  del.type = "button";
  del.className = "sm-btn danger";
  del.textContent = "\u00D7";
  del.title = t("smDelete");
  del.addEventListener("click", async () => {
    const ok = await openDialogModal({
      title: t("tip"),
      message: t("smDeleteConfirm"),
      type: "confirm",
      confirmText: t("smDelete"),
      confirmClass: "danger",
    });
    if (ok) {
      removeUserSample(entry.id);
    }
  });

  item.append(play, info, assignWrap, renameInput, del);
  return item;
}


// 提交行内重命名：非空且改名时写入并持久化，只更新名称文本，不重建列表以免打断其他交互
function commitUserRename(entry, input, type = "sample") {
  const val = input.value.trim();
  if (!val) {
    input.value = "";
    return;
  }
  
  if (type === "sample") {
    // 重命名采样
    if (val !== entry.name) {
      entry.name = val;
      persistUserSamples();
      const item = input.closest(".sm-item");
      const nameEl = item ? item.querySelector(".sm-name") : null;
      if (nameEl) nameEl.textContent = val;
      // 实时同步右侧鼓组编辑器中引用该采样的块名
      syncSampleNameInKitEditor(entry.id, val);
    }
  } else if (type === "channel") {
    // 重命名通道
    const channel = userSampleChannels.find(ch => ch.key === entry);
    if (channel && channel.label !== val) {
      channel.label = val;
      channel.labelZh = val;
      persistUserSamples();
      syncUserSamplesToKits();
      renderUserChannels();
      renderUserSampleList();
    }
  } else if (type === "kit") {
    // 重命名鼓组
    if (entry && kits[entry] && kits[entry].name !== val) {
      const oldName = entry;
      kits[val] = kits[oldName];
      delete kits[oldName];
      kits[val].name = val;
      
      // 更新当前套件引用
      if (currentKit && currentKit.name === oldName) {
        currentKit.name = val;
        // 如果在当前鼓组tab，更新显示
        if (!smTabCurrentKit?.hidden) {
          renderCurrentKit();
        }
      }
      
      saveKits();
      renderKits();
      renderUserSampleList();
      renderSampleChips(); // 同步主界面套件按钮
    }
  }
  
  input.value = "";
}

async function removeUserSample(id) {
  const entry = userSampleLib.find((l) => l.id === id);
  if (!entry) return;
  userSampleLib = userSampleLib.filter((l) => l.id !== id);
  // 从所有用户通道的层中移除该采样
  userSampleChannels.forEach((c) => {
    const i = c.samples.indexOf(id);
    if (i !== -1) c.samples.splice(i, 1);
  });
  // 同时清理鼓组通道里对该采样的引用（含内置基础通道拖入的自定义层）
  removeSampleIdFromKits(id);
  // 会话内先记账，"保存"时才真正删除文件；"恢复默认"可完整还原
  await smDeleteSampleBlob(id, entry.url);
  if (entry.url && !smSession) URL.revokeObjectURL(entry.url);
  persistUserSamples();
  saveKits();
  syncUserSamplesToKits();
  renderUserSampleList();
  renderUserChannels();
  refreshUserSampleUI();
  // 同步刷新鼓组编辑器（采样下拉与通道采样块）
  try {
    const k = kits[currentKit];
    if (k && fullscreenSampleManager && !fullscreenSampleManager.hidden) renderKitEditor(k);
  } catch (e) {}
  setSmStatus(t("smRemoved"), false);
}

/* ---------- 状态提示 ---------- */
function setSmStatus(msg, isErr) {
  if (!smStatus) return;
  smStatus.textContent = msg;
  smStatus.classList.toggle("err", !!isErr);
  clearTimeout(smStatusTimer);
  if (msg) {
    smStatusTimer = setTimeout(() => {
      smStatus.textContent = "";
      smStatus.classList.remove("err");
    }, 3200);
  }
}

/* ---------- 通道管理 ---------- */
function addUserChannel(label) {
  const trimmed = (label || "").trim();
  if (!trimmed) return null;
  if (userSampleChannels.some((c) => c.label === trimmed)) {
    setSmStatus(t("smChannelNameExists"), true);
    return null;
  }
  const ch = {
    key: "uc" + (++userChannelCounter),
    label: trimmed,
    labelZh: trimmed,
    samples: [],
  };
  userSampleChannels.push(ch);
  persistUserSamples();
  syncUserSamplesToKits();
  renderUserChannels();
  renderUserSampleList();
  return ch;
}

function renameUserChannel(ch, input) {
  const val = (input.value || "").trim();
  if (!val) {
    input.value = ch.label;
    return;
  }
  if (val !== ch.label) {
    if (userSampleChannels.some((c) => c !== ch && c.label === val)) {
      setSmStatus(t("smChannelNameExists"), true);
      input.value = ch.label;
      return;
    }
    ch.label = val;
    ch.labelZh = val;
    persistUserSamples();
    syncUserSamplesToKits();
    renderUserSampleList();
    refreshUserSampleUI();
  } else {
    input.value = ch.label;
  }
}

async function deleteUserChannel(ch) {
  const ok = await openDialogModal({
    title: t("tip"),
    message: t("smDeleteChannelConfirm"),
    type: "confirm",
    confirmText: t("smDelete"),
    confirmClass: "danger",
  });
  if (ok) {
    userSampleChannels = userSampleChannels.filter((c) => c !== ch);
    persistUserSamples();
    syncUserSamplesToKits();
    renderUserChannels();
    renderUserSampleList();
    refreshUserSampleUI();
    setSmStatus(t("smChannelDeleted"), false);
  }
}

// 把采样分配到通道（移动语义：从原通道移除，加入目标通道；空 key 表示未分配）
function assignSampleToChannel(entry, channelKey) {
  userSampleChannels.forEach((c) => {
    const i = c.samples.indexOf(entry.id);
    if (i !== -1) c.samples.splice(i, 1);
  });
  let target = null;
  if (channelKey) {
    target = userSampleChannels.find((c) => c.key === channelKey) || null;
    if (target && !target.samples.includes(entry.id)) target.samples.push(entry.id);
  }
  persistUserSamples();
  syncUserSamplesToKits();
  refreshUserSampleUI();
  renderUserChannels();
  setSmStatus(target ? t("smAssigned", { ch: target.label }) : "", false);
}

function removeLayerFromChannel(ch, id) {
  const i = ch.samples.indexOf(id);
  if (i !== -1) ch.samples.splice(i, 1);
  persistUserSamples();
  syncUserSamplesToKits();
  renderUserChannels();
  refreshUserSampleUI();
}

function addLayerToChannel(ch, id) {
  if (!libEntryById(id)) return;
  // 移动语义：先从其他通道移除
  userSampleChannels.forEach((c) => {
    if (c !== ch) {
      const i = c.samples.indexOf(id);
      if (i !== -1) c.samples.splice(i, 1);
    }
  });
  if (!ch.samples.includes(id)) ch.samples.push(id);
  persistUserSamples();
  syncUserSamplesToKits();
  renderUserChannels();
  renderUserSampleList();
  refreshUserSampleUI();
}

function renderUserChannels() {
  if (!smChannels) return;
  smChannels.innerHTML = "";
  if (!userSampleChannels.length) {
    const empty = document.createElement("p");
    empty.className = "sm-empty";
    empty.textContent = t("smNoChannels");
    smChannels.appendChild(empty);
    return;
  }
  userSampleChannels.forEach((ch) => {
    const card = document.createElement("div");
    card.className = "sm-channel";

    const head = document.createElement("div");
    head.className = "sm-channel-head";

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.className = "sm-channel-name";
    nameInput.value = ch.label;
    nameInput.placeholder = t("smChannelNamePrompt");
    nameInput.autocomplete = "off";
    nameInput.title = t("smChannelNamePrompt");
    nameInput.setAttribute("aria-label", t("smChannelNamePrompt"));
    nameInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        nameInput.blur();
      } else if (e.key === "Escape") {
        nameInput.value = ch.label;
        nameInput.blur();
      }
    });
    nameInput.addEventListener("blur", () => commitUserRename(ch.key, nameInput, "channel"));

    const delCh = document.createElement("button");
    delCh.type = "button";
    delCh.className = "sm-btn danger";
    delCh.textContent = "\u00D7";
    delCh.title = t("smDeleteChannel");
    delCh.addEventListener("click", () => deleteUserChannel(ch));

    head.append(nameInput, delCh);
    card.appendChild(head);

    const layers = document.createElement("div");
    layers.className = "sm-channel-layers";

    ch.samples.forEach((id, idx) => {
      const entry = libEntryById(id);
      if (!entry) return;
      const chip = document.createElement("div");
      chip.className = "sm-layer" + (entry.missing ? " missing" : "");
      const order = document.createElement("span");
      order.className = "sm-layer-order";
      order.textContent = idx + 1;
      const play = document.createElement("button");
      play.type = "button";
      play.className = "sm-play sm-layer-play";
      play.dataset.id = entry.id;
      play.textContent = "\u25B6";
      play.title = t("smPreview");
      play.addEventListener("click", () => toggleUserPreview(entry, play));
      const name = document.createElement("span");
      name.className = "sm-layer-name";
      name.textContent = entry.name;
      name.title = entry.name;
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "sm-btn danger sm-layer-remove";
      remove.textContent = "\u00D7";
      remove.title = t("smRemoveLayer");
      remove.addEventListener("click", () => removeLayerFromChannel(ch, entry.id));
      chip.append(order, play, name, remove);
      layers.appendChild(chip);
    });

    if (!ch.samples.length) {
      const hint = document.createElement("p");
      hint.className = "sm-channel-hint";
      hint.textContent = t("smChannelEmpty");
      layers.appendChild(hint);
    }

    const addRow = document.createElement("div");
    addRow.className = "sm-channel-add";
    const sel = document.createElement("select");
    sel.className = "sm-cat";
    const candidates = userSampleLib.filter((l) => !ch.samples.includes(l.id));
    if (!candidates.length) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "\u2014 " + t("smNoSamples") + " \u2014";
      sel.appendChild(opt);
    } else {
      candidates.forEach((l) => {
        const opt = document.createElement("option");
        opt.value = l.id;
        opt.textContent = l.name + (l.missing ? " \uFF08" + t("smMissing") + "\uFF09" : "");
        sel.appendChild(opt);
      });
    }
    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "sm-btn";
    addBtn.textContent = t("smAddLayer");
    addBtn.addEventListener("click", () => {
      const id = sel.value;
      if (id) addLayerToChannel(ch, id);
    });
    addRow.append(sel, addBtn);
    card.append(layers, addRow);
    smChannels.appendChild(card);
  });
  updateUserPreviewButtons();
}

/* ---------- 鼓组管理 ---------- */
function addKitInline() {
  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = t("smKitNamePrompt");
  input.className = "sm-input";
  
  const card = document.createElement("div");
  card.className = "sm-kit";
  card.innerHTML = `
    <div class="sm-kit-header">
      <div class="sm-kit-info">
        <div class="sm-kit-name">${input.outerHTML}</div>
        <div class="sm-kit-meta">新建鼓组</div>
      </div>
      <div class="sm-kit-actions-row">
        <button class="sm-kit-action" onclick="this.closest('.sm-kit').remove(); renderKits();">${t("cancel")}</button>
        <button class="sm-kit-action" onclick="saveNewKit(this.closest('.sm-kit'))">${t("ok")}</button>
      </div>
    </div>
  `;
  
  const kitsContainer = document.getElementById("smKits");
  if (kitsContainer) {
    kitsContainer.insertBefore(card, kitsContainer.firstChild);
  }
  input.focus();
}

function saveNewKit(card) {
  const input = card.querySelector(".sm-kit-name input");
  const name = (input.value || "").trim();
  
  if (!name) {
    input.focus();
    return;
  }
  
  // 检查名称是否已存在
  if (kits[name]) {
    setSmStatus(t("smKitNameExists"), true);
    input.focus();
    return;
  }
  
  // 创建新鼓组
  const newKit = {
    name: name,
    labels: instruments.slice(), // 复制默认乐器标签
    labelsZh: instruments.map(i => t(i)), // 中文标签
    samples: {}, // 空采样对象
    channels: {
      user: [] // 用户通道
    }
  };
  
  kits[name] = newKit;
  saveKits();
  renderKits();
  setSmStatus(t("smKitCreated"), false);
}

function cloneCurrentKit() {
  if (!currentKit) {
    setSmStatus(t("smNoCurrentKit"), true);
    return;
  }
  
  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = t("smKitNamePrompt");
  input.className = "sm-input";
  
  const card = document.createElement("div");
  card.className = "sm-kit";
  card.innerHTML = `
    <div class="sm-kit-header">
      <div class="sm-kit-info">
        <div class="sm-kit-name">${input.outerHTML}</div>
        <div class="sm-kit-meta">克隆自: ${currentKit.name}</div>
      </div>
      <div class="sm-kit-actions-row">
        <button class="sm-kit-action" onclick="this.closest('.sm-kit').remove(); renderKits();">${t("cancel")}</button>
        <button class="sm-kit-action" onclick="saveClonedKit(this.closest('.sm-kit'))">${t("ok")}</button>
      </div>
    </div>
  `;
  
  const kitsContainer = document.getElementById("smKits");
  if (kitsContainer) {
    kitsContainer.insertBefore(card, kitsContainer.firstChild);
  }
  input.focus();
}

function saveClonedKit(sourceKitName, card) {
  const input = card.querySelector(".sm-kit-name input");
  const name = (input.value || "").trim();
  
  if (!name) {
    input.focus();
    return;
  }
  
  // 检查名称是否已存在
  if (kits[name]) {
    setSmStatus(t("smKitNameExists"), true);
    input.focus();
    return;
  }
  
  // 深度克隆源鼓组
  const clonedKit = JSON.parse(JSON.stringify(kits[sourceKitName]));
  clonedKit.name = name;
  
  kits[name] = clonedKit;
  saveKits();
  renderKits();
  setSmStatus(t("smKitCloned"), false);
}

function renameKit(kitName) {
  const input = document.createElement("input");
  input.type = "text";
  input.value = kitName;
  input.placeholder = t("smRenamePlaceholder");
  input.className = "sm-input";
  
  const card = document.querySelector(`[data-kit-name="${kitName}"] .sm-kit-name`);
  if (card) {
    card.innerHTML = input.outerHTML;
    input.focus();
    input.select();
    
    input.addEventListener("blur", () => saveKitRename(kitName, input));
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        saveKitRename(kitName, input);
      }
    });
  }
}

function saveKitRename(oldName, input) {
  const newName = (input.value || "").trim();
  
  if (!newName || newName === oldName) {
    renderKits();
    return;
  }
  
  if (kits[newName]) {
    setSmStatus(t("smKitNameExists"), true);
    renderKits();
    return;
  }
  
  // 重命名鼓组
  kits[newName] = kits[oldName];
  delete kits[oldName];
  
  // 更新当前套件引用
  if (currentKit && currentKit.name === oldName) {
    currentKit.name = newName;
  }
  
  saveKits();
  renderKits();
  setSmStatus(t("smKitRenamed"), false);
}

function cloneKit(kitName) {
  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = t("smKitNamePrompt");
  input.className = "sm-input";
  
  const card = document.createElement("div");
  card.className = "sm-kit";
  card.innerHTML = `
    <div class="sm-kit-header">
      <div class="sm-kit-info">
        <div class="sm-kit-name">${input.outerHTML}</div>
        <div class="sm-kit-meta">克隆自: ${kitName}</div>
      </div>
      <div class="sm-kit-actions-row">
        <button class="sm-kit-action" onclick="this.closest('.sm-kit').remove(); renderKits();">${t("cancel")}</button>
        <button class="sm-kit-action" onclick="saveClonedKit('${kitName}', this.closest('.sm-kit'))">${t("ok")}</button>
      </div>
    </div>
  `;
  
  const kitsContainer = document.getElementById("smKits");
  if (kitsContainer) {
    kitsContainer.insertBefore(card, kitsContainer.firstChild);
  }
  input.focus();
}

async function deleteKit(kitName) {
  const ok = await openDialogModal({
    title: t("tip"),
    message: t("smDeleteKitConfirm"),
    type: "confirm",
    confirmText: t("smDelete"),
    confirmClass: "danger",
  });
  if (!ok) return;
  
  delete kits[kitName];
  
  // 如果删除的是当前套件，切换到第一个套件
  if (currentKit && currentKit.name === kitName) {
    const kitNames = Object.keys(kits);
    if (kitNames.length > 0) {
      currentKit.name = kitNames[0];
      loadKit(currentKit.name);
    } else {
      currentKit = null;
    }
  }
  
  saveKits();
  renderKits();
  setSmStatus(t("smKitDeleted"), false);
}

/* ---------- 当前鼓组管理 ---------- */
function renderCurrentKit() {
  if (!smCurrentKitName || !smKitChannelsContainer || !currentKit) return;
  
  // 更新鼓组名称
  smCurrentKitName.value = currentKit.name;
  
  // 更新统计信息
  const totalChannels = getAllChannelsForKit(currentKit).length;
  const totalSamples = Object.values(currentKit.samples || {}).flat().length;
  
  document.getElementById("smKitChannelCount").textContent = `${totalChannels} ${t("smKitChannelCount")}`;
  document.getElementById("smKitSampleCount").textContent = `${totalSamples} ${t("smKitSampleCount")}`;
  
  // 渲染通道列表
  smKitChannelsContainer.innerHTML = "";
  const channels = getAllChannelsForKit(currentKit);
  
  channels.forEach(channel => {
    const channelCard = createKitChannelCard(channel);
    smKitChannelsContainer.appendChild(channelCard);
  });
  
  if (!channels.length) {
    const empty = document.createElement("div");
    empty.className = "sm-empty";
    empty.textContent = t("smNoChannelsInKit");
    smKitChannelsContainer.appendChild(empty);
  }
}

function createKitChannelCard(channel) {
  const card = document.createElement("div");
  card.className = "sm-kit-channel";
  card.dataset.channelKey = channel.key;
  
  // 通道头部
  const header = document.createElement("div");
  header.className = "sm-kit-channel-header";
  
  const info = document.createElement("div");
  info.className = "sm-kit-channel-info";
  
  const nameContainer = document.createElement("div");
  nameContainer.className = "sm-kit-channel-name";
  
  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.value = channel.label;
  nameInput.placeholder = t("smRenamePlaceholder");
  nameInput.addEventListener("blur", () => commitUserRename(channel.key, nameInput, "channel"));
  nameInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      nameInput.blur();
    }
  });
  
  nameContainer.appendChild(nameInput);
  info.appendChild(nameContainer);
  
  const meta = document.createElement("div");
  meta.className = "sm-kit-channel-meta";
  meta.textContent = `${channel.samples ? channel.samples.length : 0} ${t("smSamples")}`;
  info.appendChild(meta);
  
  const actions = document.createElement("div");
  actions.className = "sm-kit-channel-actions";
  
  const cloneBtn = document.createElement("button");
  cloneBtn.className = "sm-kit-layer-action";
  cloneBtn.textContent = t("smClone");
  cloneBtn.title = t("smCloneChannel");
  cloneBtn.addEventListener("click", () => cloneChannelInKit(channel.key));
  
  const deleteBtn = document.createElement("button");
  deleteBtn.className = "sm-kit-layer-action danger";
  deleteBtn.textContent = t("smDelete");
  deleteBtn.title = t("smDeleteChannel");
  deleteBtn.addEventListener("click", () => deleteChannelFromKit(channel.key));
  
  actions.appendChild(cloneBtn);
  actions.appendChild(deleteBtn);
  
  header.appendChild(info);
  header.appendChild(actions);
  
  // 通道层级控制
  const layerControls = document.createElement("div");
  layerControls.className = "sm-kit-layer-controls";
  
  const layerHeader = document.createElement("div");
  layerHeader.className = "sm-kit-layer-header";
  
  const layerTitle = document.createElement("div");
  layerTitle.className = "sm-kit-layer-title";
  layerTitle.textContent = t("smChannelLayers");
  
  const layerCount = document.createElement("div");
  layerCount.className = "sm-kit-layer-count";
  
  const layerCountInput = document.createElement("input");
  layerCountInput.type = "number";
  layerCountInput.value = channel.layers ? channel.layers.length : 1;
  layerCountInput.min = "1";
  layerCountInput.max = "10";
  layerCountInput.addEventListener("change", (e) => updateChannelLayerCount(channel.key, parseInt(e.target.value)));
  
  const addLayerBtn = document.createElement("button");
  addLayerBtn.className = "sm-kit-layer-add";
  addLayerBtn.textContent = t("smAddLayer");
  addLayerBtn.addEventListener("click", () => addLayerToChannel(channel.key));
  
  layerCount.appendChild(layerCountInput);
  layerCount.appendChild(addLayerBtn);
  
  layerHeader.appendChild(layerTitle);
  layerHeader.appendChild(layerCount);
  
  layerControls.appendChild(layerHeader);
  
  // 渲染层级
  const layers = document.createElement("div");
  layers.className = "sm-kit-layers";
  
  const layerCountValue = channel.layers ? channel.layers.length : 1;
  for (let i = 0; i < layerCountValue; i++) {
    const layer = channel.layers && channel.layers[i] || { samples: [] };
    const layerCard = createKitLayerCard(channel.key, i, layer);
    layers.appendChild(layerCard);
  }
  
  layerControls.appendChild(layers);
  
  // 采样分配控制
  const assignControls = document.createElement("div");
  assignControls.className = "sm-kit-assign-controls";
  
  const assignHeader = document.createElement("div");
  assignHeader.className = "sm-kit-assign-header";
  assignHeader.textContent = t("smAssignSamplesToChannel");
  assignControls.appendChild(assignHeader);
  
  const assignSelect = document.createElement("select");
  assignSelect.className = "sm-kit-assign-select";
  
  // 添加未分配的采样选项
  const unassignedSamples = getUnassignedSamples();
  unassignedSamples.forEach(sample => {
    const option = document.createElement("option");
    option.value = sample.id;
    option.textContent = sample.name;
    assignSelect.appendChild(option);
  });
  
  const assignBtn = document.createElement("button");
  assignBtn.className = "sm-kit-assign-btn";
  assignBtn.textContent = t("smAssignToLayer");
  assignBtn.disabled = !unassignedSamples.length;
  assignBtn.addEventListener("click", () => assignSampleToChannelLayer(channel.key, assignSelect.value));
  
  assignControls.appendChild(assignSelect);
  assignControls.appendChild(assignBtn);
  
  // 未分配采样列表
  if (unassignedSamples.length > 0) {
    const unassignedSection = document.createElement("div");
    unassignedSection.className = "sm-unassigned-samples";
    
    const unassignedTitle = document.createElement("div");
    unassignedTitle.className = "sm-unassigned-samples-title";
    unassignedTitle.textContent = t("smUnassignedSamples");
    unassignedSection.appendChild(unassignedTitle);
    
    const unassignedList = document.createElement("div");
    unassignedList.className = "sm-unassigned-samples-list";
    
    unassignedSamples.forEach(sample => {
      const sampleItem = document.createElement("div");
      sampleItem.className = "sm-unassigned-sample";
      
      const sampleName = document.createElement("div");
      sampleName.className = "sm-unassigned-sample-name";
      sampleName.textContent = sample.name;
      
      const assignSampleBtn = document.createElement("button");
      assignSampleBtn.className = "sm-unassigned-sample-action";
      assignSampleBtn.textContent = t("smAssignToChannel");
      assignSampleBtn.addEventListener("click", () => assignSampleToChannel(sample.id, channel.key));
      
      sampleItem.appendChild(sampleName);
      sampleItem.appendChild(assignSampleBtn);
      unassignedList.appendChild(sampleItem);
    });
    
    unassignedSection.appendChild(unassignedList);
    assignControls.appendChild(unassignedSection);
  }
  
  card.appendChild(header);
  card.appendChild(layerControls);
  card.appendChild(assignControls);
  
  return card;
}

function createKitLayerCard(channelKey, layerIndex, layer) {
  const card = document.createElement("div");
  card.className = "sm-kit-layer";
  card.dataset.channelKey = channelKey;
  card.dataset.layerIndex = layerIndex;
  
  const info = document.createElement("div");
  info.className = "sm-kit-layer-info";
  
  const name = document.createElement("div");
  name.className = "sm-kit-layer-name";
  name.textContent = t("smLayer") + " " + (layerIndex + 1);
  
  const samples = document.createElement("div");
  samples.className = "sm-kit-layer-samples";
  samples.textContent = `${layer.samples ? layer.samples.length : 0} ${t("smSamples")}`;
  
  info.appendChild(name);
  info.appendChild(samples);
  
  const actions = document.createElement("div");
  actions.className = "sm-kit-layer-actions";
  
  const playBtn = document.createElement("button");
  playBtn.className = "sm-kit-layer-action";
  playBtn.textContent = t("smPreview");
  playBtn.addEventListener("click", () => previewLayerSamples(channelKey, layerIndex));
  
  const deleteBtn = document.createElement("button");
  deleteBtn.className = "sm-kit-layer-action danger";
  deleteBtn.textContent = t("smDelete");
  deleteBtn.addEventListener("click", () => deleteLayerFromChannel(channelKey, layerIndex));
  
  actions.appendChild(playBtn);
  actions.appendChild(deleteBtn);
  
  card.appendChild(info);
  card.appendChild(actions);
  
  return card;
}

function updateChannelLayerCount(channelKey, newCount) {
  const channel = getAllChannelsForKit(currentKit).find(ch => ch.key === channelKey);
  if (!channel) return;
  
  // 确保layers数组存在
  if (!channel.layers) channel.layers = [];
  
  // 调整层级数量
  if (newCount > channel.layers.length) {
    // 添加新层级
    for (let i = channel.layers.length; i < newCount; i++) {
      channel.layers.push({ samples: [] });
    }
  } else {
    // 删除多余层级
    channel.layers = channel.layers.slice(0, newCount);
  }
  
  saveKits();
  renderCurrentKit();
  setSmStatus(t("smLayerCountUpdated"), false);
}

function addLayerToChannel(channelKey) {
  const channel = getAllChannelsForKit(currentKit).find(ch => ch.key === channelKey);
  if (!channel) return;
  
  if (!channel.layers) channel.layers = [];
  channel.layers.push({ samples: [] });
  
  saveKits();
  renderCurrentKit();
  setSmStatus(t("smLayerAdded"), false);
}

async function deleteLayerFromChannel(channelKey, layerIndex) {
  const ok = await openDialogModal({
    title: t("tip"),
    message: t("smDeleteLayerConfirm"),
    type: "confirm",
    confirmText: t("smDelete"),
    confirmClass: "danger",
  });
  if (!ok) return;
  
  const channel = getAllChannelsForKit(currentKit).find(ch => ch.key === channelKey);
  if (!channel || !channel.layers) return;
  
  channel.layers.splice(layerIndex, 1);
  saveKits();
  renderCurrentKit();
  setSmStatus(t("smLayerDeleted"), false);
}

function assignSampleToChannelLayer(channelKey, sampleId) {
  if (!sampleId) return;
  
  const channel = getAllChannelsForKit(currentKit).find(ch => ch.key === channelKey);
  if (!channel) return;
  
  // 确保layers数组存在
  if (!channel.layers) channel.layers = [];
  
  // 将采样添加到第一个层级
  if (!channel.layers[0]) channel.layers[0] = { samples: [] };
  
  if (!channel.layers[0].samples.includes(sampleId)) {
    channel.layers[0].samples.push(sampleId);
  }
  
  saveKits();
  renderCurrentKit();
  setSmStatus(t("smSampleAssignedToLayer"), false);
}

function cloneChannelInKit(channelKey) {
  const channel = getAllChannelsForKit(currentKit).find(ch => ch.key === channelKey);
  if (!channel) return;
  
  const newChannel = {
    ...channel,
    key: `${channel.key}-clone-${Date.now()}`,
    label: `${channel.label} (克隆)`
  };
  
  // 添加到当前鼓组
  if (!currentKit.channels) currentKit.channels = {};
  if (!currentKit.channels.user) currentKit.channels.user = [];
  
  currentKit.channels.user.push(newChannel);
  
  saveKits();
  renderCurrentKit();
  setSmStatus(t("smChannelClonedInKit"), false);
}

async function deleteChannelFromKit(channelKey) {
  const ok = await openDialogModal({
    title: t("tip"),
    message: t("smDeleteChannelConfirm"),
    type: "confirm",
    confirmText: t("smDelete"),
    confirmClass: "danger",
  });
  if (!ok) return;
  
  if (currentKit.channels && currentKit.channels.user) {
    currentKit.channels.user = currentKit.channels.user.filter(ch => ch.key !== channelKey);
  }
  
  saveKits();
  renderCurrentKit();
  setSmStatus(t("smChannelDeletedFromKit"), false);
}

function previewLayerSamples(channelKey, layerIndex) {
  const channel = getAllChannelsForKit(currentKit).find(ch => ch.key === channelKey);
  if (!channel || !channel.layers || !channel.layers[layerIndex]) return;
  
  const layer = channel.layers[layerIndex];
  if (!layer.samples || layer.samples.length === 0) return;
  
  // 播放第一个采样作为预览
  const sampleId = layer.samples[0];
  const sample = libEntryById(sampleId);
  if (sample && sample.url) {
    previewAudioUrl(sample.url);
  }
}

function renderSampleLibrary() {
  // 统一复用完善的渲染器（试听/重命名/分配到用户通道 + 可拖拽）
  renderUserSampleList();
}

function renderKitEditor(kit) {
  if (!smKitEditor) return;
  
  // 创建鼓组编辑器工具栏
  const toolbar = document.createElement("div");
  toolbar.className = "sm-kit-editor-toolbar";
  
  const nameField = document.createElement("div");
  nameField.className = "sm-kit-name-field";
  
  const nameLabel = document.createElement("label");
  nameLabel.textContent = "鼓组名称";
  
  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.className = "sm-kit-name-input";
  nameInput.value = kit.name;
  nameInput.addEventListener("change", () => {
    const newName = nameInput.value.trim();
    if (!newName || newName === kit.name) {
      nameInput.value = kit.name;
      return;
    }
    if (kits[newName] && kits[newName] !== kit) {
      nameInput.value = kit.name;
      setSmStatus("已有同名鼓组，无法重命名", true);
      return;
    }
    const oldName = kits[kit.name] === kit ? kit.name : Object.keys(kits).find((k) => kits[k] === kit);
    if (!oldName) {
      nameInput.value = kit.name;
      return;
    }
    if (BUILTIN_KIT_NAMES.includes(oldName)) {
      // 内置鼓组改名 = 另存为新鼓组，原内置鼓组保留（避免内置被"改名后消失"）
      const copy = JSON.parse(JSON.stringify(kit));
      copy.name = newName;
      kits[newName] = copy;
      kits[oldName] = JSON.parse(JSON.stringify(BUILTIN_KIT_SNAPSHOT[oldName]));
      if (currentKit === oldName) currentKit = newName;
      if (kitChannelAssignments[oldName]) {
        kitChannelAssignments[newName] = kitChannelAssignments[oldName];
      }
      saveKits();
      populateKitSelect();
      renderSampleChips();
      if (smKitSelect) smKitSelect.value = newName;
      selectKit(newName);
      setSmStatus(`已另存为新鼓组"${newName}"，内置"${oldName}"保留`, false);
      return;
    }
    // 自定义鼓组：直接改名（移动键）
    kits[newName] = kit;
    delete kits[oldName];
    kit.name = newName;
    if (currentKit === oldName) currentKit = newName;
    if (kitChannelAssignments[oldName]) {
      kitChannelAssignments[newName] = kitChannelAssignments[oldName];
      delete kitChannelAssignments[oldName];
    }
    saveKits();
    populateKitSelect();
    if (smKitSelect) smKitSelect.value = newName;
    renderSampleChips(); // 同步主界面"Sample"套件按钮
    renderKitEditor(kit);
  });
  
  nameField.appendChild(nameLabel);
  nameField.appendChild(nameInput);
  
  toolbar.appendChild(nameField);
  
  // 添加操作按钮
  const actions = document.createElement("div");
  actions.className = "sm-kit-actions";
  
  const addChannelBtn = document.createElement("button");
  addChannelBtn.className = "sm-btn";
  addChannelBtn.textContent = "新增通道";
  addChannelBtn.addEventListener("click", () => addChannelToKit(kit));

  const deleteKitBtn = document.createElement("button");
  deleteKitBtn.className = "sm-btn danger";
  deleteKitBtn.textContent = "删除鼓组";
  deleteKitBtn.title = "删除当前鼓组";
  deleteKitBtn.addEventListener("click", () => deleteKitFromEditor(kit));

  const restoreBuiltinBtn = document.createElement("button");
  restoreBuiltinBtn.className = "sm-btn";
  restoreBuiltinBtn.textContent = "恢复内置鼓组";
  restoreBuiltinBtn.title = "把出厂内置鼓组全部恢复回来";
  restoreBuiltinBtn.addEventListener("click", restoreBuiltinKits);

  actions.appendChild(addChannelBtn);
  actions.appendChild(restoreBuiltinBtn);
  actions.appendChild(deleteKitBtn);
  toolbar.appendChild(actions);
  
  // 创建编辑器内容
  const content = document.createElement("div");
  content.className = "sm-kit-editor-content";
  
  // 渲染所有通道：自定义/附加通道置顶，方便新增后立即配置
  const channels = getAllChannelsForKit(kit);
  const ordered = [...channels.filter((ch) => ch.isExtra), ...channels.filter((ch) => !ch.isExtra)];
  ordered.forEach(channel => {
    content.appendChild(buildKitRow(kit, channel));
  });
  
  // 添加新通道行
  const addRow = document.createElement("div");
  addRow.className = "sm-kit-row-add";
  
  const addSelect = document.createElement("select");
  addSelect.innerHTML = `
    <option value="">选择要添加的采样</option>
    ${userSampleLib.filter(sample => 
      !channels.some(ch => ch.samples.includes(sample.id))
    ).map(sample => 
      `<option value="${sample.id}">${sample.name}</option>`
    ).join("")}
  `;
  
  const addBtn = document.createElement("button");
  addBtn.textContent = "添加到通道";
  addBtn.addEventListener("click", () => {
    const sampleId = addSelect.value;
    if (!sampleId) return;
    
    // 添加到第一个通道
    if (channels.length > 0) {
      const firstChannel = channels[0];
      if (!firstChannel.samples) firstChannel.samples = [];
      firstChannel.samples.push(sampleId);
      saveKits();
      renderKitEditor(kit);
    }
  });
  
  addRow.appendChild(addSelect);
  addRow.appendChild(addBtn);
  
  // 清空并重新渲染
  smKitEditor.innerHTML = "";
  smKitEditor.appendChild(toolbar);
  smKitEditor.appendChild(content);
  smKitEditor.appendChild(addRow);
}

function buildKitRow(kit, channel) {
  const row = document.createElement("div");
  row.className = "sm-kit-row";
  
  // 通道标签部分
  const labelWrap = document.createElement("div");
  labelWrap.className = "sm-kit-row-label";
  
  const header = document.createElement("div");
  header.className = "sm-kit-row-header";
  
  const nameContainer = document.createElement("div");
  nameContainer.className = "sm-kit-row-name";
  
  // 通道名：只保留一个输入框，按当前界面语言编辑对应名称
  const isZh = typeof currentLang !== "undefined" && currentLang === "zh";
  // 中文模式下没有自定义中文名时，回退到内置中文翻译
  const currentName = isZh
    ? (channel.labelZh || t(channel.label) || channel.label)
    : (channel.label || channel.labelZh);

  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.className = "sm-kit-row-name-input";
  nameInput.value = currentName || channel.key;
  nameInput.placeholder = isZh ? "通道名称" : "Channel name";
  nameInput.addEventListener("change", () => {
    const val = nameInput.value.trim() || channel.key;
    if (channel.isExtra) {
      const ch = findExtraChannel(kit, channel.key);
      if (ch) {
        if (isZh) {
          ch.labelZh = val;
          if (!ch.label || ch.label === ch.key) ch.label = val;
        } else {
          ch.label = val;
          if (!ch.labelZh) ch.labelZh = val;
        }
      }
      // 用户通道注入自 userSampleChannels，改名需回写源数据以免被下次同步覆盖
      const uc = userSampleChannels.find((c) => c.key === channel.key);
      if (uc) {
        if (isZh) {
          uc.labelZh = val;
          if (!uc.label || uc.label === uc.key) uc.label = val;
        } else {
          uc.label = val;
          if (!uc.labelZh) uc.labelZh = val;
        }
        persistUserSamples();
      }
    } else {
      if (!Array.isArray(kit.labels)) kit.labels = [];
      if (!Array.isArray(kit.labelsZh)) kit.labelsZh = [];
      const idx = channel.rowIdx;
      // 内置通道：只写当前语言字段，保留原始 key 以免影响 i18n 回退
      if (isZh) {
        kit.labelsZh[idx] = val;
      } else {
        kit.labels[idx] = val;
        if (!kit.labelsZh[idx]) kit.labelsZh[idx] = val;
      }
    }
    saveKits();
    renderKitEditor(kit);
  });

  nameContainer.appendChild(nameInput);
  
  const actions = document.createElement("div");
  actions.className = "sm-kit-row-actions";

  // 仅附加通道（自定义/用户通道）可整行删除；内置基础通道不可删
  if (channel.isExtra) {
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "sm-kit-row-action danger";
    deleteBtn.textContent = "删除通道";
    deleteBtn.addEventListener("click", async () => {
      const ok = await openDialogModal({
        title: t("tip"),
        message: t("smDeleteChannelConfirm"),
        type: "confirm",
        confirmText: t("smDelete"),
        confirmClass: "danger",
      });
      if (ok) {
        deleteChannelFromKit(kit, channel.key);
        renderKitEditor(kit);
      }
    });
    actions.appendChild(deleteBtn);
  }

  header.appendChild(nameContainer);
  header.appendChild(actions);
  labelWrap.appendChild(header);
  
  // 采样显示部分
  const samplesWrap = document.createElement("div");
  samplesWrap.className = "sm-kit-row-samples";
  samplesWrap.dataset.channelKey = channel.key;
  
  // 拖放：既接收左侧采样库的新采样，也支持通道/层级之间互相拖动
  const clearDropMarks = () => {
    samplesWrap.querySelectorAll(".drop-before, .drop-after").forEach((el) => {
      el.classList.remove("drop-before", "drop-after");
    });
  };
  samplesWrap.addEventListener("dragover", (e) => {
    if (!e.dataTransfer) return;
    const types = Array.from(e.dataTransfer.types || []);
    if (!types.includes("sample/id") && !types.includes("sample/move")) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = types.includes("sample/move") ? "move" : "copy";
    samplesWrap.classList.add("dragover");
    // 显示插入位置指示
    clearDropMarks();
    const chips = Array.from(samplesWrap.querySelectorAll(":scope > .sm-kit-sample"));
    const idx = computeDropIndex(samplesWrap, e);
    if (idx >= chips.length) {
      if (chips.length) chips[chips.length - 1].classList.add("drop-after");
    } else if (chips[idx]) {
      chips[idx].classList.add("drop-before");
    }
  });
  samplesWrap.addEventListener("dragleave", (e) => {
    if (samplesWrap.contains(e.relatedTarget)) return;
    samplesWrap.classList.remove("dragover");
    clearDropMarks();
  });
  samplesWrap.addEventListener("drop", (e) => {
    e.preventDefault();
    samplesWrap.classList.remove("dragover");
    clearDropMarks();
    const insertIndex = computeDropIndex(samplesWrap, e);
    const moveRaw = e.dataTransfer.getData("sample/move");
    const libId = e.dataTransfer.getData("sample/id");

    if (moveRaw) {
      let payload = null;
      try { payload = JSON.parse(moveRaw); } catch (err) {}
      if (payload && payload.ref && moveSampleRef(kit, payload.fromKey, payload.ref, channel.key, insertIndex)) {
        saveKits();
        refreshKitChannelBuffers(payload.fromKey, channel.key);
        renderKitEditor(kit);
      }
      return;
    }
    if (libId) {
      if (addLibrarySampleToChannel(kit, channel.key, libId, insertIndex)) {
        saveKits();
        refreshKitChannelBuffers(channel.key);
        renderKitEditor(kit);
      }
    }
  });
  
  // 渲染采样（内置项为 URL 字符串；用户拖入分配的项存 "usN" id）
  const channelSamples = channel.samples || [];
  channelSamples.forEach((ref, index) => {
    const isUserLayer = typeof ref === "string" && /^us\d+$/.test(ref);
    const url = isUserLayer ? resolveSampleRef(ref) : ref;
    if (!url) return;

    const chip = document.createElement("div");
    chip.className = "sm-kit-sample" + (isUserLayer ? " user-layer" : "");
    chip.draggable = true;
    chip.dataset.sampleId = ref;

    // 拖动该采样块 → 可移动到其他通道，或在本通道内改变层级顺序
    chip.addEventListener("dragstart", (e) => {
      try {
        e.dataTransfer.setData(
          "sample/move",
          JSON.stringify({ ref, fromKey: channel.key })
        );
        e.dataTransfer.effectAllowed = "move";
      } catch (err) {}
      chip.classList.add("dragging");
    });
    chip.addEventListener("dragend", () => chip.classList.remove("dragging"));

    const nameEl = document.createElement("span");
    nameEl.className = "sm-kit-sample-name";
    nameEl.textContent = sampleRefName(ref);
    nameEl.title = nameEl.textContent;

    const slot = document.createElement("span");
    slot.className = "sm-kit-sample-slot";
    slot.textContent = isUserLayer ? "自定义·第" + (index + 1) + "层" : "第 " + (index + 1) + " 层";

    const play = document.createElement("button");
    play.type = "button";
    play.className = "sm-kit-sample-play";
    play.textContent = "▶";
    play.addEventListener("click", () => previewAudioUrl(url));

    chip.appendChild(play);
    chip.appendChild(nameEl);
    chip.appendChild(slot);

    // 仅用户拖入的层可单独移除，避免误删内置基础采样
    if (isUserLayer) {
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "sm-kit-sample-play";
      remove.textContent = "✕";
      remove.title = "移除该采样层";
      remove.addEventListener("click", () => {
        if (removeChannelSample(kit, channel.key, ref)) {
          saveKits();
          refreshKitChannelBuffers(channel.key);
          renderKitEditor(kit);
        }
      });
      chip.appendChild(remove);
    }

    samplesWrap.appendChild(chip);
  });
  
  row.appendChild(labelWrap);
  row.appendChild(samplesWrap);
  
  return row;
}

function findExtraChannel(kit, key) {
  if (!kit.channels) return null;
  
  for (const group of Object.keys(kit.channels)) {
    const channel = kit.channels[group].find(ch => ch.key === key);
    if (channel) return channel;
  }
  return null;
}

function addChannelToKit(kit) {
  const group = "custom";
  if (!kit.channels[group]) kit.channels[group] = [];
  
  let n = 1;
  while (kit.channels[group].some((c) => c.key === "custom-" + n)) n++;
  
  // 放到组首：新通道排在编辑器最顶部，用户无需下滑即可配置
  kit.channels[group].unshift({
    key: "custom-" + n,
    label: "新通道 " + n,
    labelZh: "",
    samples: []
  });
  
  saveKits();
  renderKitEditor(kit);
  // 滚动编辑器到顶部，确保新通道可见
  if (smKitEditor) {
    smKitEditor.scrollTop = 0;
    const content = smKitEditor.querySelector(".sm-kit-editor-content");
    if (content) content.scrollTop = 0;
  }
}

function deleteChannelFromKit(kit, channelKey) {
  if (!kit.channels) return;
  
  for (const group of Object.keys(kit.channels)) {
    kit.channels[group] = kit.channels[group].filter(ch => ch.key !== channelKey);
  }
  
  saveKits();
  renderKitEditor(kit);
}

/* ---------- 采样块的拖放（跨通道 / 改层级） ---------- */
// 取某通道的采样数组：内置基础通道在 kit.samples[key]，附加通道在各 channels 分组里
function getKitChannelSamples(kit, key) {
  if (kit && kit.samples && Array.isArray(kit.samples[key])) return kit.samples[key];
  if (kit && kit.channels) {
    for (const list of Object.values(kit.channels)) {
      const ch = (list || []).find((c) => c.key === key);
      if (ch) {
        if (!Array.isArray(ch.samples)) ch.samples = [];
        return ch.samples;
      }
    }
  }
  return null;
}

function userChannelByKey(key) {
  return userSampleChannels.find((c) => c.key === key) || null;
}

// 某通道"可写"的采样数组：用户通道以 userSampleChannels 为源数据，其余写当前鼓组
function channelSampleAccess(kit, key) {
  const uc = userChannelByKey(key);
  if (uc) {
    if (!Array.isArray(uc.samples)) uc.samples = [];
    return { arr: uc.samples, uc };
  }
  const arr = getKitChannelSamples(kit, key);
  return arr ? { arr, uc: null } : null;
}

// 查询某采样在当前鼓组中被分配到哪个通道的第几层
function findSampleAssignment(kit, sampleId) {
  const channels = getAllChannelsForKit(kit || {});
  for (const ch of channels) {
    const access = channelSampleAccess(kit, ch.key);
    if (!access) continue;
    const i = access.arr.indexOf(sampleId);
    if (i !== -1) return { channelKey: ch.key, index: i };
  }
  return null;
}

// 把采样分配到通道的第 layerIndex 层（0 基 = 最终所处的层；越界则追加）
function assignSampleToLayer(kit, channelKey, sampleId, layerIndex) {
  const access = channelSampleAccess(kit, channelKey);
  if (!access) return false;
  const { arr, uc } = access;
  const cur = arr.indexOf(sampleId);
  if (cur !== -1) {
    // 已存在：layerIndex 表示"最终落在第几层"，直接按最终下标插入
    const target = Math.min(
      Number.isInteger(layerIndex) ? layerIndex : arr.length - 1,
      arr.length - 1
    );
    if (target === cur) return false;
    arr.splice(cur, 1);
    arr.splice(target, 0, sampleId);
  } else {
    const idx = Math.min(Number.isInteger(layerIndex) ? layerIndex : arr.length, arr.length);
    arr.splice(idx, 0, sampleId);
  }
  if (uc) {
    persistUserSamples();
    syncUserSamplesToKits();
  }
  return true;
}

// 取消某采样在当前鼓组中的所有分配
function unassignSampleFromKit(kit, sampleId) {
  let changed = false;
  getAllChannelsForKit(kit || {}).forEach((ch) => {
    const access = channelSampleAccess(kit, ch.key);
    if (!access) return;
    const i = access.arr.indexOf(sampleId);
    if (i !== -1) {
      access.arr.splice(i, 1);
      if (access.uc) persistUserSamples();
      changed = true;
    }
  });
  if (changed) syncUserSamplesToKits();
  return changed;
}

// 计算插入位置：按指针 X 与各采样块中点比较
function computeDropIndex(container, e) {
  const chips = Array.from(container.querySelectorAll(":scope > .sm-kit-sample"));
  for (let i = 0; i < chips.length; i++) {
    const r = chips[i].getBoundingClientRect();
    if (e.clientX < r.left + r.width / 2) return i;
  }
  return chips.length;
}

// 把一个采样引用从来源通道移动到目标通道的指定层级位置
function moveSampleRef(kit, fromKey, ref, toKey, insertIndex) {
  const from = channelSampleAccess(kit, fromKey);
  const to = channelSampleAccess(kit, toKey);
  if (!from || !to) return false;
  const i = from.arr.indexOf(ref);
  if (i === -1) return false;

  let idx = Number.isInteger(insertIndex) ? insertIndex : to.arr.length;
  if (from.arr === to.arr && i < idx) idx -= 1; // 同一数组内前移时补偿下标
  from.arr.splice(i, 1);
  idx = Math.max(0, Math.min(idx, to.arr.length));
  if (from.arr === to.arr && idx === i) {
    from.arr.splice(i, 0, ref); // 位置未变，原样放回
    return false;
  }
  to.arr.splice(idx, 0, ref);
  if (from.uc || to.uc) {
    persistUserSamples();
    syncUserSamplesToKits();
  }
  return true;
}

// 从左侧采样库拖入：把用户采样作为该通道的一层插入到指定位置
function addLibrarySampleToChannel(kit, channelKey, sampleId, insertIndex) {
  const access = channelSampleAccess(kit, channelKey);
  if (!access) return false;
  const { arr, uc } = access;
  if (arr.includes(sampleId)) return false;
  const idx = Number.isInteger(insertIndex) ? Math.min(insertIndex, arr.length) : arr.length;
  arr.splice(idx, 0, sampleId);
  if (uc) {
    persistUserSamples();
    syncUserSamplesToKits();
  }
  return true;
}

// 移除通道中的某一层
function removeChannelSample(kit, channelKey, ref) {
  const access = channelSampleAccess(kit, channelKey);
  if (!access) return false;
  const i = access.arr.indexOf(ref);
  if (i === -1) return false;
  access.arr.splice(i, 1);
  if (access.uc) {
    persistUserSamples();
    syncUserSamplesToKits();
  }
  return true;
}

// 移动后清掉相关通道的音频缓存，回到鼓机时重新加载
function refreshKitChannelBuffers(...keys) {
  try {
    keys.forEach((k) => {
      if (k && sampleBuffers[k]) delete sampleBuffers[k];
    });
  } catch (e) {}
}

function renderKits() {
  if (!smKits) return;
  smKits.innerHTML = "";
  
  const kitNames = Object.keys(kits);
  if (!kitNames.length) {
    const empty = document.createElement("p");
    empty.className = "sm-empty";
    empty.textContent = t("smNoKits");
    smKits.appendChild(empty);
    return;
  }
  
  kitNames.forEach(kitName => {
    const kit = kits[kitName];
    const card = document.createElement("div");
    card.className = "sm-kit";
    card.dataset.kitName = kitName;
    
    const isCurrentKit = currentKit && currentKit.name === kitName;
    
    card.innerHTML = `
      <div class="sm-kit-header">
        <div class="sm-kit-info">
          <div class="sm-kit-name">${kitName}</div>
          <div class="sm-kit-meta">
            ${isCurrentKit ? "当前鼓组" : ""}
            ${kit.channels?.user?.length ? `• ${kit.channels.user.length} 用户通道` : ""}
          </div>
        </div>
        <div class="sm-kit-actions-row">
          <button class="sm-kit-action" onclick="renameKit('${kitName}')" title="${t("smRenameKit")}">${t("smRename")}</button>
          <button class="sm-kit-action" onclick="cloneKit('${kitName}')" title="${t("smCloneKit")}">${t("smClone")}</button>
          ${kitName !== "default" ? `<button class="sm-kit-action danger" onclick="deleteKit('${kitName}')" title="${t("smDeleteKit")}">${t("smDelete")}</button>` : ""}
        </div>
      </div>
      <div class="sm-kit-channels">
        ${renderKitChannels(kit)}
      </div>
      <div class="sm-kit-assign-controls">
        <select class="sm-kit-select" id="assignSelect-${kitName}">
          <option value="">选择采样分配到通道</option>
          ${renderChannelOptions(kit)}
        </select>
        <button class="sm-kit-assign-btn" onclick="assignSampleToKit('${kitName}')" ${!getUnassignedSamples().length ? "disabled" : ""}>
          ${t("smAssignToChannel")}
        </button>
      </div>
    `;
    
    smKits.appendChild(card);
  });
}

function renderKitChannels(kit) {
  if (!kit.channels || !Object.keys(kit.channels).length) {
    return `<p class="sm-kit-empty">${t("smNoKitChannels")}</p>`;
  }
  
  let html = "";
  Object.entries(kit.channels).forEach(([groupName, channels]) => {
    channels.forEach(channel => {
      const sampleCount = channel.samples ? channel.samples.length : 0;
      html += `
        <div class="sm-kit-channel">
          <div>
            <div class="sm-kit-channel-name">${channel.label || channel.key}</div>
            <div class="sm-kit-channel-samples">${sampleCount} 个采样</div>
          </div>
          <div class="sm-kit-channel-actions">
            <button class="sm-kit-action" onclick="renameKitChannel('${groupName}', '${channel.key}')" title="${t("smRenameChannel")}">${t("smRename")}</button>
            <button class="sm-kit-action" onclick="cloneKitChannel('${groupName}', '${channel.key}')" title="${t("smCloneChannel")}">${t("smClone")}</button>
          </div>
        </div>
      `;
    });
  });
  return html;
}

function renderChannelOptions(kit) {
  const channels = getAllChannelsForKit(kit);
  return channels.map(ch => 
    `<option value="${ch.key}">${ch.label}</option>`
  ).join("");
}

function getUnassignedSamples() {
  return userSampleLib.filter(entry => !userSampleChannels.some(ch => ch.samples.includes(entry.id)));
}

function assignSampleToKit(kitName) {
  const select = document.getElementById(`assignSelect-${kitName}`);
  const channelKey = select.value;
  
  if (!channelKey) {
    setSmStatus(t("smSelectChannel"), true);
    return;
  }
  
  const unassignedSamples = getUnassignedSamples();
  if (!unassignedSamples.length) {
    setSmStatus(t("smNoUnassignedSamples"), true);
    return;
  }
  
  // 简化实现：分配第一个未分配的采样到指定通道
  const sample = unassignedSamples[0];
  assignSampleToChannel(sample.id, channelKey);
  
  // 更新选择框
  select.value = "";
  
  // 重新渲染
  renderKits();
  renderUserSampleList();
  setSmStatus(t("smSampleAssigned"), false);
}

function renameKitChannel(groupName, channelKey) {
  const channel = kits[currentKit.name].channels[groupName].find(ch => ch.key === channelKey);
  if (!channel) return;
  
  const input = document.createElement("input");
  input.type = "text";
  input.value = channel.label;
  input.placeholder = t("smRenamePlaceholder");
  input.className = "sm-input";
  
  const card = document.querySelector(`[data-kit-name="${currentKit.name}"] .sm-kit-channel[data-channel-key="${channelKey}"] .sm-kit-channel-name`);
  if (card) {
    card.innerHTML = input.outerHTML;
    input.focus();
    input.select();
    
    input.addEventListener("blur", () => saveKitChannelRename(groupName, channelKey, input));
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        saveKitChannelRename(groupName, channelKey, input);
      }
    });
  }
}

function saveKitChannelRename(groupName, channelKey, input) {
  const newName = (input.value || "").trim();
  
  if (!newName) {
    renderKits();
    return;
  }
  
  const channel = kits[currentKit.name].channels[groupName].find(ch => ch.key === channelKey);
  if (channel) {
    channel.label = newName;
    saveKits();
    renderKits();
    setSmStatus(t("smChannelRenamed"), false);
  }
}

function cloneKitChannel(groupName, channelKey) {
  const kit = kits[currentKit.name];
  const originalChannel = kit.channels[groupName].find(ch => ch.key === channelKey);
  if (!originalChannel) return;
  
  const newChannel = {
    ...originalChannel,
    key: `${channelKey}-clone-${Date.now()}`,
    label: `${originalChannel.label} (克隆)`
  };
  
  if (!kit.channels[groupName]) {
    kit.channels[groupName] = [];
  }
  
  kit.channels[groupName].push(newChannel);
  saveKits();
  renderKits();
  setSmStatus(t("smChannelCloned"), false);
}

function addUserChannelInline() {
  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = t("smChannelNamePrompt");
  input.className = "sm-input";
  
  const card = document.createElement("div");
  card.className = "sm-channel";
  card.innerHTML = `
    <div class="sm-channel-head">
      <div class="sm-channel-name">${input.outerHTML}</div>
      <div class="sm-channel-actions">
        <button class="sm-btn" onclick="this.closest('.sm-channel').remove(); renderUserChannels();">${t("cancel")}</button>
        <button class="sm-btn" onclick="saveNewChannel(this.closest('.sm-channel'))">${t("ok")}</button>
      </div>
    </div>
  `;
  
  const channelsContainer = document.getElementById("smChannels");
  if (channelsContainer) {
    channelsContainer.insertBefore(card, channelsContainer.firstChild);
  }
  input.focus();
}

function saveNewChannel(card) {
  const input = card.querySelector(".sm-channel-name input");
  const name = (input.value || "").trim();
  
  if (!name) {
    input.focus();
    return;
  }
  
  if (addUserChannel(name)) {
    renderUserChannels();
    setSmStatus(t("smChannelCreated"), false);
  }
}

// 重建通道选择下拉框
function rebuildChannelSelect(select, entry) {
  select.innerHTML = "";
  
  // 添加用户通道选项
  userSampleChannels.forEach((ch) => {
    const opt = document.createElement("option");
    opt.value = ch.key;
    opt.textContent = ch.label;
    if (ch.samples.includes(entry.id)) {
      opt.selected = true;
    }
    select.appendChild(opt);
  });
  
  // 添加新建通道选项
  const newOpt = document.createElement("option");
  newOpt.value = "__new__";
  newOpt.textContent = t("smNewChannelOption");
  select.appendChild(newOpt);
  
  const currentCh = userSampleChannels.find((c) => c.samples.includes(entry.id));
  select.value = currentCh ? currentCh.key : "";
  
  // 重新添加事件监听器
  select.addEventListener("change", () => {
    if (select.value === "__new__") {
      select.value = currentCh ? currentCh.key : "";
      // 创建行内输入框
      const input = document.createElement("input");
      input.type = "text";
      input.className = "sm-input";
      input.placeholder = t("smChannelNamePrompt");
      
      // 替换下拉框为输入框
      select.parentNode.replaceChild(input, select);
      input.focus();
      input.select();
      
      const saveNewChannel = () => {
        const chName = input.value.trim();
        if (chName) {
          addUserChannel(chName);
          const ch = userSampleChannels.find((c) => c.label === chName);
          if (ch) assignSampleToChannel(entry, ch.key);
        }
        // 恢复下拉框
        const newSelect = document.createElement("select");
        newSelect.className = "sm-chip-select";
        rebuildChannelSelect(newSelect, entry);
        input.parentNode.replaceChild(newSelect, input);
      };
      
      input.addEventListener("blur", saveNewChannel);
      input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
          saveNewChannel();
        }
      });
      return;
    }
    assignSampleToChannel(entry, select.value);
  });
}

// 新增的鼓组管理函数
function editCurrentKitName() {
  if (!currentKit || !smCurrentKitName) return;
  
  smCurrentKitName.readOnly = false;
  smCurrentKitName.classList.add("editable");
  smCurrentKitName.focus();
  smCurrentKitName.select();
  
  const saveName = () => {
    const newName = smCurrentKitName.value.trim();
    if (newName && newName !== currentKit.name) {
      commitUserRename(currentKit.name, smCurrentKitName, "kit");
    } else {
      smCurrentKitName.value = currentKit.name;
    }
    smCurrentKitName.readOnly = true;
    smCurrentKitName.classList.remove("editable");
  };
  
  smCurrentKitName.addEventListener("blur", saveName);
  smCurrentKitName.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      saveName();
    }
  });
}

function addChannelToCurrentKit() {
  if (!currentKit) return;
  
  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = t("smChannelNamePrompt");
  input.className = "sm-input";
  
  const card = document.createElement("div");
  card.className = "sm-channel";
  card.innerHTML = `
    <div class="sm-channel-head">
      <div class="sm-channel-name">${input.outerHTML}</div>
      <div class="sm-channel-actions">
        <button class="sm-btn" onclick="this.closest('.sm-channel').remove(); renderCurrentKit();">${t("cancel")}</button>
        <button class="sm-btn" onclick="saveNewKitChannel(this.closest('.sm-channel'))">${t("ok")}</button>
      </div>
    </div>
  `;
  
  const container = document.getElementById("smKitChannelsContainer");
  if (container) {
    container.insertBefore(card, container.firstChild);
  }
  input.focus();
}

function saveNewKitChannel(card) {
  const input = card.querySelector(".sm-channel-name input");
  const name = (input.value || "").trim();
  
  if (!name) {
    input.focus();
    return;
  }
  
  // 创建新通道
  const newChannel = {
    key: "uc" + (++userChannelCounter),
    label: name,
    labelZh: name,
    samples: [],
    layers: [{ samples: [] }] // 默认一个层级
  };
  
  // 添加到当前鼓组
  if (!currentKit.channels) currentKit.channels = {};
  if (!currentKit.channels.user) currentKit.channels.user = [];
  
  currentKit.channels.user.push(newChannel);
  
  saveKits();
  renderCurrentKit();
  setSmStatus(t("smChannelCreated"), false);
}

// 全局函数声明，供HTML内联事件使用
window.saveNewKit = saveNewKit;
window.saveClonedKit = saveClonedKit;
window.renderKits = renderKits;
window.renameKit = renameKit;
window.cloneKit = cloneKit;
window.deleteKit = deleteKit;
window.assignSampleToKit = assignSampleToKit;
window.renameKitChannel = renameKitChannel;
window.cloneKitChannel = cloneKitChannel;
window.saveKitChannelRename = saveKitChannelRename;
window.editCurrentKitName = editCurrentKitName;
window.addChannelToCurrentKit = addChannelToCurrentKit;

/* ---------- Tab 切换 ---------- */
// 现在使用左右分栏布局，不需要tabs切换
function initializeKitEditor() {
  // 初始化鼓组选择器
  populateKitSelect();
  
  // 鼓组选择器事件
  if (smKitSelect) {
    smKitSelect.addEventListener("change", (e) => {
      const kitName = e.target.value;
      if (kitName) {
        selectKit(kitName);
      } else {
        showEmptyKitEditor();
      }
    });
  }
  
  // 新建鼓组按钮
  if (smNewKitBtn) {
    smNewKitBtn.addEventListener("click", createNewKit);
  }
  
  // 克隆内置鼓组按钮
  if (smCloneKitBtn) {
    smCloneKitBtn.addEventListener("click", cloneBuiltInKit);
  }
  
  // 清理未分配采样按钮
  if (smCleanupLibraryBtn) {
    smCleanupLibraryBtn.addEventListener("click", cleanupUnassignedSamples);
  }
}

function populateKitSelect() {
  if (!smKitSelect) return;
  // 只放真实鼓组；"选择鼓组"改为静态标题，不作为可选项
  const prev = smKitSelect.value;
  smKitSelect.innerHTML = "";
  Object.keys(kits).forEach(kitName => {
    const option = document.createElement("option");
    option.value = kitName;
    option.textContent = kitName;
    smKitSelect.appendChild(option);
  });
  if (prev && kits[prev]) smKitSelect.value = prev;
}

function selectKit(kitName) {
  const kit = kits[kitName] || window.FOURFOUR_PRESETS.kits[kitName];
  if (!kit) return;
  // 内置鼓组 preset 常缺少 name 字段，用其键名兜底
  if (!kit.name) kit.name = kitName;
  renderKitEditor(kit);
}

function showEmptyKitEditor() {
  if (!smKitEditor) return;
  smKitEditor.innerHTML = `
    <div class="sm-empty" data-i18n="smSelectKit">请选择一个鼓组开始编辑</div>
  `;
}

// 在编辑器顶部挂一个行内小表单（无弹窗），用于新建/克隆鼓组命名
function mountKitForm(opts) {
  if (!smKitEditor) return;
  const form = document.createElement("div");
  form.className = "sm-inline-form";
  let inner = "";
  if (opts.select) {
    inner += `<select class="sm-inline-select">${opts.options || ""}</select>`;
  }
  inner += `<input type="text" class="sm-inline-input" placeholder="${opts.placeholder || ""}" maxlength="40" autocomplete="off">`;
  inner += `<button type="button" class="sm-btn ok">${opts.okText || "确定"}</button>`;
  inner += `<button type="button" class="sm-btn cancel">取消</button>`;
  form.innerHTML = inner;
  const input = form.querySelector(".sm-inline-input");
  const sel = form.querySelector(".sm-inline-select");
  const finish = (confirmed) => {
    if (!confirmed) { form.remove(); return; }
    const name = (input.value || "").trim();
    const keep = opts.onOk ? opts.onOk(name, sel ? sel.value : null) : false;
    if (keep !== false) form.remove();
  };
  form.querySelector(".ok").addEventListener("click", () => finish(true));
  form.querySelector(".cancel").addEventListener("click", () => finish(false));
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); finish(true); }
    else if (e.key === "Escape") finish(false);
  });
  smKitEditor.prepend(form);
  input.focus();
}

// 删除当前鼓组（至少保留一个；改动仍遵循"保存"才落盘）
async function deleteKitFromEditor(kit) {
  const names = Object.keys(kits);
  const key = kits[kit.name] === kit ? kit.name : names.find((n) => kits[n] === kit);
  if (!key) return;
  if (names.length <= 1) {
    setSmStatus("至少需要保留一个鼓组", true);
    return;
  }
  const ok = await openDialogModal({
    title: "删除鼓组",
    message: `确定要删除鼓组"${key}"吗？该操作不可撤销。`,
    type: "confirm",
    confirmText: "删除",
    confirmClass: "danger",
  });
  if (ok !== true) return;

  // 内置鼓组：记录删除，避免刷新后又被工厂快照恢复
  if (BUILTIN_KIT_NAMES.includes(key) && !smDeletedBuiltins.includes(key)) {
    smDeletedBuiltins.push(key);
  }
  delete kits[key];
  delete kitChannelAssignments[key];
  const next = Object.keys(kits)[0];
  if (currentKit === key) {
    // 先置为被删名字，使 setKit 能正常执行切换与重新加载
    currentKit = key;
    setKit(next);
  }
  saveKits();
  populateKitSelect();
  renderSampleChips();
  const cur = typeof currentKit === "string" && kits[currentKit] ? currentKit : next;
  if (smKitSelect) smKitSelect.value = cur;
  selectKit(cur);
  setSmStatus("已删除鼓组：" + key, false);
}

function createNewKit() {
  mountKitForm({
    placeholder: "新鼓组名称",
    okText: "创建",
    onOk: (name) => {
      if (!name) { setSmStatus("请输入鼓组名称", true); return false; }
      if (kits[name]) { setSmStatus("鼓组名称已存在", true); return false; }
      // 空鼓组：8 条基础通道均为空，可自行添加采样层
      const samples = {};
      instruments.forEach((inst) => { samples[inst] = []; });
      const newKit = {
        name,
        samples,
        labels: instruments.slice(),
        labelsZh: instruments.map((i) => t(i)),
        channels: { custom: [] },
      };
      kits[name] = newKit;
      saveKits();
      populateKitSelect();
      renderSampleChips();
      if (smKitSelect) smKitSelect.value = name;
      selectKit(name);
      setSmStatus("已创建鼓组：" + name, false);
      return true;
    },
  });
}

function cloneBuiltInKit() {
  const srcNames = Object.keys(window.FOURFOUR_PRESETS.kits);
  mountKitForm({
    select: true,
    options: srcNames
      .map((n) => `<option value="${n}">${n}</option>`)
      .join(""),
    placeholder: "新鼓组名称",
    okText: "克隆",
    onOk: (name, source) => {
      if (!source) { setSmStatus("请选择要克隆的内置鼓组", true); return false; }
      if (!name) { setSmStatus("请输入新鼓组名称", true); return false; }
      if (kits[name]) { setSmStatus("鼓组名称已存在", true); return false; }
      const src = window.FOURFOUR_PRESETS.kits[source];
      if (!src) return false;
      const clone = JSON.parse(JSON.stringify(src));
      clone.name = name;
      clone.channels = clone.channels || { custom: [] };
      kits[name] = clone;
      saveKits();
      populateKitSelect();
      renderSampleChips();
      if (smKitSelect) smKitSelect.value = name;
      selectKit(name);
      setSmStatus("已从 " + source + " 克隆鼓组：" + name, false);
      return true;
    },
  });
}

async function cleanupUnassignedSamples() {
  const ok = await openDialogModal({
    title: t("tip"),
    message: "确定要删除所有未分配的采样吗？",
    type: "confirm",
    confirmText: t("smDelete"),
    confirmClass: "danger",
  });
  if (!ok) return;

  // 计算哪些采样仍被引用：用户通道或任意鼓组的通道
  const used = new Set();
  userSampleChannels.forEach((c) => (c.samples || []).forEach((id) => used.add(id)));
  Object.values(kits).forEach((kit) => {
    if (!kit) return;
    Object.keys(kit.samples || {}).forEach((key) => {
      (kit.samples[key] || []).forEach((s) => used.add(s));
    });
    Object.values(kit.channels || {}).forEach((list) => {
      (list || []).forEach((ch) => (ch.samples || []).forEach((s) => used.add(s)));
    });
  });

  const removed = userSampleLib.filter((l) => !used.has(l.id));
  removed.forEach((l) => {
    smDeleteSampleBlob(l.id, l.url);
    if (!smSession && l.url) {
      try { URL.revokeObjectURL(l.url); } catch (e) {}
    }
  });
  userSampleLib = userSampleLib.filter((l) => used.has(l.id));

  persistUserSamples();
  saveKits();
  syncUserSamplesToKits();
  renderUserSampleList();
  try {
    const k = kits[currentKit];
    if (k && fullscreenSampleManager && !fullscreenSampleManager.hidden) renderKitEditor(k);
  } catch (e) {}
  setSmStatus(removed.length ? "已删除 " + removed.length + " 个未分配采样" : "没有未分配的采样", false);
}

/* ---------- 编辑会话：保存 / 恢复默认 / 未保存提示 ---------- */
function smDeepClone(v) {
  try { return JSON.parse(JSON.stringify(v)); } catch (e) { return null; }
}

function smUpdateSessionButtons() {
  const dirty = !!(smSession && smSession.dirty);
  if (smSaveBtn) smSaveBtn.disabled = !dirty;
  if (smRevertBtn) smRevertBtn.disabled = !dirty;
}

function smMarkDirty() {
  if (!smSession || smSession.dirty) return;
  smSession.dirty = true;
  smUpdateSessionButtons();
}

function smIsDirty() {
  return !!(smSession && smSession.dirty);
}

// 打开管理界面时建立快照：用于"恢复默认"与"未保存退出"
function startSmSession() {
  smSession = {
    kits: smDeepClone(kits) || {},
    channels: smDeepClone(userSampleChannels) || [],
    lib: userSampleLib.map((l) => ({ ...l })),
    folders: userSampleFolders.map((f) => ({ ...f })),
    folderCounter: userFolderCounter,
    currentKitName: typeof currentKit === "string" ? currentKit : null,
    deletedBuiltins: smDeletedBuiltins.slice(),
    addedSampleIds: [], // 会话内新上传的采样
    pendingDeletes: [], // 会话内删除的采样 [{id,url}]，保存时才真正删除
    dirty: false,
  };
  smUpdateSessionButtons();
}

function endSmSession() {
  smSession = null;
  smUpdateSessionButtons();
}

// 会话内删除采样：先记账，保存时才删除 IndexedDB 并释放 URL（保证可回滚）
function smDeleteSampleBlob(id, url) {
  if (smSession) {
    smSession.pendingDeletes.push({ id, url: url || "" });
    return Promise.resolve();
  }
  return idbDeleteBlob(id).catch(() => {});
}

// 保存：把内存改动落盘，并执行本次会话内累积的删除
async function saveSmSession() {
  if (!smSession) return;
  const sess = smSession;
  for (const item of sess.pendingDeletes) {
    try { await idbDeleteBlob(item.id); } catch (e) {}
    if (item.url) { try { URL.revokeObjectURL(item.url); } catch (e) {} }
  }
  sess.pendingDeletes = [];

  const keep = smSession;
  smSession = null;
  try {
    writeKitsNow();
    writeUserSamplesNow();
  } finally {
    smSession = keep;
  }

  // 以当前状态作为新的"修改前"基线
  sess.kits = smDeepClone(kits) || {};
  sess.channels = smDeepClone(userSampleChannels) || [];
  sess.lib = userSampleLib.map((l) => ({ ...l }));
  sess.folders = userSampleFolders.map((f) => ({ ...f }));
  sess.folderCounter = userFolderCounter;
  sess.deletedBuiltins = smDeletedBuiltins.slice();
  sess.addedSampleIds = [];
  sess.dirty = false;
  smUpdateSessionButtons();
  setSmStatus("已保存", false);
}

// 恢复默认：回到打开管理界面时的状态（新上传的采样也会被清除）
async function restoreSmSnapshot(opts = {}) {
  if (!smSession) return;
  const sess = smSession;

  const addedIds = sess.addedSampleIds.slice();
  const addedSet = new Set(addedIds);
  for (const id of addedIds) {
    try { await idbDeleteBlob(id); } catch (e) {}
  }
  userSampleLib.forEach((l) => {
    if (addedSet.has(l.id) && l.url) {
      try { URL.revokeObjectURL(l.url); } catch (e) {}
    }
  });

  // 恢复鼓组（保持 kits 对象引用不变）
  Object.keys(kits).forEach((k) => delete kits[k]);
  Object.assign(kits, smDeepClone(sess.kits) || {});

  // 恢复用户通道
  userSampleChannels.length = 0;
  (smDeepClone(sess.channels) || []).forEach((c) => userSampleChannels.push(c));

  // 恢复采样库（保留原来名称与可播放 URL）
  userSampleLib.length = 0;
  sess.lib.forEach((l) => userSampleLib.push({ ...l }));

  // 恢复文件夹
  userSampleFolders = (sess.folders || []).map((f) => ({ ...f }));
  userFolderCounter = sess.folderCounter || userSampleFolders.reduce(
    (m, f) => Math.max(m, parseInt(String(f.id).replace(/^uf/, ""), 10) || 0), 0);

  // 回退自增计数器
  userSampleCounter = userSampleLib.reduce(
    (m, l) => Math.max(m, parseInt(String(l.id).replace(/^us/, ""), 10) || 0), 0);
  userChannelCounter = userSampleChannels.reduce(
    (m, c) => Math.max(m, parseInt(String(c.key).replace(/^uc/, ""), 10) || 0), 0);

  // 当前鼓组名若被改名，一并回滚
  if (sess.currentKitName && kits[sess.currentKitName]) {
    currentKit = sess.currentKitName;
  } else if (typeof currentKit === "string" && !kits[currentKit]) {
    currentKit = Object.keys(kits)[0] || currentKit;
  }
  smDeletedBuiltins = (sess.deletedBuiltins || []).slice();

  sess.pendingDeletes = [];
  sess.addedSampleIds = [];
  sess.dirty = false;

  syncUserSamplesToKits();
  renderUserSampleList();
  populateKitSelect();
  renderSampleChips();
  const cur =
    typeof currentKit === "string" && kits[currentKit]
      ? currentKit
      : smKitSelect && kits[smKitSelect.value]
        ? smKitSelect.value
        : Object.keys(kits)[0];
  if (cur) {
    if (smKitSelect) smKitSelect.value = cur;
    selectKit(cur);
  } else {
    showEmptyKitEditor();
  }
  smUpdateSessionButtons();
  if (!opts.silent) setSmStatus("已恢复到修改前的状态", false);
}

/* ---------- 打开/关闭 ---------- */
function openSampleManager() {
  if (!fullscreenSampleManager) return;

  // 建立编辑会话快照：本次改动在点"保存"前不写入本地存储
  startSmSession();

  // 渲染采样库
  renderSampleLibrary();
  
  // 初始化鼓组选择器（保留当前选中值）
  populateKitSelect();
  
  // 默认选中"当前正在使用的鼓组"并展开其全部配置
  let chosenKit = null;
  const kitNames = smKitSelect ? Array.from(smKitSelect.options).map((o) => o.value).filter(Boolean) : [];
  if (typeof currentKit === "string" && kitNames.includes(currentKit)) {
    chosenKit = currentKit;
  } else if (currentKit && typeof currentKit === "object" && currentKit.name && kitNames.includes(currentKit.name)) {
    chosenKit = currentKit.name;
  } else {
    chosenKit = kitNames[0] || null;
  }

  if (smKitSelect) {
    if (chosenKit) {
      smKitSelect.value = chosenKit;
      try {
        selectKit(chosenKit);
      } catch (e) {
        console.error("渲染鼓组编辑器失败:", e);
        showEmptyKitEditor();
      }
    } else {
      showEmptyKitEditor();
    }
  }
  
  // 整个界面切换：隐藏鼓机主体，显示全屏管理界面
  if (appEl) appEl.hidden = true;
  fullscreenSampleManager.hidden = false;
  document.addEventListener("keydown", smKeydown);
}

function closeSampleManager() {
  if (!fullscreenSampleManager) return;
  if (userPreviewSrc) {
    try { userPreviewSrc.stop(); } catch {}
    userPreviewSrc = null;
  }
  fullscreenSampleManager.hidden = true;
  if (appEl) appEl.hidden = false;
  document.removeEventListener("keydown", smKeydown);
  updateUserPreviewButtons();
  endSmSession();
  // 同步主界面的套件按钮（改名/新增/克隆/恢复默认后都生效）
  renderSampleChips();
  // 回到鼓机前，重载当前鼓组采样缓冲，让拖入的自定义层/改动即时生效
  try {
    const k = kits[currentKit];
    if (k && audioCtx) {
      getAllChannelsForKit(k).forEach((ch) => {
        if (sampleBuffers[ch.key]) delete sampleBuffers[ch.key];
      });
      loadSamples();
    }
  } catch (e) {}
}

// 返回入口：有未保存改动时先询问"保存并返回"还是"直接退出"
async function requestCloseSampleManager() {
  if (!smIsDirty()) {
    closeSampleManager();
    return;
  }
  const choice = await openDialogModal({
    title: "有未保存的修改",
    message: '是否保存本次修改后返回？选择"直接退出"将放弃本次修改。',
    type: "confirm",
    confirmText: "保存并返回",
    cancelText: "直接退出",
    cancelClass: "danger",
  });
  if (choice === true) {
    await saveSmSession();
    closeSampleManager();
  } else if (choice === false) {
    await restoreSmSnapshot({ silent: true });
    closeSampleManager();
  }
  // choice 为 null（弹窗不可用）时保持当前界面，不关闭
}

function smKeydown(e) {
  if (e.key === "Escape") {
    e.preventDefault();
    requestCloseSampleManager();
  }
}

/* ---------- 初始化 ---------- */
function setupSmUpload() {
  if (!smUploadZone || !smFileInput) return;
  smUploadZone.addEventListener("click", () => smFileInput.click());
  smFileInput.addEventListener("change", () => {
    smAddFiles(smFileInput.files);
    smFileInput.value = "";
  });
  ["dragenter", "dragover"].forEach((ev) => {
    smUploadZone.addEventListener(ev, (e) => {
      e.preventDefault();
      smUploadZone.classList.add("dragover");
    });
  });
  ["dragleave", "drop"].forEach((ev) => {
    smUploadZone.addEventListener(ev, (e) => {
      e.preventDefault();
      smUploadZone.classList.remove("dragover");
    });
  });
  smUploadZone.addEventListener("drop", (e) => smAddFiles(e.dataTransfer.files));
}

function initUserSampleManager() {
  if (sampleManagerBtn) sampleManagerBtn.addEventListener("click", openSampleManager);
  if (smBackBtn) smBackBtn.addEventListener("click", requestCloseSampleManager);
  if (smSaveBtn) smSaveBtn.addEventListener("click", saveSmSession);
  if (smRevertBtn) smRevertBtn.addEventListener("click", () => restoreSmSnapshot());
  smUpdateSessionButtons();
  
  // 初始化全屏鼓组编辑器
  initializeKitEditor();
  
  setupSmUpload();
  userSamplesReadyPromise = loadUserSamples();
}

