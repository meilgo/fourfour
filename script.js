const STEPS = window.FOURFOUR_PRESETS.STEPS;
const instruments = window.FOURFOUR_PRESETS.instruments;
const BANKS = window.FOURFOUR_PRESETS.BANKS;
const MAX_BANKS = window.FOURFOUR_PRESETS.MAX_BANKS || 8;

/* ---------- i18n ---------- */
const LANGUAGES = ["en", "zh"];
const i18n = {
  en: {
    settings: "Settings",
    offlineAudioMissing: "Could not load the drum sounds. Keep offline-samples.js next to index.html and try again.",
    diTitle: "Drum import",
    diChoose: "Choose or drop an audio file",
    diFormats: "WAV, MP3, M4A and more · Up to 5 minutes / 64 MB",
    diInfo: "Audio stays on this device. Clear drum loops work best. Other instruments can cause missed or extra hits.",
    diLoading: "Reading audio and detecting hits…",
    diDecode: "Could not read this audio. Try a WAV or MP3 file.",
    diLimit: "Choose an audio clip up to 5 minutes and 64 MB.",
    diError: "Analysis failed. Try another clip.",
    diNone: "No clear hits here. Try a different section or increase sensitivity.",
    diReplace: "Change file",
    diWaveHint: "Click the waveform to set the first beat",
    diStart: "Start (s)",
    diBars: "Bars",
    diAlign: "Auto-align",
    diAlignHint: "Estimate the first beat and BPM again from this position",
    diPlay: "Play or stop preview",
    diOriginal: "Original",
    diPreview: "Drums",
    diCompare: "Play together",
    diHits: "{n} hits",
    diSensitivity: "Sensitivity",
    diAll: "To end",
    diOrder: "Arrangement",
    diSummary: "{bars} bars → {banks} banks",
    diMode: "Bank grouping",
    diSmart: "Up to 8 banks",
    diCompact: "Up to 4 banks",
    diExact: "Exact only",
    diSeparate: "Separate",
    diMerged: "• Local variations in {n} bars",
    diUnchanged: "All detected hits kept. Select a bar to preview from there.",
    diBar: "Bar {i} · Bank {name}",
    diMatch: "{n} in group · Next ›",
    diRepeat: "Matching bars",
    songSeek: "Go to bar",
    diDetach: "Make unique",
    diRelink: "Rejoin",
    diHome: "Return to the first bar",
    diFrom: "From bar {n}",
    diHint: "Edit shared banks on top and individual slots below. Press ▶ beside Order to loop the arrangement.",
    diName: "New rhythm name",
    diApply: "Import to sequencer",
    diDuplicate: "Choose a new name. Existing rhythms are kept.",
    diRecording: "Finish recording before importing audio.",
    diListenError: "Could not play the preview. Check your kit and audio settings.",
    diStorage: "Browser storage is unavailable. Continue with a temporary rhythm for this session?",
    diDraft: "Your unsaved pattern will also be saved as “{name}”.",
    language: "Language",
    lighting: "Pad lighting",
    rhythm: "Rhythm",
    sample: "Sample",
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
    songOrder: "Order",
    songPlay: "Loop arrangement",
    songRepeat: "Repeat this bank (1–999)",
    songSlot: "Bars {a}–{b} · {name} · Right-click for repeats, double-click to clear",
    previousPage: "Scroll left",
    nextPage: "Scroll right",
    seqSlotEmpty: "Empty step — click to assign a bank",
    setRepeat: "Set repeat count",
    repeatHint: "How many times to play this bank (1-8)",
    themeStudio: "Studio", themeToy: "Toy", themeReal: "Real",
    themeSwitch: "Cycle themes · Studio / Toy / Real",
    scene_pulse: "Pulse", scene_bounce: "Bounce",
    scene_tape: "Reels", scene_press: "Pistons", scene_scope: "Scope",
    scenePick: "Choose animation",
    scene_train: "Night Train",
    scene_pond: "Koi Pond",
    scene_highway: "Sunset Run",
    scene_band: "Bot Crew",
    scene_visitors: "Visitors",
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
    channelSelect: "Channel Selection",
    electronicGroup: "Electronic", beatsGroup: "Hip-Hop / Latin", otherGroup: "Other",
    groupPick: "Browse rhythm styles", currentGroup: "Back to current rhythm",
    custom: "Custom",
    saveRhythm: "Save Rhythm",
    renameRhythm: "Rename",
    deleteRhythm: "Delete",
    rhythmNamePlaceholder: "My rhythm",
    rhythmNameExists: "This name already exists. Please choose another.",
    rhythmSaveFailed: "The browser could not save this change. Check available storage and try again before closing the page.",
    rhythmTemporary: "Recent edits are only in this tab. Free up browser storage and save again.",
    draftSaved: "Edits saved as {name}",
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
    smAdded: "Samples added. Save to keep them.",
    smStorageFailed: "Could not save. Check browser storage and permissions.",
    rhythmConflict: "Another tab changed this rhythm. Save your edits under a new name before closing.",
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
    metroMode:"Metronome", metroSig:"Time signature", metroDiv:"Subdivisions per beat",
    metroTap:"TAP TEMPO", metroHint:"Tap to set BPM. Each number is one beat, including in eighth-note meters.",
    metroHelp:"Click a beat to cycle through accent, normal and silent.",
    metroStrong:"Accent", metroNormal:"Normal", metroRest:"Silent",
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
    loopBpmHint: "Set the BPM on the transport first, then hit the pads along the click",
    playNeedLoop: "No loop recorded yet \u2014 tap LOOP and hit some pads to record",
    dpSaveRhythm: "Save as Pad Rhythm",
    dpSaveEmpty: "No loops or arrangement to save yet",
    dpSaveTemporary: "Browser storage is unavailable. This rhythm is only available in this tab.",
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
    keyMapConflict: "Key is already in use",
    keyMapPad: "Pad {n}",
    dpChannel: "Channel",
    dpLayer: "Layer",
    dpDone: "Done",
    dpEditHint: "Drag to move · drag corners to resize",
    dpResetLayout: "Reset layout",
    dpResetConfirm: "Restore the size and position of all eight pads?",
    dpEmptyLibrary: "Record a Loop, then save it as a rhythm here.",
    dpSavedRhythms: "Pad rhythms",
    dpTouchHint: "Hold a pad to adjust its size, channel or layer.",
    dpMouseHint: "Right-click a pad to choose its channel or layer.",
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
    offlineAudioMissing: "未能加载内置鼓声。请确认 offline-samples.js 和 index.html 在同一目录，再重试。",
    diTitle: "自动扒鼓",
    diChoose: "选择音频或拖到这里",
    diFormats: "支持 WAV、MP3、M4A 等格式，最长 5 分钟，最大 64 MB",
    diInfo: "音频仅在本机处理。鼓声清晰的片段效果更好，复杂混音可能出现漏拍或误判。",
    diLoading: "正在读取音频并识别鼓点…",
    diDecode: "无法读取这段音频，请尝试 WAV 或 MP3 文件。",
    diLimit: "请选择 5 分钟以内、大小不超过 64 MB 的音频。",
    diError: "分析失败，请更换片段后重试。",
    diNone: "这段没有识别到明显鼓点，可换个起点或调高灵敏度。",
    diReplace: "更换音频",
    diWaveHint: "点击波形设置第一拍",
    diStart: "起点（秒）",
    diBars: "小节数",
    diAlign: "自动对齐",
    diAlignHint: "从当前起点重新估算第一拍和 BPM",
    diPlay: "播放或停止试听",
    diOriginal: "原音",
    diPreview: "鼓点",
    diCompare: "叠加对比",
    diHits: "共 {n} 个鼓点",
    diSensitivity: "灵敏度",
    diAll: "至结尾",
    diOrder: "小节编排",
    diSummary: "{bars} 小节 → {banks} 个 Bank",
    diMode: "Bank 归组",
    diSmart: "智能 ≤ 8 组",
    diCompact: "精简 ≤ 4 组",
    diExact: "仅合并相同",
    diSeparate: "每小节独立",
    diMerged: "• 标记了 {n} 个有变化的小节",
    diUnchanged: "已保留全部鼓点。点击小节可从该处试听。",
    diBar: "第 {i} 小节 · Bank {name}",
    diMatch: "同组 {n} 处 · 下一处 ›",
    diRepeat: "重复段落",
    songSeek: "跳转到小节",
    diDetach: "独立此小节",
    diRelink: "重新合并",
    diHome: "回到第一小节",
    diFrom: "从第 {n} 小节试听",
    diHint: "上排编辑公用鼓型，下排调整局部变化。点「编排」右侧的 ▶ 循环连播。",
    diName: "新节奏名称",
    diApply: "导入音序",
    diDuplicate: "请填写未使用的节奏名称，已有节奏会保留。",
    diRecording: "请先结束录音，再导入音频。",
    diListenError: "无法试听，请检查鼓组和音频设置。",
    diStorage: "浏览器无法保存节奏，是否继续导入？本次修改仅在当前页面有效。",
    diDraft: "当前未保存的编排也会另存为「{name}」。",
    language: "语言",
    lighting: "鼓垫灯效",
    rhythm: "节奏型",
    sample: "鼓组",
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
    songOrder: "编排",
    songPlay: "循环播放整段编排",
    songRepeat: "连续播放次数（1–999）",
    songSlot: "第 {a}–{b} 小节 · {name} · 右键设置重复次数，双击清空",
    previousPage: "向左翻页",
    nextPage: "向右翻页",
    seqSlotEmpty: "空步骤—点击选择一个 bank",
    setRepeat: "设置重复次数",
    repeatHint: "该 bank 连续播放几遍（1-8）",
    themeStudio: "黑白", themeToy: "童趣", themeReal: "真实",
    themeSwitch: "切换主题 · 黑白 / 童趣 / 真实",
    scene_pulse: "脉冲", scene_bounce: "弹跳",
    scene_tape: "双卷盘", scene_press: "节拍活塞", scene_scope: "示波器",
    scenePick: "选择动画",
    scene_train: "夜行列车",
    scene_pond: "锦鲤池",
    scene_highway: "落日公路",
    scene_band: "机械舞团",
    scene_visitors: "天外来客",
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
    channelSelect: "通道选择",
    electronicGroup: "电子", beatsGroup: "嘻哈 / 拉丁", otherGroup: "其他",
    groupPick: "浏览节奏分类", currentGroup: "返回当前节奏",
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
    smAdded: "已加入采样库，点击保存以保留。",
    smStorageFailed: "浏览器无法保存，请检查存储空间或权限。",
    rhythmConflict: "其他页面改动了同名节奏。当前编辑仅在本页保留，请在关闭前换个名字另存。",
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
    metroMode:"节拍器", metroSig:"拍号", metroDiv:"每拍细分",
    metroTap:"点按测速", metroHint:"连续点按设置 BPM。每个数字算一拍，八分拍号按八分音符计速。",
    metroHelp:"点击拍数，依次切换重音、普通和静音",
    metroStrong:"重音", metroNormal:"普通", metroRest:"静音",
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
    loopBpmHint: "建议先在传输区设好 BPM，再跟着 click 敲击录制",
    playNeedLoop: "还没有录制 loop，先点 LOOP 敲几下录制吧",
    dpSaveRhythm: "保存为打击节奏",
    dpSaveEmpty: "还没有可保存的 loop 或接龙内容",
    dpSaveTemporary: "浏览器未能保存，此节奏仅在当前页面可用。",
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
    keyMapConflict: "该按键已被占用",
    keyMapPad: "Pad {n}",
    dpChannel: "通道",
    dpLayer: "层级",
    dpDone: "完成",
    dpEditHint: "拖动移动位置 · 拖动四角调整大小",
    dpResetLayout: "重置布局",
    dpResetConfirm: "恢复全部八个打击垫的默认位置和大小？",
    dpEmptyLibrary: "录好 Loop 后，点「保存到节奏」即可在这里找到它。",
    dpSavedRhythms: "打击节奏",
    dpTouchHint: "长按打击垫，可调整大小、通道和层级。",
    dpMouseHint: "右键点击打击垫，可切换通道和层级。",
    rhythmSaveFailed: "浏览器未能保存本次操作。请检查本地存储空间，关闭页面前重试。",
    rhythmTemporary: "最近的编辑仅保留在当前页面，请腾出浏览器存储空间后重新保存。",
    draftSaved: "编辑内容已另存为「{name}」",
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
  document.querySelectorAll("#languageChips .chip").forEach(chip => {
    chip.classList.toggle("active", chip.dataset.lang === lang);
  });
  if (metro.active) renderMetroBeats();
  if (dpPadModeActive) {
    closeDpMenu();
    dpCloseLoopMenu();
    dpShowHint("");
    dpRefreshPads();
    dpUpdateLoopUI();
  }
  const rhythmGrid = document.getElementById("rhythmChips");
  if (rhythmGrid.dataset.group) showRhythmGroup(rhythmGrid.dataset.group);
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
let editingSlot = null; // A sequence occurrence can override individual cells of a shared bank.
let bankCount = 2; // 音序按需扩展，打击模式的 Loop 仍使用 MAX_BANKS
let sequence = [null, null]; // 播放序列槽位：每项 null=空槽 或 { bank, repeat }；全空表示默认顺序播放
let playOrder = []; // buildPlayOrder() 展开后的播放队列 [{ bank, repeat }]
let playSlotIdx = 0; // 当前播放到 playOrder 的第几项
let soundingBar = null; // 调度需领先音频，界面只在听到新小节后跟进
let songBars = 0;
let slotRepeatLeft = 1; // 当前槽位剩余重复遍数
let slotPrimed = false; // 当前槽位是否已进入第一遍（区分启动时的首次回绕）

function makeEmptyBank() {
  return instruments.map(() => Array(STEPS).fill(0));
}
let bankStates = Array.from({ length: bankCount }, makeEmptyBank);

// bank 序号 -> 字母名（A, B, C ...）
function bankName(idx) {
  let label = "";
  for (let n = idx + 1; n > 0; n = Math.floor((n - 1) / 26)) {
    label = String.fromCharCode(65 + (n - 1) % 26) + label;
  }
  return label;
}

// 扩容到 n 组 bank（仅新增空 bank，不缩容、不删除已有内容）
function ensureBankCount(n) {
  const target = Math.max(1, n | 0);
  while (bankStates.length < target) bankStates.push(makeEmptyBank());
  bankCount = bankStates.length;
  if (currentBank >= bankCount) currentBank = 0;
}

// 构建播放队列：sequence 非空则用其展开；否则按字母顺序取有内容的 bank 各播 1 遍
function buildPlayOrder() {
  playOrder = [];
  soundingBar = null;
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
  songBars = 0;
  for (const entry of playOrder) {
    entry.firstBar = songBars + 1;
    songBars += entry.repeat;
  }
  slotRepeatLeft = Math.min(slotRepeatLeft, playOrder[playSlotIdx].repeat);
}

// 复位播放指针到序列首位，供 start/restart 调用
function resetPlayheadSeq() {
  buildPlayOrder();
  playSlotIdx = 0;
  const slot = playOrder[0] || { bank: 0, repeat: 1 };
  slotRepeatLeft = slot.repeat;
  slotPrimed = false;
  setBank(slot.bank, sequence[slot.slotIdx]);
  currentStep = STEPS - 1; // 使首次 advanceStep 落到第 0 步
}

const sequencer = document.getElementById("sequencer");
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
const schemeSelector = document.getElementById("schemeSelector");
const lightingToggle = document.getElementById("lightingToggle");
const pageLoader = document.getElementById("pageLoader");
const sceneCanvas = document.getElementById("sceneCanvas");
const appEl = document.querySelector(".app");

// 窗口大小或浏览器缩放变化时：对 .app 做 CSS zoom 缩放，
// 同时考虑窗口可用宽高，确保 UI 不会被 body flex 容器挤到一起；
// 超过 125% 不再继续缩放，直接由 body overflow 产生滚动条。
function updateAppScale() {
  const scale = window.visualViewport ? window.visualViewport.scale : 1;
  // body 水平 padding 为 16px + 16px = 32px，垂直 padding 为 8px + 8px = 16px
  const availableWidth = Math.max(1, window.innerWidth - 32);
  const availableHeight = Math.max(1, window.innerHeight - 16);
  const isCollapsed = appEl && appEl.classList.contains('collapsed');
  const tabletStack = window.matchMedia("(pointer:coarse) and (min-width:700px) and (max-width:1023px)").matches;
  appEl.classList.toggle("tablet-stack", tabletStack);
  const naturalWidth = tabletStack ? Math.min(1120, Math.max(980, Math.floor(availableWidth * 1.21))) : isCollapsed ? 1320 : 1360;
  const naturalHeight = 788;
  // 当可用宽高不足时，需要把 .app 缩放到适应窗口；同时抵消浏览器缩放
  const widthScale = naturalWidth / availableWidth;
  const heightScale = naturalHeight / availableHeight;
  const hardware = document.documentElement.dataset.theme === "real";
  // Allow the real panel to fill large monitors while preserving desk margins.
  const needed = hardware
    ? Math.max(scale / 1.55, widthScale * 1.075, heightScale)
    : Math.max(scale, widthScale, heightScale);
  // 触屏横向 1024px 时整机可见；竖屏仍限制缩小幅度，避免鼓垫过小。
  const limit = window.matchMedia("(pointer: coarse)").matches ? 1.42 : 1.25;
  const clamped = tabletStack ? Math.max(1, widthScale) :
    hardware ? Math.min(needed, 1.45) : Math.max(1, Math.min(needed, limit));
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
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
// Read once and subscribe. Querying matches from a RAF before Chromium dispatches
// the change event can consume that change and leave the old effects running.
let reducedMotion = motionPreference.matches;
motionPreference.addEventListener("change", event => { reducedMotion = event.matches; });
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
let activeMergedMarker = null;
const beatMarkers = document.getElementById("beatMarkers");
const trackVolumesContainer = document.getElementById("trackVolumes");

let pads = [];
let isPlaying = false;
let isLoadingAudio = false;
let isRecording = false;
let recordPending = null;
let recordMonitor = null;
let recordedFrames = 0;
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

const SCHEMES = ['aura', 'keylight', 'off'];
const LIGHTING_KEY = "fourfour_lighting";
let lightingScheme = "aura";
try {
  const saved = localStorage.getItem(LIGHTING_KEY);
  if (SCHEMES.includes(saved)) lightingScheme = saved;
} catch {} // Private browsing may disable storage.
let lightingEnabled = lightingScheme !== "off";
let schemeBeforeOff = lightingEnabled ? lightingScheme : "aura";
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
var trackLabels = [];
const trackVolumes = Array(instruments.length).fill(0.8);
const mutedTracks = Array(instruments.length).fill(false);
const soloTracks = Array(instruments.length).fill(false);
let kitChannelAssignments = {}; // { kitName: { bankIdx: { rowIdx: channelKey } } }
const dpChannelsByKit = Object.create(null); // 打击垫独立于音序 Bank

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
    return true;
  } catch (e) { return false; }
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
let sampleBuffers = Object.create(null);
const pendingDecodes = new WeakMap();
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
const arrangements = window.FOURFOUR_PRESETS.arrangements || {};

// 某些节奏预设中，特定鼓件使用固定 layer 而非最大层
// 支持按当前套件（currentKit）覆盖，例如 Rock 的 Hi-Hat 在默认套件用第 2 层，在 Acoustic 用第 1 层
const patternLayers = window.FOURFOUR_PRESETS.patternLayers;

// 节奏预设中需要切换的通道配置：{ 节奏名: { 行索引: 通道 key } }
const patternChannels = window.FOURFOUR_PRESETS.patternChannels;

// 节奏预设中的重音标记位置
const patternAccents = window.FOURFOUR_PRESETS.patternAccents;

// 内置节奏的默认速度与鼓组
const patternSettings = window.FOURFOUR_PRESETS.patternSettings;

const CUSTOM_BLANK_NAME = "__custom__";
const CUSTOM_PATTERN_KEY = "fourfour_custom_patterns";
let customPatterns = {};
let unsavedRhythmEdits = false;

/* ---------- 打击模式独立节奏命名空间（声明须于 init 代码之前，避免 TDZ） ---------- */
const DP_RHYTHM_STORAGE_KEY = "fourfour_dp_rhythms_v1";
let dpRhythms = {}; // { [name]: { layers: [{grid,length}], bpm, kit, createdAt } }
let dpCurrentRhythm = null; // 当前选中的打击节奏名 (null = 空白)

// Entries are replaced as whole snapshots. Only merge names edited in this
// tab. localStorage has no transaction across simultaneous browser processes.
const rhythmBases = new Map();

// Web Locks serialize our writes, but a different renderer can still see an
// older localStorage value immediately after acquiring the lock. Store only a
// short-lived checksum in IndexedDB, never another copy of the user's songs.
const staleRhythmReads = new Set();
async function rhythmChecksum(raw) {
  if (raw == null) return "";
  const bytes = new TextEncoder().encode(raw);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash)).join(".");
}

async function checkedRhythmWrite(key, action) {
  const marker = "revision:" + key; // separate from uploaded sample ids (us1, us2, ...)
  let before, canStamp = false;
  try {
    const last = await idbReadValue(marker);
    before = localStorage.getItem(key);
    // An older build, a storage reset or an external edit may have replaced
    // the library entirely. Only check propagation of recent writes.
    if (last && Date.now() - last.time < 30000 && await rhythmChecksum(before) !== last.hash) {
      for (let attempt = 0; attempt < 4; attempt++) {
        await new Promise(resolve => setTimeout(resolve, 8));
        before = localStorage.getItem(key);
        if (await rhythmChecksum(before) === last.hash) break;
      }
      if (await rhythmChecksum(before) !== last.hash) staleRhythmReads.add(key);
    }
    canStamp = true;
  } catch { /* private browsing can deny IndexedDB while localStorage works */ }
  let result;
  try { result = action(); }
  finally { staleRhythmReads.delete(key); }
  if (canStamp) {
    try {
      const after = localStorage.getItem(key);
      if (after !== before) {
        await idbWriteValue(marker, {time:Date.now(), hash:await rhythmChecksum(after)});
      }
    } catch { /* The primary save already completed. Keep it usable without a marker. */ }
  }
  return result;
}

async function withRhythmLock(key, action) {
  let entered = false;
  try {
    if (navigator.locks?.request) {
      return await navigator.locks.request(key, () => {
        entered = true;
        return checkedRhythmWrite(key, action);
      });
    }
  } catch (error) {
    if (entered) throw error;
  }
  return action();
}

function readRhythmLibrary(key, raw) {
  const data = raw && JSON.parse(raw);
  const library = Object.create(null);
  if (!data || typeof data !== "object" || Array.isArray(data)) return library;
  if (key === DP_RHYTHM_STORAGE_KEY) return Object.assign(library, data);
  for (const [name, entry] of Object.entries(data)) {
    if (!Array.isArray(entry?.banks) && !Array.isArray(entry?.pattern)) continue;
    let target = name;
    // Older user songs can collide with presets added in a later version.
    if (!name || name === CUSTOM_BLANK_NAME || name in patterns) {
      const base = name && name !== CUSTOM_BLANK_NAME ? name : t("newRhythm");
      let n = 2;
      do { target = base + " (" + n++ + ")"; }
      while (target in patterns || target in data || target in library);
    }
    library[target] = entry;
  }
  return library;
}

function loadRhythmLibrary(key) {
  let library = Object.create(null), raw;
  try {
    raw = localStorage.getItem(key);
    library = readRhythmLibrary(key, raw);
    rhythmBases.set(key, {raw, entries:{...library}});
  } catch {
    // An unreadable library must not be overwritten with a blank one.
    rhythmBases.delete(key);
  }
  return library;
}

function writeRhythmLibrary(key, next, copyFrom) {
  if (staleRhythmReads.has(key)) return "rhythmConflict";
  try {
    const raw = localStorage.getItem(key);
    const base = rhythmBases.get(key) ?? {entries:{}};
    let merged = next;
    let restore;
    if (raw !== base.raw) {
      merged = readRhythmLibrary(key, raw);
      const names = new Set([...Object.keys(base.entries), ...Object.keys(next)]);
      for (const name of names) {
        const original = Object.hasOwn(base.entries, name) ? base.entries[name] : undefined;
        const updated = Object.hasOwn(next, name) ? next[name] : undefined;
        if (original === updated) continue;
        if (JSON.stringify(original) !== JSON.stringify(merged[name])) {
          // Save As keeps the remote version of the original name. Apply this
          // change locally only after the copy has been safely persisted.
          if (name !== copyFrom) return "rhythmConflict";
          restore = name;
          continue;
        }
        if (updated === undefined) delete merged[name];
        else merged[name] = updated;
      }
    }
    const encoded = JSON.stringify(merged);
    localStorage.setItem(key, encoded);
    if (restore !== undefined) {
      if (Object.hasOwn(merged, restore)) next[restore] = merged[restore];
      else delete next[restore];
    }
    // A merged library can contain other tabs' songs absent from this editor.
    // Continue comparing against storage until this tab explicitly reloads it.
    rhythmBases.set(key, {raw:merged === next ? encoded : undefined, entries:{...next}});
    return null;
  } catch { return "rhythmSaveFailed"; }
}

function loadCustomPatterns() {
  customPatterns = loadRhythmLibrary(CUSTOM_PATTERN_KEY);
}

function saveCustomPatternsToStorage(next = customPatterns, copyFrom) {
  const error = writeRhythmLibrary(CUSTOM_PATTERN_KEY, next, copyFrom);
  const notice = document.getElementById("rhythmStorageNotice");
  if (!error) notice.hidden = true;
  else if (next === customPatterns) {
    notice.dataset.i18n = error === "rhythmConflict" ? error : "rhythmTemporary";
    notice.textContent = t(notice.dataset.i18n);
    notice.hidden = false;
  }
  return error;
}

function commitRhythmLibrary(next, copyFrom) {
  const error = saveCustomPatternsToStorage(next, copyFrom);
  if (error) {
    openDialogModal({title:t("tip"), message:t(error), type:"alert", confirmText:t("ok")});
    return false;
  }
  customPatterns = next;
  return true;
}

function isBuiltInRhythm(name) {
  return name !== CUSTOM_BLANK_NAME && Object.hasOwn(patterns, name);
}

function isCustomRhythm(name) {
  return name !== CUSTOM_BLANK_NAME && Object.hasOwn(customPatterns, name);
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

function setBank(idx, slot = null) {
  if (mergedTimeline) return; // 合并时间线下不区分 bank
  if (idx < 0 || idx >= bankStates.length) return;
  if (idx === currentBank && editingSlot === slot) return;
  editingSlot = slot;
  currentBank = idx;
  seqSlotsEl.querySelector(".viewing")?.classList.remove("viewing");
  if (slot) {
    const key = seqSlotsEl.querySelector('[data-slot="' + sequence.indexOf(slot) + '"]');
    key?.classList.add("viewing");
    revealSongKey(key);
  }
  updateSongPosition();
  bankTabs.querySelectorAll(".bank-btn").forEach((btn) => {
    const on = parseInt(btn.dataset.bank, 10) === currentBank;
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-pressed", String(on));
    if (on) revealSongKey(btn);
  });
  syncDomToBank();
}

function layerAt(bank, row, col, slot = editingSlot) {
  if (!mergedTimeline && slot?.bank === bank) {
    const change = slot.changes?.[row*STEPS + col];
    if (change != null) return change;
  }
  return bankStates[bank][row][col];
}

function editLayer(bank, row, col, layer) {
  if (!mergedTimeline && editingSlot?.bank === bank) {
    const key = row*STEPS + col;
    const changes = editingSlot.changes ??= {};
    if (layer === bankStates[bank][row][col]) delete changes[key];
    else changes[key] = layer;
    if (!Object.keys(changes).length) delete editingSlot.changes;
    seqSlotsEl.querySelector(".viewing")?.classList.toggle("varied", !!editingSlot.changes);
  } else {
    bankStates[bank][row][col] = layer;
  }
}

function copySongSlot(slot) {
  if (!slot) return null;
  const copy = {bank:slot.bank, repeat:Math.max(1, slot.repeat | 0)};
  if (slot.changes) copy.changes = {...slot.changes};
  return copy;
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
      updatePadVisuals(pad, layerAt(bank, rowIdx, c), maxLayer);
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

function buildPatternRow(name, rowIdx, bank = 0) {
  const pattern = arrangements[name]?.[bank] ?? patterns[name];
  if (!pattern) return Array(STEPS).fill(0);
  const maxLayer = getMaxLayer(rowIdx, bank);
  const defaultLayer = getPatternLayer(name, rowIdx, maxLayer);
  return Array.from({ length: STEPS }, (_, col) => {
    const layer = resolvePatternCell(pattern[rowIdx], col, defaultLayer);
    return layer > 0 ? Math.min(layer, maxLayer) : 0;
  });
}

function applyPatternToBank(name, bank) {
  if (!patterns[name]) return;
  bankStates[bank] = instruments.map((_, rowIdx) => buildPatternRow(name, rowIdx, bank));
}

function applyPattern(name) {
  applyPatternToBank(name, currentBank);
  syncDomToBank();
}

// 由存储的 bank 格（每行 [col, layer] 列表）构造一个 bank 网格
function bankFromCells(bankPattern, bank = 0) {
  return instruments.map((_, rowIdx) => {
    const maxLayer = getMaxLayer(rowIdx, bank);
    const row = Array.isArray(bankPattern?.[rowIdx]) ? bankPattern[rowIdx] : [];
    return Array.from({ length: STEPS }, (_, col) => {
      const cell = row.find((item) => Array.isArray(item) && item[0] === col);
      return Number.isInteger(cell?.[1]) ? clampNum(cell[1], 0, maxLayer) : 0;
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
  editingSlot = null;
  sequence = [null, null];
  // A long import must not leave hundreds of blank banks on the next preset.
  const initialCount = bankCount > MAX_BANKS ? 2 : Math.max(2, bankCount);
  if (name === CUSTOM_BLANK_NAME) {
    bankStates = Array.from({ length: initialCount }, makeEmptyBank);
    syncBankCount();
    accentSteps = [];
    buildBeatMarkers();
    onBankingChanged();
    return;
  }
  if (patterns[name]) {
    const bars = arrangements[name]?.length || 1;
    const n = Math.max(initialCount, bars);
    bankStates = Array.from({ length: n }, (_, bank) =>
      bank < bars
        ? instruments.map((_, rowIdx) => buildPatternRow(name, rowIdx, bank))
        : makeEmptyBank()
    );
    if (bars > 1) {
      sequence = Array.from({ length: bars }, (_, bank) => ({ bank, repeat: 1 }));
    }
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
      bankStates = data.banks.map(bankFromCells);
      syncBankCount();
    } else if (Array.isArray(data.pattern)) {
      // 旧版单 bank：bank 0 填充，其余空白（至少 2 组）
      const n = initialCount;
      bankStates = Array.from({ length: n }, (_, bank) =>
        bank === 0 ? bankFromCells(data.pattern) : makeEmptyBank()
      );
      syncBankCount();
    } else {
      bankStates = Array.from({ length: initialCount }, makeEmptyBank);
      syncBankCount();
    }
    // 还原播放序列（保留空槽 null；旧数据无此字段则保持 [null,null]）
    if (Array.isArray(data.sequence)) {
      sequence = data.sequence.map((s) =>
        s && Number.isInteger(s.bank) && s.bank >= 0 && s.bank < bankCount
          ? copySongSlot(s)
          : null
      );
      if (!sequence.length) sequence.push(null);
    }
    accentSteps = Array.isArray(data.accents) ? [...data.accents] : [];
    buildBeatMarkers();
    onBankingChanged();
  }
}

// 保存每个 Bank 的非空格，旧数据无此字段时按单 Bank 处理。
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

function captureRhythm() {
  const banks = serializeAllBanks();
  return {
    pattern: banks[0], banks, bankCount,
    channels: Object.fromEntries(Object.entries(kitChannelAssignments[currentKit] || {})
      .filter(([bank]) => bank < bankCount).map(([bank, rows]) => [bank, {...rows}])),
    sequence: sequence.map(copySongSlot),
    accents: [...accentSteps], bpm, kit: currentKit, createdAt: Date.now(),
  };
}

async function saveCurrentRhythm(name) {
  if (!name || !name.trim()) return false;
  const trimmed = name.trim();
  if (trimmed === CUSTOM_BLANK_NAME || trimmed in patterns) {
    await openDialogModal({
      title: t("tip"),
      message: t("rhythmNameExists"),
      type: "alert",
      confirmText: t("ok"),
    });
    return false;
  }
  const original = currentRhythm;
  const source = trimmed !== original ? original : undefined;
  const snapshot = captureRhythm();
  return withRhythmLock(CUSTOM_PATTERN_KEY, () => {
    if (!commitRhythmLibrary({...customPatterns, [trimmed]:snapshot}, source)) return false;
    if (currentRhythm === original) {
      unsavedRhythmEdits = false;
      currentRhythm = trimmed;
    }
    renderRhythmChips();
    selectRhythmChip(currentRhythm);
    updateRhythmActions();
    return true;
  });
}

async function renameCurrentRhythm(newName) {
  if (!isCustomRhythm(currentRhythm)) return false;
  if (!newName || !newName.trim()) return false;
  const trimmed = newName.trim();
  if (trimmed === currentRhythm) return true;
  if (trimmed === CUSTOM_BLANK_NAME || trimmed in patterns || isCustomRhythm(trimmed)) {
    await openDialogModal({
      title: t("tip"),
      message: t("rhythmNameExists"),
      type: "alert",
      confirmText: t("ok"),
    });
    return false;
  }
  const original = currentRhythm;
  return withRhythmLock(CUSTOM_PATTERN_KEY, () => {
    if (!isCustomRhythm(original) || isCustomRhythm(trimmed)) return false;
    const next = {...customPatterns, [trimmed]:customPatterns[original]};
    delete next[original];
    if (!commitRhythmLibrary(next)) return false;
    if (currentRhythm === original) currentRhythm = trimmed;
    renderRhythmChips();
    selectRhythmChip(currentRhythm);
    return true;
  });
}

function deleteCurrentRhythm() {
  if (!isCustomRhythm(currentRhythm)) return;
  const original = currentRhythm;
  return withRhythmLock(CUSTOM_PATTERN_KEY, () => {
    const next = {...customPatterns};
    delete next[original];
    if (!commitRhythmLibrary(next)) return;
    renderRhythmChips();
    if (currentRhythm === original) selectRhythm("Rock");
  });
}

function autoSaveCustomRhythm() {
  if (dpPadModeActive || metro.active) return;
  if (!isCustomRhythm(currentRhythm)) {
    unsavedRhythmEdits = true;
    return;
  }
  customPatterns[currentRhythm] = {
    ...customPatterns[currentRhythm],
    ...captureRhythm(),
    createdAt:customPatterns[currentRhythm].createdAt ?? Date.now(),
  };
  return withRhythmLock(CUSTOM_PATTERN_KEY, () => saveCustomPatternsToStorage());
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
    chip.classList.toggle("active", !chip.dataset.dpRhythm && chip.dataset.rhythm === name);
  });
  showRhythmGroup(rhythmGroupFor(name));
}

function updateRhythmActions() {
  const actions = document.getElementById("rhythmActions");
  if (!actions) return;
  actions.hidden = !!dpPadModeActive;
  actions.classList.add("visible");
  const isCustom = isCustomRhythm(currentRhythm);
  const renameBtn = document.getElementById("renameRhythmBtn");
  if (renameBtn) renameBtn.style.display = isCustom ? "block" : "none";
  const deleteBtn = document.getElementById("deleteRhythmBtn");
  if (deleteBtn) deleteBtn.style.display = isCustom ? "block" : "none";
}

async function selectRhythm(name) {
  if (dpPadModeActive || metro.active) return;
  const previousKit = currentKit;
  currentRhythm = name;
  unsavedRhythmEdits = false;
  selectRhythmChip(name);
  updateRhythmActions();

  trackVolumes.fill(0.8);
  if (isBuiltInRhythm(name)) {
    const settings = patternSettings[name];
    if (settings?.bpm) setBpm(settings.bpm);
    if (settings?.kit && settings.kit !== currentKit) setKit(settings.kit);
  } else if (isCustomRhythm(name)) {
    if (Number.isFinite(customPatterns[name].bpm)) setBpm(customPatterns[name].bpm);
    if (customPatterns[name].kit && customPatterns[name].kit !== currentKit) {
      setKit(customPatterns[name].kit);
    }
  }
  trackVolumes.forEach((v, i) => setTrackVolume(i, v));
  applyPatternChannels(name);
  applyPatternAllBanks(name);
  if (seqPlayArrangement && !mergedTimeline) {
    playSlotIdx = 0;
    slotRepeatLeft = playOrder[0]?.repeat || 1;
    slotPrimed = true;
    updateSeqSlotHighlight();
  }
  const entry = playOrder[0];
  if (entry && (sequence[entry.slotIdx]?.changes || seqPlayArrangement || entry.bank !== 0)) {
    setBank(entry.bank, sequence[entry.slotIdx] ?? null);
  } else setBank(0);
  syncDomToBank();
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
  // Do not suspend a grid change on decoding. Wait only after the new state
  // is complete, and include any new bank-specific voices on same-kit loads.
  if (audioCtx) {
    if (currentKit === previousKit) loadPromise = null;
    await ensureAudio();
  }
}

const rhythmGroups = [
  { key: "rock", label: "Rock", names: ["Rock", "Rock Drive", "Rock Half", "Rock Fast"] },
  { key: "funk", label: "Funk", names: ["Funk", "Funk Dry", "Funk Disco", "Funk Break"] },
  { key: "electronic", label: "electronicGroup", names: ["Techno", "House", "House Dub", "Drum & Bass", "D&B Roll"] },
  { key: "beats", label: "beatsGroup", names: ["Hip-Hop", "Lo-Fi Hop", "Trap", "Reggaeton"] }
];

function rhythmGroupFor(name) {
  if (name === CUSTOM_BLANK_NAME || isCustomRhythm(name)) return "custom";
  return rhythmGroups.find(group => group.names.includes(name))?.key || "other";
}

function showRhythmGroup(key) {
  const grid = document.getElementById("rhythmChips");
  const picker = document.getElementById("rhythmGroup");
  const group = picker.groups.find(item => item.key === key) || picker.groups[0];
  grid.dataset.group = group.key;
  document.getElementById("rhythmNew").hidden = !!dpPadModeActive || group.key === "custom";
  picker.dataset.i18n = group.label;
  picker.textContent = t(group.label);
  grid.querySelectorAll(".chip").forEach(btn => {
    btn.hidden = btn.dataset.group !== group.key;
  });
  grid.scrollTop = 0;
  const current = document.getElementById("rhythmCurrent");
  const selected = dpPadModeActive ? dpCurrentRhythm : currentRhythm;
  const home = dpPadModeActive ? "pads" : rhythmGroupFor(selected);
  current.hidden = !selected || group.key === home;
  current.textContent = selected === CUSTOM_BLANK_NAME ? t("custom") : selected || "";
  current.onclick = () => showRhythmGroup(home);
  scheduleRevealPositionRefresh();
}

function renderRhythmChips() {
  const grid = document.getElementById("rhythmChips");
  const picker = document.getElementById("rhythmGroup");
  const groups = [];
  if (!dpPadModeActive) {
    groups.push(...rhythmGroups);
    const other = Object.keys(patterns).filter(name => rhythmGroupFor(name) === "other");
    if (other.length) groups.push({key:"other", label:"otherGroup", names:other});
    groups.push({key:"custom", label:"custom", names:Object.keys(customPatterns)});
  }
  const savedPads = Object.keys(dpRhythms);
  if (dpPadModeActive || savedPads.length) groups.push({key:"pads", label:"padMode", names:savedPads});
  picker.closest(".rhythm-header").hidden = !!dpPadModeActive;
  document.getElementById("dpLibrary").hidden = !dpPadModeActive;
  document.getElementById("dpEmptyLibrary").hidden = savedPads.length > 0;
  grid.hidden = !!dpPadModeActive && !savedPads.length;
  picker.groups = groups;
  document.getElementById("rhythmNew").onclick = () => grid.querySelector(".chip-add")?.click();
  picker.onclick = e => {
    e.stopPropagation();
    openChoiceMorph(picker, groups, grid.dataset.group, key => showRhythmGroup(key));
  };
  grid.innerHTML = "";
  for (const group of groups) {
    for (const name of group.names) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.dataset.group = group.key;
      btn.dataset.rhythm = name;
      const pad = group.key === "pads";
      const custom = group.key === "custom";
      if (pad) {
        btn.dataset.dpRhythm = "1";
        btn.classList.add("dp-rhythm-chip");
      }
      if (custom) btn.classList.add("custom-rhythm-chip");
      btn.classList.toggle("active", pad ? !!dpPadModeActive && dpCurrentRhythm === name : !dpPadModeActive && currentRhythm === name);
      const title = document.createElement("span");
      title.className = "rhythm-name";
      title.textContent = name;
      btn.appendChild(title);
      btn.title = name;
      if (!custom && !pad) {
        const bars = arrangements[name]?.length || 1;
        const length = bars > 1 ? "A–" + bankName(bars - 1) : "A";
        const info = document.createElement("span");
        info.className = "rhythm-length";
        info.textContent = length + " · " + patternSettings[name].bpm + " BPM";
        btn.title += " · " + info.textContent;
        btn.appendChild(info);
      }
      grid.appendChild(btn);
    }
  }
  const add = document.createElement("button");
  add.type = "button";
  add.className = "chip chip-add";
  add.dataset.rhythm = CUSTOM_BLANK_NAME;
  add.dataset.group = "custom";
  add.dataset.i18n = "newRhythm";
  add.textContent = t("newRhythm");
  add.classList.toggle("active", currentRhythm === CUSTOM_BLANK_NAME);
  if (!dpPadModeActive) grid.prepend(add);
  showRhythmGroup(dpPadModeActive ? "pads" : rhythmGroupFor(currentRhythm));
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
  if (loadPromise) {
    if (audioCtx?.state === "suspended" || audioCtx?.state === "interrupted") await audioCtx.resume();
    return loadPromise;
  }
  setAudioLoading(true);
  const pending = loadPromise = (async () => {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      audioCtx.onstatechange = () => {
        if (!isPlaying) return;
        if (schedulerTimer) clearTimeout(schedulerTimer);
        if (drawRaf) cancelAnimationFrame(drawRaf);
        // AudioContext.currentTime and its queued nodes pause together. Keep the
        // queue and playhead, including an overdub or a pending bank change.
        if (audioCtx.state === "running") {
          scheduler();
          drawLoop();
        }
      };
    }
    if (!masterOut) {
      masterOut = audioCtx.createGain();
      masterOut.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended" || audioCtx.state === "interrupted") {
      await audioCtx.resume();
    }
    // Unlock Web Audio during the user gesture, before waiting for IndexedDB.
    if (userSamplesReadyPromise) await userSamplesReadyPromise;
    return loadSamples();
  })();
  try {
    const complete = await pending;
    // A partial kit stays playable. Retry missing layers at the next request.
    if (loadPromise === pending && !complete) loadPromise = null;
  } catch (error) {
    if (loadPromise === pending) loadPromise = null;
    throw error;
  } finally {
    if (loadPromise === pending || !loadPromise) setAudioLoading(false);
  }
}

// 鼓机动画。固定 56 像素高的画面，按实际屏宽扩展风景。
// 事件采用 Web Audio 的时钟，避免把提前调度的鼓声提前画出来。
function createScenes(canvas) {
  const ctx = canvas.getContext("2d", { alpha: false });
  const pending = [];
  const hits = new Float32Array(8);
  let width = 448, travel = 0, lastTime = null, nextPaint = 0, frame = 0;
  const ink = "#101322", iron = "#31354a", steel = "#82879a", rim = "#d6d2bf";
  const gold = "#ffc465", pearl = "#fff1b6", red = "#db5940";
  function box(x,y,w,h,color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  }
  function disc(x,y,r,color) {
    for (let j=-r; j<=r; j++) {
      const dx = Math.round(Math.sqrt(r*r-j*j));
      box(x-dx,y+j,2*dx+1,1,color);
    }
  }
  function noise(i) {
    let a = Math.imul(i ^ 7391, 0x45d9f3b);
    a = Math.imul(a ^ (a >>> 16), 0x45d9f3b);
    return (a ^ (a >>> 16)) >>> 0;
  }
  const sky = document.createElement("canvas");
  function makeSky() {
    sky.width = width;
    sky.height = 56;
    const bg = sky.getContext("2d");
    const gradient = bg.createLinearGradient(0,0,0,42);
    gradient.addColorStop(0,"#111325");
    gradient.addColorStop(.47,"#393454");
    gradient.addColorStop(.8,"#aa6262");
    gradient.addColorStop(1,"#ffa762");
    bg.fillStyle = gradient;
    bg.fillRect(0,0,width,56);
    for (let i=0; i<width/4; i++) {
      bg.fillStyle = ["#706680","#514969","#c3a598"][i%3];
      bg.fillRect(noise(i)%width,noise(i+714)%28,1,1);
    }
  }
  function hills(speed,y,color,seed) {
    const offset = Math.floor(travel*speed);
    let from = -offset%24;
    for (let i=Math.floor(offset/24); from<width; i++,from+=24) {
      const a = noise(i+seed)%12, b = noise(i+seed+1)%12;
      for (let k=0; k<24; k+=2) {
        const top = y-Math.round(a+(b-a)*k/24);
        box(from+k,top,2,48-top,color);
      }
    }
  }
  function wheel(x,y,r) {
    disc(x,y,r,ink);
    disc(x,y,r-1,steel);
    disc(x,y,r-2,iron);
    const angle = travel/5;
    box(x+Math.cos(angle)*(r-2),y+Math.sin(angle)*(r-2),1,1,pearl);
    box(x,y,1,1,rim);
  }
  function carriage(x,y,i) {
    box(x-4,40,6,2,steel);
    box(x,y,34,14,ink);
    box(x-1,y,36,2,steel);
    box(x+1,y-1,32,1,rim);
    box(x+1,y+2,32,9,"#385057");
    box(x+1,y+10,32,1,gold);
    box(x+1,y+11,32,2,"#85362e");
    for(let j=0;j<6;j++){
      const light = hits[(i*6+j)%8];
      box(x+2+j*5,y+4,4,5,light>.3?pearl:(j+i)%3?gold:"#d88647");
      box(x+2+j*5,y+4,4,1,light>.3?"#ffffff":"#ffdd89");
      if ((j+i)%2===0) box(x+3+j*5,y+8,2,1,iron);
    }
    wheel(x+6,44,3);
    wheel(x+27,44,3);
  }
  function train() {
    ctx.drawImage(sky,0,0);
    const moon = Math.floor(width*.81);
    disc(moon,15,10,"#735365");
    disc(moon,15,9,"#ffb979");
    disc(moon,15,8,"#ffdfa0");
    box(moon-6,12,3,2,"#ffcd89");
    box(moon+2,18,4,1,"#ffcd89");
    for(let i=0;i<11;i++){
      const x = (noise(21+i)%width), y = 4+noise(i+99)%18;
      if(Math.abs(x-moon)<13) continue;
      const r = hits[(i+2)%8]>.35 ? 2 : i%4===0 ? 1 : 0;
      box(x-r,y,r*2+1,1,pearl);
      box(x,y-r,1,r*2+1,pearl);
    }
    for(let i=0;i<8;i++){
      const x = (noise(i+40)%width-Math.floor(travel*.08)%(width+45)+width+45)%(width+45)-40;
      const y=16+noise(i+23)%13;
      box(x,y,34,1,"#ac7077");
      box(x+8,y-1,18,1,"#996375");
    }
    hills(.17,36,"#51405a",15);
    hills(.35,43,"#302e46",89);
    const offset=Math.floor(travel*.57);
    for(let i=Math.floor(offset/9),x=-offset%9;x<width;i++,x+=9){
      const h=4+noise(i+32)%9;
      box(x,47-h,8,h,ink);
      if(i%3===0) box(x+2,44-h,1,4,ink);
      for(let k=0;k<3;k++) box(x+1+k*2,49-h+(noise(i+k)%2)*2,1,1,k===0?gold:"#b87456");
    }
    box(0,46,width,10,ink);
    box(0,47,width,1,steel);
    box(0,48,width,1,iron);
    for(let x=-Math.floor(travel)%8;x<width;x+=8) box(x,49,5,2,"#514152");
    for(let x=-Math.floor(travel)%48;x<width;x+=48){
      box(x,52,40,1,iron);
      box(x+3,53,34,1,iron);
      box(x+5,54,30,2,"#212237");
    }
    const engine = Math.round(width*.59);
    const rise = Math.round(hits[7]*2);
    for(let i=0;i<4;i++) carriage(engine-38*(4-i),29-Math.round(hits[4+i]*2),i);
    // 蒸汽从烟囱漂向车尾，军鼓加大新冒出的烟团。
    for(let i=11;i>=0;i--){
      const u=((travel*.62+i*10)%120)/120;
      const x=engine+39-112*u;
      const y=22-14*Math.sqrt(u)+2*Math.sin(16*u+travel*.04);
      const r=Math.round(2+u*3+hits[6]*3*(1-u));
      disc(x,y,r,u>.74?"#514964":u>.46?"#83748a":"#c2b4b2");
      disc(x+1,y-1,Math.max(1,r-2),u>.74?"#665977":u>.46?"#a7949e":"#f2ded0");
    }
    const y=24-rise;
    box(engine,y,17,17,red);
    box(engine-2,y-2,21,2,ink);
    box(engine,y-3,17,1,rim);
    box(engine+3,y+2,11,9,ink);
    // 司机的耳朵和眼睛
    const cat=y+5-Math.round(hits[6]*3);
    box(engine+5,cat,7,6,pearl);
    box(engine+5,cat-2,2,2,pearl);
    box(engine+10,cat-2,2,2,pearl);
    box(engine+7,cat+2,1,2,ink);
    box(engine+10,cat+2,1,2,ink);
    box(engine+17,y+5,29,12,iron);
    box(engine+18,y+6,27,2,steel);
    box(engine+21,y+2,6,3,gold);
    box(engine+36,y-2,6,8,ink);
    box(engine+34,y-4,10,3,red);
    box(engine+34,y-4,10,1,gold);
    for(let x=19;x<=45;x+=12) box(engine+x,y+5,2,11,rim);
    box(engine+46,y+8,4,5,gold);
    box(engine+47,y+9,3,3,pearl);
    for(let i=0;i<4;i++) box(engine+51+i*3,y+10,2,1,hits[3]>.25?pearl:"#b78464");
    box(engine-2,y+15,52,3,red);
    box(engine-2,y+15,52,1,gold);
    for(let i=0;i<3;i++) wheel(engine+6+i*13,42,5);
    wheel(engine+44,44,3);
    box(engine+6+2*Math.cos(travel/5),42+2*Math.sin(travel/5),27,1,rim);
    for(let i=0;i<5;i++) box(engine+48+i,42+i,4,1,red);
    // 前景轨旁的信号灯。
    for(let x=36-Math.floor(travel)%222;x<width;x+=222){
      box(x,25,2,28,ink);
      box(x-2,21,6,10,ink);
      box(x-1,22,4,3,hits[7]>.25?pearl:red);
      box(x-1,27,4,2,hits[7]>.25?red:"#5a3542");
      box(x-2,50,6,3,iron);
    }
  }
  // 场景只负责绘制。共用音频时钟、击打包络和唯一的帧循环。
  const fishRows = [7,6,3,4,5,0];
  function pond(){
    box(0,0,width,56,"#103339");
    const t=travel*.035;
    for(let i=0;i<110;i++){
      const x=noise(i)%width+Math.sin(t+i)*3, y=noise(i+247)%56;
      box(x,y,2+noise(i+86)%13,1,i%4?"#164249":"#22565a");
    }
    for(let i=0;i<12;i++){
      const x=(i+.25)*width/12+Math.sin(t+i)*2;
      const y=i%2?54-noise(i)%8:noise(i)%9;
      const r=6+noise(i+13)%6;
      disc(x,y+2,r,"#0a262b");
      disc(x,y,r,i%3?"#32715a":"#489469");
      box(x-r+2,y-3,r-2,1,"#6aaa72");
      for(let j=0;j<r;j++)box(x+j,y-Math.floor(j/3),1,1+Math.floor(j/3),"#103339");
      if(i%3===1){
        const open=Math.round(hits[i%8]*2);
        disc(x-3-open,y,3,"#e9818e");
        disc(x+3+open,y,3,"#e9818e");
        disc(x,y-2-open,3,"#ffe0cf");
        disc(x,y+1,2,"#ffbc58");
      }
    }
    // 每条鱼沿自己的曲线游动，尾鳍的摆幅随敲击增强。
    for(let i=0;i<6;i++){
      const dir=i%2?-1:1, beat=hits[fishRows[i]];
      const x=((width+86)*(.15+i*.166)+travel*.54*dir)%(width+86);
      const head=(x+width+86)%(width+86)-43;
      const y=27+Math.sin(i*3.7+t*.68)*10;
      const white=i%3===1?"#ffc65b":"#ffe4bd", orange=i%3===1?"#f58c3c":"#f35936";
      for(let j=30;j>=0;j--){
        const a=head-j*dir;
        const b=y+Math.sin(j*.245-t*3+i)*(1+beat+j*j*.005);
        const r=j<22?Math.round(5*Math.sin(Math.PI*(j+3)/26)**.8):1;
        if(j>23){
          const k=Math.round((j-23)*.65);
          box(a,b-k,1,2,white);box(a,b+k,1,2,white);
        }else{
          if(j>=8&&j<14)box(a,b-r-3,1,2*r+7,"#d0b78d");
          box(a,b-r,1,2*r+1,white);
          if(j<5||(j>=9&&j<14)||j===18)box(a,b-r,1,r+2,orange);
          if(j===3){box(a,b-3,1,1,ink);box(a,b+3,1,1,ink)}
        }
      }
    }
    for(let i=0;i<8;i++){
      if(hits[i]<.04)continue;
      const r=3+Math.round((1-Math.min(1,hits[i]))*16);
      for(let j=0;j<56;j++){
        const angle=j*Math.PI/28;
        box((i+.5)*width/8+r*Math.cos(angle),26+10*Math.sin(i*4)+r*.54*Math.sin(angle),1,1,hits[i]>.25?"#94d4bd":"#488785");
      }
    }
  }

  function highway(){
    const mid=width/2, bend=Math.sin(travel*.012)*width*.06;
    const horizon=mid+bend;
    box(0,0,width,56,"#25183c");
    for(let j=0;j<6;j++) box(0,8+j*3,width,3,["#3c2152","#622659","#902e61","#be3e58","#db5b50","#fa8646"][j]);
    for(let i=0;i<45;i++)box(noise(i)%width,noise(i+100)%13,1,1,i%3?"#ae629c":"#ffdfcb");
    disc(horizon,17,13+Math.round(hits[7]*2),"#ffcd68");
    for(let i=0;i<5;i++)box(horizon-15,14+i*3,31,i<3?1:2,"#e85652");
    for(let i=-1;i<width/7+2;i++){
      const x=i*7+Math.round(bend*.18);
      if(Math.abs(x-horizon)<20)continue;
      const h=3+noise(i+23)%16;
      box(x,27-h,8,h,"#291b42");
      box(x,27-h,1,h,"#673265");
      for(let j=0;j<3;j++)box(x+2+j*2,28-h+noise(i+j)%4,1,2,i%4?"#935089":"#5bd5de");
    }
    box(0,26,width,30,"#1a142f");
    for(let y=0;y<30;y++){
      const q=y/30, c=horizon-bend*q*q, r=8+q*width*.33;
      const stripe=(Math.floor(124/(y+6)+travel*.09)%2)===0;
      box(c-r,26+y,Math.ceil(r*2),1,"#35304c");
      for(const side of [-1,1]){
        box(c+side*r-3,26+y,7+Math.floor(4*q),1,stripe?"#ff4276":"#ffa089");
        if(stripe)box(c+side*r*.51-1,26+y,3+Math.floor(3*q),1,"#f8ce9c");
      }
    }
    for(let i=0;i<6;i++){
      const q=((travel*.004+i/6)%1)**2;
      for(const side of [-1,1]){
        const x=horizon+side*(22+width*.51*q)-q*bend;
        const y=25+26*q, h=4+Math.round(29*q);
        box(x,y-h,1+Math.floor(q*2),h,"#110f27");
        box(x-(side>0?8:0),y-h,9,1,"#51dce3");
        box(x-(side>0?7:0),y-h+1,7,1,hits[3]>.2?pearl:"#597fbe");
      }
    }
    const x=mid+Math.sin(travel*.027)*10,y=40-Math.round(hits[7]*2);
    box(x-24,50,48,2,"#1b112b");
    box(x-18,45,7,5,ink);box(x+11,45,7,5,ink);
    box(x-11,y-6,22,2,"#ff8877");
    for(let i=0;i<5;i++)box(x-11-i,y-5+i,22+i*2,1,"#161630");
    box(x-8,y-4,13,1,"#576091");
    box(x-19,y,38,8,"#ae2152");box(x-18,y,36,2,"#ff5369");
    box(x-19,y+2,38,4,ink);box(x-17,y+7,34,1,"#ff936d");
    box(x-4,y+4,8,2,pearl);
    for(const d of [-1,1]) {
      for(let i=0;i<3;i++)box(x+d*(9+i*3)-1,y+3,2,2,hits[6]>.2?"#fffdeb":"#ff484d");
      box(x+10*d-2,y+8,4,1+Math.round(hits[6]*5),"#55dcf8");
    }
  }

  const paints=["#f47b62","#e9b944","#ace99a","#6cd6ca","#75aefa","#ae93e6","#f992bf","#ffc979"];
  function band(){
    box(0,0,width,56,"#171820");
    const step=width/8;
    for(let i=0;i<8;i++){
      const x=Math.round((i+.5)*step), c=paints[i], v=hits[i];
      const phase=travel*.16+i*1.4, sway=Math.round(Math.sin(phase)*2);
      const y=20+Math.round(Math.cos(phase)*2-v*8);
      box(x-17,49,35,1,"#494553");
      for(let k=0;k<3;k++)box(x-13+k*10,51,7,1,v>.2?c:"#33313d");
      box(x-10,45,21,2,"#0c0c17");
      for(const d of [-1,1]){
        const leg=x+d*5;
        box(leg-1,y+16,3,10,"#838091");
        box(leg-3,y+24,7,3,c);
        const arm=y+12-Math.round(v*8)+d*sway;
        box(x+9*d-3,y+11,7,2,"#838091");
        box(x+12*d-1,Math.min(arm,y+12),2,Math.abs(y+12-arm)+2,"#838091");
        box(x+12*d-2,arm-2,5,5,c);
      }
      box(x-7,y+9,15,11,c);
      box(x-5,y+12,11,5,ink);
      for(let k=0;k<4;k++)box(x-4+3*k,y+13,2,3,v*5>k?pearl:"#615462");
      const head=x+sway;
      box(head-9,y-4,19,13,c);
      box(head-7,y-5,15,1,pearl);
      box(head-7,y-2,15,8,ink);
      for(const d of [-1,1]){
        box(head+d*9-1,y,3,5,c);
        box(head+d*4-1,y+1,3,v>.24?1:3,v>.24?pearl:c);
        if(v>.24)box(head+d*4,y,1,1,pearl);
      }
      if(i%3===0){
        box(head,y-9,1,5,steel);disc(head,y-10,1,c);
      }else if(i%3===1){
        for(const d of [-1,1])box(head+d*6-1,y-8,3,4,c);
      }else box(head-4,y-7,9,2,c);
      if(v>.2)for(const d of [-1,1]){
        box(x+16*d,y-3,1,5,pearl);box(x+16*d-2,y-1,5,1,pearl);
      }
    }
  }

  function visitors(){
    box(0,0,width,56,"#131632");
    const t=travel*.036;
    for(let i=0;i<100;i++){
      const x=noise(i)%width,y=noise(i+36)%34;
      box(x,y,1,1,i%5?"#596698":"#f3d9bf");
      if(hits[i%8]>.35&&i%5===0){box(x-1,y,3,1,pearl);box(x,y-1,1,3,pearl)}
    }
    disc(width*.19,15,9,"#db746e");
    box(width*.19-8,12,15,2,"#ffab77");
    for(let i=-19;i<=19;i++)box(width*.19+i,16-i*.24,1,2,"#ffc480");
    hills(.13,44,"#484578",43);hills(.3,50,"#2d3055",31);
    box(0,44,width,12,"#1d203b");
    for(let i=0;i<50;i++)box(noise(i)%width,45+noise(i+9)%10,3+i%7,1,"#35395a");
    for(let i=0;i<7;i++){
      const x=(i+.4)*width/7;
      if(Math.abs(x-width*.52)<65)continue;
      const y=33+noise(i)%9;
      box(x,y,3,49-y,"#548b87");
      box(x-4,y+7,11,3,"#548b87");box(x-4,y+3,2,6,"#548b87");box(x+5,y+4,2,5,"#548b87");
    }
    const x=width*.52+Math.sin(t*.5)*25,y=12+Math.round(Math.sin(t)*2);
    const beam=hits[7]>.22;
    for(let j=y+6;j<48;j++){
      const r=7+Math.floor((j-y)*.55);
      box(x-r,j,2*r,1,beam?(j%3?"#54ac9d":"#77c6a6"):(j%3?"#306772":"#397b7c"));
    }
    disc(x,y,10,"#7ee5cc");disc(x,y,8,"#305169");
    box(x-4,y-5,9,7,"#c4f678");box(x-3,y-3,2,2,ink);box(x+2,y-3,2,2,ink);
    box(x-19,y,39,6,"#737aa8");box(x-23,y+2,47,2,"#c7d2da");
    box(x-14,y+6,29,2,"#444976");
    for(let i=0;i<8;i++)box(x-18+i*5,y+3,3,2,hits[i]>.14?pearl:"#67eff2");
    const cow=34+Math.round(Math.sin(t*1.2)*3-Math.min(1,hits[7])*6);
    box(x-9,cow,15,8,"#fff0ce");
    box(x-7,cow,5,4,ink);box(x+1,cow+4,4,4,ink);
    box(x-11,cow-2,2,5,ink);
    for(const d of [-1,1]){
      box(x+d*5-1,cow+8,2,3,pearl);box(x+d*5-1,cow+11,2,1,ink);
    }
    box(x+4,cow-3,9,8,"#fff0ce");box(x+3,cow-4,2,3,gold);box(x+12,cow-4,2,3,gold);
    box(x+5,cow,2,1,ink);box(x+10,cow,2,1,ink);
    box(x+5,cow+2,7,3,"#ef9d91");
    if(hits[6]>.15){
      box(x+18,cow-6,1,6,pearl);box(x+18,cow+1,1,1,pearl);
    }
  }


  // Vector instruments use the same 56-unit coordinate system as the pixel scenes.
  // One attack/decay curve per voice. Hits drive brightness and height.
  function hardwareScope() {
    const c = ctx;
    c.save();
    c.scale(canvas.width / width, canvas.height / 56);
    c.fillStyle = "#111315";
    c.fillRect(0,0,width,56);
    const span = width - 32, pitch = span / 8;
    const base = 35;
    c.lineWidth = .5;
    c.strokeStyle = "#767c824a";
    c.setLineDash([1,2]);
    c.beginPath();
    c.moveTo(16,base);
    c.lineTo(width-16,base);
    c.stroke();
    c.setLineDash([]);
    for (let i=0; i<8; i++) {
      const x = 16 + i*pitch;
      const strength = Math.min(1,hits[i]);
      const h = 4 + (i*7%11) + strength * 9;
      const color = ["#8fb7e0","#d4a06b","#bdc3c9","#ff7042"][i%4];
      c.strokeStyle = c.fillStyle = color;
      c.globalAlpha = .72 + strength*.28;
      c.beginPath();
      c.moveTo(x,base);
      c.bezierCurveTo(x+pitch*.22,base,x+pitch*.27,base-h*.72,x+pitch*.31,base-h);
      c.bezierCurveTo(x+pitch*.36,base-h*.3,x+pitch*.57,base,x+pitch,base);
      c.lineWidth = .85;
      c.stroke();
      c.beginPath();
      c.arc(x+pitch*.31,base-h,1.05+strength*.65,0,Math.PI*2);
      c.fill();
      c.globalAlpha = .45;
      c.fillRect(x+pitch*.31,base-h,.36,h);
      c.fillRect(x,base+4,.6,1.5);
    }
    if (isPlaying && !reducedMotion && lastDrawnStep >= 0) {
      const x = 16 + span * ((Math.max(0,lastDrawnStep) % STEPS + .5) / STEPS);
      c.fillStyle = "#ecedea";
      c.fillRect(x,9,.6,33);
    }
    c.restore();
  }

  // The glass, graticule and scale only change with the instrument and pixel size.
  const panel = document.createElement("canvas");
  let panelMode = null;
  const wave = [];
  function drawInstrumentPanel(scope) {
    if (panelMode !== scope || panel.width !== canvas.width || panel.height !== canvas.height) {
      panelMode = scope;
      panel.width = canvas.width;
      panel.height = canvas.height;
      const p = panel.getContext("2d", {alpha:false});
      p.scale(panel.width / width, panel.height / 56);
      const wash = p.createLinearGradient(0,0,0,56);
      wash.addColorStop(0,"#090909"); wash.addColorStop(.5,"#191919"); wash.addColorStop(1,"#070707");
      p.fillStyle = wash;
      p.fillRect(0,0,width,56);
      p.lineWidth = .45;
      p.lineCap = "round";
      for (let x=width/2%5; x<width; x+=5) {
        const major = Math.round((x-width/2)/5)%4===0;
        p.beginPath();
        p.moveTo(x,2); p.lineTo(x,major?5:3.3);
        p.moveTo(x,54); p.lineTo(x,major?51:52.7);
        p.strokeStyle = major ? "#aaa" : "#505050";
        p.stroke();
      }
      wave.length = 0;
      if (scope) {
        p.fillStyle = "#494949";
        for (let y=8;y<=48;y+=5) for (let x=8;x<width-6;x+=5) p.fillRect(x,y,1,.5);
        // Cache the spatial components. Only the three phase offsets change per trace.
        const count = Math.max(320, Math.ceil((width-12)/(pointerCoarse ? 1.3 : .8)));
        for (let k=0;k<=count;k++) {
          const u = 8*k/count, a = 2*Math.PI*u;
          wave.push({
            x:6+(width-12)*k/count, voice:Math.min(7,Math.floor(u)), mix:Math.sin(a/2)**2,
            s1:Math.sin(a/2), c1:Math.cos(a/2), s2:Math.sin(2*a), c2:Math.cos(2*a),
            s5:Math.sin(5*a), c5:Math.cos(5*a)
          });
        }
      }
    }
    ctx.drawImage(panel,0,0,width,56);
  }

  function instrument(mode) {
    if (mode === "scope" && theme === "real") return hardwareScope();
    const c=ctx, tau=2*Math.PI, phase=travel/20, mid=width/2;
    const white="#f6f6f6", silver="#aaa", dim="#505050", black="#090909";
    const peak=Math.min(1,Math.max(...hits));
    c.save();
    c.scale(canvas.width/width,canvas.height/56);
    c.lineCap="round";
    function path(points,color=white,weight=.6) {
      c.beginPath();
      for(let j=0;j<points.length;j+=2)c.lineTo(points[j],points[j+1]);
      c.strokeStyle=color;c.lineWidth=weight;c.stroke();
    }
    function ring(x,y,r,color=white,fill=null,weight=.6){
      c.beginPath();c.arc(x,y,r,0,tau);
      if(fill){c.fillStyle=fill;c.fill()}
      c.lineWidth=weight;c.strokeStyle=color;c.stroke();
    }
    function lamp(x,y,r,power){
      c.save();
      c.shadowColor=white;c.shadowBlur=(2+power*4)*canvas.height/56;
      ring(x,y,r,white,white);
      c.restore();
    }
    drawInstrumentPanel(mode==="scope");
    if(mode==="tape"){
      const span=width*.21;
      // Dual capstans, tension arms and moving oxide marks.
      for(const side of [-1,1]){
        const x=mid+side*span, y=26, angle=phase*1.58+side*.45;
        const r=15+side*2*Math.sin(phase*.16);
        const arm=mid+side*span*.52, lift=41-4*hits[side<0?0:1];
        path([x+side*r,y, x+side*18,43, arm,lift,mid+side*16,46,mid,46],white,.8);
        path([arm+side*6,31,arm,lift],silver,2);
        ring(arm+side*6,31,1.5,silver,black);
        ring(arm,lift,3,white,black);ring(arm,lift,1,silver,silver);
        ring(x,y,20,white,"#161616",.85);
        for(let j=0;j<48;j++){
          const a=angle+j*tau/48, u=Math.cos(a),v=Math.sin(a);
          path([x+18.5*u,y+18.5*v,x+19.4*u,y+19.4*v],j%4?dim:white,.55);
        }
        for(let k=0;k<4;k++)ring(x,y,r-k*1.1,k?dim:silver);
        for(let j=0;j<3;j++){
          const a=angle+j*tau/3;
          c.save();c.translate(x,y);c.rotate(a);
          path([4,0,14,0],silver,4.5);path([5,-1.9,13,-1.9],white);
          ring(12,0,1.25,black,black);c.restore();
        }
        ring(x,y,5,white,black);ring(x,y,2,silver,silver);
        lamp(x+18*Math.cos(angle),y+18*Math.sin(angle),.8,peak);
        for(let k=0;k<4;k++){
          const i=k+(side>0?4:0), h=hits[i], yy=16+k*8;
          const n=Math.floor((mid-span-34)/3);
          for(let j=0;j<n;j++){
            const xx=mid+side*(span+28+j*3);
            path([xx,yy-2,xx,yy+2],j<n*(.08+.68*h)?white:dim,1.25);
          }
          if(h>.1)lamp(mid+side*(span+24),yy,.65,h);
        }
      }
      c.font="bold 8px monospace";c.textAlign="center";c.fillStyle=white;
      c.fillText(String(Math.floor(phase/4)%1000).padStart(3,"0")+"."+String(Math.floor(phase%4)+1),mid,23);
      for(let j=-4;j<=4;j++)path([mid+j*3,30,mid+j*3,40],j%2?dim:silver,1.4);
      path([mid-13,43,mid+13,43],white,2);
      lamp(mid-12+24*(phase%1),46,.7,peak);
    }else if(mode==="press"){
      const pitch=(width-12)/8;
      path([6,39,width-6,39],dim,2);
      hits.forEach((h,i)=>{
        const x=6+(i+.5)*pitch, a=phase*Math.PI+i*Math.PI/4;
        const dx=Math.sin(a)*6,dy=Math.cos(a)*6;
        const y=39+dy-Math.sqrt(19*19-dx*dx)-5*h;
        for(const d of [-1,1]){
          const rail=x+d*pitch*.28;
          path([rail,9,rail,29],dim);
          for(let j=0;j<5;j++)path([rail,10+j*4,rail+d*(j%2?1:2),10+j*4],silver,.45);
        }
        ring(x,39,9,silver,black);ring(x,39,7,dim);
        path([x-dx,39-dy,x+dx,39+dy],dim,3);
        path([x,y,x+dx,39+dy],silver,2.5);
        path([x,y,x+dx,39+dy],black,.65);
        ring(x+dx,39+dy,1.6,white,black);
        const w=pitch*.19;
        path([x-w,y,x+w,y],black,6);
        for(const o of [-3,0,3])path([x-w,y+o,x+w,y+o],o?white:dim,o ? .7 : 1.6);
        lamp(x,y,1+h,h);
        if(h>.07)for(let k=-2;k<=2;k++)path([x+k*2,y-5,x+k*3,y-5-h*(5-Math.abs(k))],white);
      });
    }else{
      const trails = lightingTier==="minimal" ? 1 : pointerCoarse ? 3 : 5;
      for(let j=trails;j>=0;j--){
        const a = j*.23-phase*3;
        const s1=Math.sin(a/2), c1=Math.cos(a/2), s2=Math.sin(a*2), c2=Math.cos(a*2);
        const s5=Math.sin(a*5), c5=Math.cos(a*5);
        c.beginPath();
        for (const p of wave) {
          const ripple = p.s2*c2 + p.c2*s2 + .25*(p.c5*c5 - p.s5*s5);
          const v = (p.s1*c1 + p.c1*s1)*4 + p.mix*(6+hits[p.voice]*8)*ripple;
          c.lineTo(p.x,28+v*(1-j*.09)+j*.8);
        }
        if (!j && pointerCoarse) {
          // Soft edge without a full-width blur pass on high-DPI touch screens.
          c.strokeStyle="#ffffff30"; c.lineWidth=2; c.stroke();
        }
        c.shadowColor=white;c.shadowBlur=j || pointerCoarse ? 0 : canvas.height*.045;
        c.strokeStyle=j?'rgba(255,255,255,'+(.36-j*.055)+')':white;
        c.lineWidth=j ? .45 : .85;
        c.stroke();
        c.shadowBlur=0;
      }
      const sweep=6+(width-12)*(phase%4)/4;
      path([sweep,6,sweep,50],silver,.45);lamp(sweep,28,1.2,peak);
    }
    c.restore();
  }

  // The metronome drives this display directly from its audio-clock cursor.
  let meter=null;
  function meterDisplay(bounce){
    const c=ctx, n=meter.levels.length, div=meter.division, count=n*div;
    const pitch=(width-16)/count, at=i=>8+(i+.5)*pitch;
    const event=meter.pulse, now=audioCtx?.currentTime || 0;
    const active=event ? event.beat*div+event.part : -1;
    const end=meter.queue[0]?.time ?? meter.next;
    const phase=event && !reducedMotion ? Math.max(0,Math.min(1,(now-event.time)/Math.max(.001,end-event.time))) : 0;
    const energy=reducedMotion ? 1 : Math.exp(-phase*5);
    const base=bounce?41:29, light=toy?"#ffdf86":"#fff", soft=toy?"#90e8ca":"#cecece";
    c.save();
    c.scale(canvas.width/width,canvas.height/56);
    const bg=c.createLinearGradient(0,0,0,56);
    bg.addColorStop(0,toy?"#22213c":"#080808");
    bg.addColorStop(.55,toy?"#393964":"#191919");
    bg.addColorStop(1,toy?"#252442":"#080808");
    c.fillStyle=bg;c.fillRect(0,0,width,56);
    c.lineCap="round";c.lineJoin="round";
    function stroke(color,weight){
      c.strokeStyle=color;c.lineWidth=weight;c.stroke();
    }
    function line(x,y,u,v,color,w=.55){
      c.beginPath();c.moveTo(x,y);c.lineTo(u,v);stroke(color,w);
    }
    function circle(x,y,r,color,fill){
      c.beginPath();c.arc(x,y,r,0,Math.PI*2);
      if(fill){c.fillStyle=color;c.fill()}else stroke(color,.75);
    }
    for(let beat=0;beat<n;beat++){
      const x=8+beat*pitch*div;
      line(x,6,x,50,"#ffffff15");
      const selected=event?.beat===beat;
      line(x+2,5,x+pitch*div-2,5,selected?light:"#ffffff36",selected?1.1:.6);
    }
    line(width-8,6,width-8,50,"#ffffff15");
    if(!bounce)line(8,base,width-8,base,"#ffffff40");
    for(let i=0;i<count;i++){
      const x=at(i), main=i%div===0, live=i===active;
      const level=live?event.level:meter.levels[Math.floor(i/div)];
      const strong=main && level===2;
      const h=strong?15:main?9:4;
      const color=strong?light:soft;
      c.save();
      c.globalAlpha=live?1:main ? .66 : .38;
      if(live && level){c.shadowColor=color;c.shadowBlur=energy*canvas.height*.09}
      if(!level){
        circle(x,base,Math.min(pitch*.25,main?2.4:1.2),live?light:soft,false);
      }else if(bounce){
        const w=Math.min(pitch*.34,main?13:5);
        const y=base+(live?energy*2:0);
        line(x-w,y,x+w,y,color,strong?2.3:main?1.5:.85);
        line(x-w*.7,y+3,x+w*.7,y+3,"#ffffff40");
        if(live && !reducedMotion){
          c.globalAlpha=energy;
          for(const d of [-1,1])line(x+d*w,y-2,x+d*(w+phase*9),y-2-phase*h,color,.8);
        }
      }else{
        const a=h*(live?1+energy*.32:.78), w=Math.min(pitch*.42,h*1.35);
        c.beginPath();c.moveTo(x-w,base);
        c.bezierCurveTo(x-w*.35,base,x-w*.45,base+a*.34,x-w*.2,base);
        c.lineTo(x,base-a);c.lineTo(x+w*.18,base+a*.63);
        c.bezierCurveTo(x+w*.45,base-a*.24,x+w*.57,base,x+w,base);
        stroke(color,live?1.2:.75);
        if(live)circle(x,base-a,1.5,color,true);
      }
      c.restore();
    }
    if(bounce){
      const i=Math.max(0,active);
      // On the last hop, wrap at the actual screen edge, even in 2/4.
      const x=at(i)+(i===count-1 ? pitch+16 : pitch)*phase;
      const height=!event?12:!event.level?0:event.part?10:event.level===2?28:19;
      const y=base-5-4*height*phase*(1-phase);
      for(const pos of [x,x-width]){
        if(pos < -5 || pos > width+5)continue;
        c.save();
        c.shadowBlur=canvas.height*.06;c.shadowColor=light;
        circle(pos,y,3.3,light,event?.level!==0);
        c.restore();
      }
    }else if(event){
      const x=8+pitch*(active+phase);
      line(8,50,Math.min(width-8,x),50,soft,.7);
      circle(Math.min(width-8,x),50,1.4,light,true);
    }
    c.restore();
  }
  const meterScenes={pulse:()=>meterDisplay(false),bounce:()=>meterDisplay(true)};
  function storageKey(){return meter?"fourfour_meter_scene":toy?"fourfour_scene":theme==="real"?"fourfour_real_scene":"fourfour_studio_scene"}
  function setMeter(value){
    resetSceneClock();
    meter=value;
    setTheme();
  }
  function refreshMeter(continuous=false){
    if(!meter || document.hidden) return;
    if(continuous && (reducedMotion || !paintDue(performance.now()))) return;
    paint();
  }


  const toyScenes={train,pond,highway,band,visitors};
  const studioScenes={tape:()=>instrument("tape"),press:()=>instrument("press"),scope:()=>instrument("scope")};
  const picker=document.getElementById("scenePicker");
  const themeButton=document.getElementById("themeButton");
  function read(key){try{return localStorage.getItem(key)}catch{return null}}
  function save(key,value){try{localStorage.setItem(key,value)}catch{}}
  const themes = ["studio", "toy", "real"];
  const savedTheme = read("fourfour_theme");
  let theme = themes.includes(savedTheme) ? savedTheme : "studio";
  let toy = theme === "toy", scene;
  function choices(){return meter?meterScenes:toy?toyScenes:studioScenes}
  function paint(){choices()[scene]()}
  function changeScene(key){
    scene=key;
    picker.dataset.i18n="scene_"+key;
    picker.textContent=t(picker.dataset.i18n);
    canvas.dataset.i18nAttr="aria-label:scene_"+key;
    canvas.setAttribute("aria-label",picker.textContent);
    save(storageKey(),key);
    paint();
  }
  // Keep the settings drawer position separate from Studio and Toy.
  let regularClosed = appEl.classList.contains("collapsed"), hardwareClosed = true;
  function setTheme(){
    const wasReal = document.documentElement.dataset.theme === "real";
    const real = theme === "real";
    document.documentElement.dataset.theme = theme;
    if (real !== wasReal) {
      if (wasReal) hardwareClosed = appEl.classList.contains("collapsed");
      else regularClosed = appEl.classList.contains("collapsed");
      appEl.classList.toggle("collapsed", real ? hardwareClosed : regularClosed);
      appEl.classList.toggle("animate-settings", !real && regularClosed);
      updatePanelToggleAria();
      updateAppScale();
      requestAnimationFrame(refreshRevealEls);
    }
    document.querySelectorAll(".pad.current").forEach(pad => pad.classList.remove("current"));
    themeButton.dataset.i18n=toy?"themeToy":theme==="real"?"themeReal":"themeStudio";
    themeButton.textContent=t(themeButton.dataset.i18n);
    themeButton.setAttribute("aria-label", t("themeSwitch")+" · "+themeButton.textContent);
    const saved=read(storageKey());
    const firstScene = real && !meter ? "scope" : Object.keys(choices())[0];
    scene = Object.hasOwn(choices(),saved) ? saved : firstScene;
    resize();
    changeScene(scene);
  }
  themeButton.addEventListener("click",()=>{
    closeChannelMorph();
    theme = themes[(themes.indexOf(theme)+1)%themes.length];
    toy = theme === "toy";
    save("fourfour_theme",theme);
    setTheme();
  });
  picker.addEventListener("click",e=>{
    e.stopPropagation();
    const items=Object.keys(choices()).map(key=>({key,label:"scene_"+key}));
    openChoiceMorph(picker,items,scene,changeScene);
  });
  function resize(){
    const next=Math.max(160,Math.round(56*canvas.clientWidth/(canvas.clientHeight||110))||448);
    const scale=toy && !meter?1:Math.min(pointerCoarse?3:4,Math.max(2,Math.ceil((canvas.clientHeight||110)*devicePixelRatio/56)));
    if(canvas.width===next*scale && canvas.height===56*scale && (!toy || sky.width===next))return;
    width=next;
    canvas.width=width*scale;
    canvas.height=56*scale;
    if(toy)makeSky();
    paint();
  }
  // Carry fractional frame time forward, including on 90/100/144 Hz displays.
  function paintDue(now) {
    if (now + .5 < nextPaint) return false;
    const rate = lightingTier === "minimal" ? 20 : (pointerCoarse || (toy && !meter)) ? 30 : 60;
    const interval = 1000/rate;
    nextPaint = (nextPaint && now-nextPaint < interval ? nextPaint : now) + interval;
    return true;
  }
  function tick(now){
    frame=0;
    if(document.hidden || reducedMotion || meter) return;
    if(audioCtx?.state && audioCtx.state!=="running") return clear();
    if(paintDue(now)){
      const time=audioCtx?.currentTime || 0;
      if(lastTime!==null) travel+=Math.max(0, time-lastTime)*(bpm/60)*20;
      lastTime=time;
      // Evaluate the same fast attack and slow release at the audio clock, regardless
      // of frame skips. Simultaneous hits share an envelope without adding brightness.
      hits.fill(0);
      let kept=0;
      for(const hit of pending){
        const age=time-hit.time;
        if(age>=.7) continue;
        pending[kept++]=hit;
        if(age<0) continue;
        const envelope=1.46*(1-Math.exp(-age/.015))*Math.exp(-age/.125);
        hits[hit.row]=Math.max(hits[hit.row],hit.strength*envelope);
      }
      pending.length=kept;
      paint();
    }
    if(isPlaying || pending.length) wake();
    else {lastTime=null; nextPaint=0;}
  }
  function wake(){
    if(!meter && !document.hidden && !reducedMotion && !frame) frame=requestAnimationFrame(tick);
  }
  function resetSceneClock(){
    cancelAnimationFrame(frame);
    frame=nextPaint=0;
    lastTime=null;
    pending.length=0;
    hits.fill(0);
  }
  function clear(){
    resetSceneClock();
    if(!document.hidden) paint();
  }
  function note(row,time,strength){
    if(row<0 || row>=hits.length || document.hidden || reducedMotion || meter) return;
    pending.push({row,time,strength});
    wake();
  }
  function syncMotion(){
    clear();
    if (meter && reducedMotion) document.getElementById("metroArm")?.removeAttribute("transform");
    if(isPlaying) wake();
  }
  document.addEventListener("visibilitychange",syncMotion);
  motionPreference.addEventListener("change",syncMotion);
  setTheme();
  if(typeof ResizeObserver!=="undefined") new ResizeObserver(resize).observe(canvas);
  return {wake,clear,note,resize,setMeter,refreshMeter};
}
const visualizer = createScenes(sceneCanvas);

// Browsers block fetch(file:///.../*.wav). A local classic script can provide
// the exact WAV bytes. The standalone HTML already contains this same pack.
let audioPackPromise;
function loadLocalAudioPack() {
  if (!audioPackPromise) {
    audioPackPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "offline-samples.js";
      script.onload = () => window.FOURFOUR_AUDIO ? resolve() : reject(new Error("Invalid audio pack"));
      script.onerror = () => reject(new Error("Missing offline-samples.js"));
      document.head.append(script);
    }).catch(error => {
      audioPackPromise = null;
      openDialogModal({title:t("tip"), message:t("offlineAudioMissing"), type:"alert", confirmText:t("ok")});
      throw error;
    });
  }
  return audioPackPromise;
}

async function decodeSample(url) {
  if (typeof url === "string" && /^\/?samples\//.test(url)
      && (location.protocol === "file:" || window.FOURFOUR_AUDIO)) {
    if (!window.FOURFOUR_AUDIO) await loadLocalAudioPack();
    const key = decodeURIComponent(url.split("?")[0].replace(/^\//, ""));
    url = window.FOURFOUR_AUDIO[key];
    if (!url) throw new Error("Missing audio sample: " + key);
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return audioCtx.decodeAudioData(await res.arrayBuffer());
}

async function loadChannelBuffers(channel) {
  const key = channel.key;
  const urls = channel.samples;
  if (!urls || !urls.length) return true;
  const urlList = (Array.isArray(urls) ? urls : [urls]).map(resolveSampleRef);
  // Each kit switch or channel invalidation detaches the old array. Late reads
  // can only modify their original array, even if the key has since been reused.
  const cache = sampleBuffers;
  const buffers = cache[key] ??= new Array(urlList.length);
  if (pendingDecodes.has(buffers)) return pendingDecodes.get(buffers);
  if (urlList.every((_, i) => buffers[i])) return true;
  const pending = Promise.all(urlList.map(async (url, i) => {
    if (buffers[i]) return;
    try {
      buffers[i] = await decodeSample(url);
    } catch (err) {
      console.warn("加载采样失败:", key, url, err);
    }
  })).then(() => {
    pendingDecodes.delete(buffers);
    if (!buffers.some(Boolean) && cache[key] === buffers) delete cache[key];
    return urlList.every((_, i) => !!buffers[i]);
  });
  pendingDecodes.set(buffers, pending);
  return pending;
}

async function loadSamples() {
  const channels = instruments.map((_, row) => dpPadModeActive ? getActiveChannel(row) : getDefaultChannel(row));
  if (!dpPadModeActive) {
    // A different bank in the same song may use another voice on this row.
    const assigned = new Set(Object.values(kitChannelAssignments[currentKit] || {}).flatMap(Object.values));
    for (const ch of getAllChannelsForKit(kits[currentKit])) {
      if (assigned.has(ch.key)) channels.push(ch);
    }
  }
  const unique = new Map(channels.map(ch => [ch.key, ch]));
  return (await Promise.all(Array.from(unique.values(), loadChannelBuffers))).every(Boolean);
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

function getDefaultChannel(rowIdx) {
  const kit = kits[currentKit];
  const key = instruments[rowIdx];
  return {key, label:kit?.labels?.[rowIdx] ?? key,
    labelZh:kit?.labelsZh?.[rowIdx] || "", samples:kit?.samples?.[key]};
}

function getActiveChannel(rowIdx, bank = currentBank) {
  const assignedKey = dpPadModeActive
    ? dpChannelsByKit[currentKit]?.[rowIdx]
    : kitChannelAssignments[currentKit]?.[bank]?.[rowIdx];
  if (assignedKey && assignedKey !== instruments[rowIdx]) {
    const channel = getAllChannelsForKit(kits[currentKit]).find(ch => ch.key === assignedKey);
    if (channel) return channel;
  }
  return getDefaultChannel(rowIdx);
}

function getMaxLayer(rowIdx, bank = currentBank) {
  const channel = getActiveChannel(rowIdx, bank);
  const urls = channel?.samples;
  return Math.max(1, Array.isArray(urls) ? urls.length : 1);
}

function playInstrument(name, when, layer, channelKey, step, forceAccent) {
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
  const voice = dpPadModeActive ? channelKey ?? name : name;
  const sampleGain = (currentKit === "Acoustic" && voice === "Snare" && idx === 0) ? 0.7 : 1;
  const kit = kits[currentKit] ?? {};
  const kitMasterGain = kit.masterGain ?? 1;
  const kitChannelGain = kit.channelGains?.[voice] ?? 1;
  const isAccent = forceAccent === true || (!dpPadModeActive && accentSteps.includes(step));
  let finalGain = volume * (trackVolumes[instIdx] ?? 1) * kitMasterGain * kitChannelGain * sampleGain;
  // 重音=在普通增益基础上乘一个倍率（相对），而非绝对写死 1.0；
  // 否则当套件 channelGain>1（如响度均衡后的 Acoustic）时，普通命中会比重音还响，重音失效
  if (isAccent) finalGain *= 1.35;
  gain.gain.value = isAudible ? finalGain : 0;
  src.connect(gain);
  gain.connect(masterOut || audioCtx.destination);
  activeSources.add(src);
  src.onended = () => {
    activeSources.delete(src);
    try { src.disconnect(); } catch (e) {}
  };
  src.start(t);
  if (gain.gain.value > 0) visualizer.note(instIdx, t, isAccent ? 1.35 : 1);
  return src;
}

function playStep(step, time) {
  if (!audioCtx) return;
  const when = time ?? audioCtx.currentTime + 0.05;
  // 打击模式与音序完全隔离：不回放音序网格（仅下方 loop 层发声）
  if (!dpPadModeActive) {
    // Schedule against the transport cursor, not the visible/editable slot.
    const entry = seqPlayArrangement && !mergedTimeline ? playOrder[playSlotIdx] : null;
    const bank = mergedTimeline ? Math.floor(step / STEPS) : entry?.bank ?? currentBank;
    const col = mergedTimeline ? step % STEPS : step;
    const slot = entry ? sequence[entry.slotIdx] ?? null : editingSlot;
    bankStates[bank].forEach((row, rowIdx) => {
      const layer = layerAt(bank, rowIdx, col, slot);
      if (layer > 0) {
        const channel = getActiveChannel(rowIdx, bank);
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
        if (bk) return playLayersAt(bk.layers, dpArrSegStep, when);
      }
    } else {
      // locked 录第一遍整拍 click 带数拍
      if (dpLoopMode === "locked" && dpLoopRecording && dpLoopLayers.length === 0 && step % 4 === 0) {
        dpClick(when, step === 0);
      }
      return playLayersAt(dpLoopLayers, step, when, dpLoopRecording ? dpReRecordIdx : -1);
    }
  }
}

// 对给定层集在步位 s 发声（工作区与接龙共用）：短层按自身长度自然循环，offset 之前静音。
// 不传 step：重音(accentSteps)是音序概念，与打击无关；传入会造成各次打击音量不一致。
function playLayersAt(layers, s, when, skipIdx) {
  const hits = [];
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
        const key = dpNoteChannel(layer, r, pos);
        const source = playInstrument(instruments[r], when, v, key, undefined, acc === 1);
        if (source) hits.push({ layer, row: r, source });
      }
    }
  }
  return hits;
}

// 旧节奏没有逐音符通道。新节奏只有在换鼓组后找不到原通道时才回退到当前垫。
function dpNoteChannel(layer, row, pos) {
  const key = layer.channels?.[row]?.[pos];
  // 尚未解码或读取失败的音色保持静音，不能因此触发当前垫的另一个采样。
  if (key && (sampleBuffers[key] || getAllChannelsForKit(kits[currentKit]).some(ch => ch.key === key))) return key;
  return getActiveChannel(row).key;
}

// 打击垫可能已经改了通道；起播前把快照中仍在使用的音色也加载好。
async function dpLoadLoopChannels() {
  const keys = new Set(instruments.map((_, row) => getActiveChannel(row).key));
  const collect = layer => layer.channels?.forEach(row => {
    for (const key of Object.values(row)) keys.add(key);
  });
  dpLoopLayers.forEach(collect);
  dpBanks.forEach(bank => bank.layers.forEach(collect));
  const channels = getAllChannelsForKit(kits[currentKit]).filter(ch => keys.has(ch.key));
  await Promise.all(channels.map(ch => loadChannelBuffers(ch)));
}

function updatePadVisuals(pad, layer, maxLayer) {
  if (pad.renderedLayer === layer && pad.renderedMax === maxLayer) return;
  pad.renderedLayer = layer;
  pad.renderedMax = maxLayer;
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

}

// 批量合并 pad 点击后的刷新操作，避免快速连点时重复计算
let padRefreshRaf = null;
let pendingPadRefresh = false;
function schedulePadRefresh() {
  if (!revealEnabled() || revealLayoutRaf) return;
  pendingPadRefresh = true;
  if (padRefreshRaf) return;
  padRefreshRaf = requestAnimationFrame(() => {
    padRefreshRaf = null;
    if (!pendingPadRefresh) return;
    pendingPadRefresh = false;
    refreshSelectedCenters();
    scheduleRevealUpdate();
  });
}

// 光晕跟随鼓垫的本地边框。只对已有标记做透明度动画，避免缩放和滚动时重算坐标。
const accentAnimations = new Set();
function stopAccentGlow() {
  for (const effect of accentAnimations) effect.cancel();
  accentAnimations.clear();
}

function animateAccentGlow(duration) {
  if (document.documentElement.dataset.theme === "real") return;
  stopAccentGlow();
  const markers = sequencer.querySelectorAll(".pad.active .pad-layer-marker");
  for (const marker of markers) {
    if (!marker.animate) continue;
    const effect = marker.animate([{opacity:0},{opacity:1},{opacity:0}], {
      duration, easing:"ease-in-out"
    });
    accentAnimations.add(effect);
    effect.onfinish = () => accentAnimations.delete(effect);
  }
}

// 当前音序滚动容器（合并时间线横向滚动），重建网格时更新
let dpSeqScroll = null;

function buildSequencer(colCount = STEPS) {
  // 结构：固定通道名列 + 可滚动网格列（合并时间线下横向滚动时，
  // 通道名固定不动，pad 在通道名右侧立即被滚动区裁剪，不与通道名重叠）
  stopAccentGlow();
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
  sequencer.append(labelsEl, scrollEl);
  dpSeqScroll = scrollEl;
  // 合并时间线：seq-scroll 横向滚动时同步底部圆点行（scroll 事件不冒泡，须挂在真实滚动元素上）
  scrollEl.addEventListener("scroll", () => {
    if (mergedTimeline && dpDotsScroll) dpDotsScroll.scrollLeft = scrollEl.scrollLeft;
    scheduleRevealPositionRefresh();
  });

  instruments.forEach((name, rowIdx) => {
    const channel = getActiveChannel(rowIdx);
    const label = document.createElement("button");
    label.className = "track-label";
    label.type = "button";
    label.textContent = channelDisplayName(channel);
    label.dataset.row = rowIdx;
    label.dataset.number = String(rowIdx+1).padStart(2,"0");
    label.classList.toggle("dial-track", rowIdx === dialTrack);
    label.setAttribute("aria-haspopup", "listbox");
    label.setAttribute("aria-expanded", "false");
    label.addEventListener("click", (e) => {
      e.stopPropagation();
      if (document.documentElement.dataset.theme === "real") selectDialTrack(rowIdx);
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

      pad.addEventListener("click", () => {
        if (dpPadModeActive || metro.active) return;
        if (document.documentElement.dataset.theme === "real" && rowIdx !== dialTrack) selectDialTrack(rowIdx);
        const bank = mergedTimeline ? Math.floor(col / STEPS) : currentBank;
        const c = mergedTimeline ? col % STEPS : col;
        const max = getMaxLayer(rowIdx, bank);
        const previous = layerAt(bank, rowIdx, c);
        const layer = previous >= max ? 0 : previous + 1;
        editLayer(bank, rowIdx, c, layer);
        updatePadVisuals(pad, layer, max);
        schedulePadRefresh();
        autoSaveCustomRhythm();
        dpEnsureTimelineSize();
        if (!layer) return;
        const state = bankStates, slot = editingSlot, kit = currentKit, view = metro.viewVersion;
        const channel = getActiveChannel(rowIdx, bank);
        ensureAudio().then(() => {
          if (state !== bankStates || kit !== currentKit || view !== metro.viewVersion ||
              slot !== editingSlot || (!mergedTimeline && currentBank !== bank) ||
              getActiveChannel(rowIdx, bank).key !== channel.key || layerAt(bank, rowIdx, c) !== layer) return;
          playInstrument(instruments[rowIdx], null, layer, channel.key);
        }).catch(error => console.warn("Pad preview", error));
      });
      gridEl.appendChild(pad);
      rowPads.push(pad);
    }
    pads.push(rowPads);
  });
}

function updateTrackLabels() {
  document.querySelectorAll(".track-label[data-row]").forEach((el) => {
    const rowIdx = parseInt(el.dataset.row, 10);
    if (Number.isNaN(rowIdx)) return;
    const channel = getActiveChannel(rowIdx);
    el.textContent = channelDisplayName(channel);
  });
}

let activeChannelMorph = null;

function openChannelMorph(labelEl, rowIdx) {
  openChoiceMorph(labelEl, getAllChannelsForKit(kits[currentKit]),
    getActiveChannel(rowIdx).key, key => selectChannel(rowIdx, key));
}

function openChoiceMorph(labelEl, channels, currentKey, choose) {
  closeChannelMorph();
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
  morph.trigger = labelEl;
  morph.dataset.originWidth = `${rect.width}px`;
  morph.dataset.originHeight = `${rect.height}px`;
  morph.dataset.originTop = `${fixedTop}px`;
  morph.dataset.targetWidth = `${targetWidth}px`;
  morph.dataset.targetHeight = `${targetHeight}px`;
  morph.dataset.targetTop = `${targetTop}px`;
  morph.dataset.expandUpward = String(expandUpward);

  const labelClone = document.createElement("div");
  labelClone.className = "morph-label";
  labelClone.textContent = labelEl.textContent;
  morph.appendChild(labelClone);

  const menu = document.createElement("div");
  menu.className = "morph-menu";
  menu.setAttribute("role", "listbox");
  channels.forEach((channel) => {
    const option = document.createElement("div");
    option.className = "morph-option";
    option.tabIndex = -1;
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
      choose(channel.key);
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
      if (activeChannelMorph !== morph) return;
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
  const labelEl = morph.trigger;
  activeChannelMorph = null;
  document.removeEventListener('click', outsideMorphClick);
  if (labelEl) labelEl.setAttribute("aria-expanded", "false");

  morph.removeAttribute("data-open");
  morph.style.width = morph.dataset.originWidth;
  morph.style.height = morph.dataset.originHeight;
  morph.style.top = morph.dataset.originTop;
  morph.style.borderRadius = "4px";

  setTimeout(() => {
    morph.remove();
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
  const menu = activeChannelMorph;
  if (!menu) return;
  if (e.key === "Tab") {
    closeChannelMorph();
    return;
  }
  if (!["Escape", "ArrowDown", "ArrowUp", "Enter", "Home", "End"].includes(e.key)) return;
  e.preventDefault();
  e.stopPropagation();
  if (e.key === "Escape") {
    menu.trigger.focus({preventScroll:true});
    closeChannelMorph();
    return;
  }
  const options = [...menu.querySelectorAll(".morph-option")];
  let index = options.indexOf(document.activeElement);
  if (index < 0) index = Math.max(0, options.findIndex(el => el.getAttribute("aria-selected") === "true"));
  if (e.key === "Enter") {
    menu.trigger.focus({preventScroll:true});
    options[index].click();
    return;
  }
  if (e.key === "Home") index = 0;
  else if (e.key === "End") index = options.length - 1;
  else index = (index + (e.key === "ArrowDown" ? 1 : -1) + options.length) % options.length;
  options[index].focus({preventScroll:true});
}

async function selectChannel(rowIdx, channelKey) {
  const kit = currentKit;
  if (getActiveChannel(rowIdx).key === channelKey) return;
  if (dpPadModeActive) {
    (dpChannelsByKit[kit] ??= {})[rowIdx] = channelKey;
    dpRefreshPads();
  } else {
    const bank = currentBank;
    const assignment = kitChannelAssignments[kit] ??= {};
    (assignment[bank] ??= {})[rowIdx] = channelKey;
    const max = getMaxLayer(rowIdx, bank);
    const clampLayer = layer => Math.max(0, Math.min(layer, max));
    bankStates[bank][rowIdx] = bankStates[bank][rowIdx].map(clampLayer);
    for (const slot of sequence) {
      if (slot?.bank !== bank || !slot.changes) continue;
      for (const key of Object.keys(slot.changes)) {
        if (Math.floor(key / STEPS) === rowIdx) slot.changes[key] = clampLayer(slot.changes[key]);
      }
    }
    syncDomToBank();
    buildTrackVolumes();
    autoSaveCustomRhythm();
  }
  const channel = getActiveChannel(rowIdx);
  await ensureAudio();
  if (currentKit === kit) await loadChannelBuffers(channel);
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
  if (i === dialTrack) updateDial("gainDial", Math.round(trackVolumes[i] * 100));
  const track = document.querySelector(`.vol-track[data-index="${i}"]`);
  if (track) updateVolTrack(track, trackVolumes[i]);
}

let draggedVol = null;

// 元素相对视口的累计 CSS zoom：iPad 缩放方案在 main.app 上设 zoom<1。
// 此浏览器中 getBoundingClientRect() 返回【布局(未缩放)】坐标，而 event.clientX 是【视觉】坐标；
// 若不把 client 坐标除以累计 zoom，拖拽比值会错乱（音量条点击后跳到最左且拖不动）。
function _effectiveZoom(el) {
  let z = 1, n = el;
  while (n && n.nodeType === 1) {
    const zz = parseFloat(getComputedStyle(n).zoom);
    if (zz && !isNaN(zz)) z *= zz;
    n = n.parentElement;
  }
  return z || 1;
}

function pointerRectScale(track) {
  // Chromium includes CSS zoom in its rect. Some WebKit versions return
  // layout pixels instead. Compare the whole panel to avoid rounding a thumb.
  const zoom = _effectiveZoom(track);
  const measured = appEl.getBoundingClientRect().width / appEl.offsetWidth;
  return Math.abs(measured - zoom) <= Math.abs(measured - 1) ? 1 : zoom;
}

function volRatioFromEvent(track, e) {
  const rect = track.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const scale = pointerRectScale(track);
  return (clientX / scale - rect.left) / rect.width;
}

function startVolDrag(e) {
  const track = e.currentTarget;
  if (document.documentElement.dataset.theme === "real") selectDialTrack(Number(track.dataset.index));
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

function endVolHighlight() {
  if (!draggedVol) return;
  draggedVol.classList.remove("dragging");
  draggedVol = null;
  if (lightingTier === "reduced") refreshSelectedCenters();
}
window.addEventListener("mouseup", endVolHighlight);

window.addEventListener(
  "touchmove",
  (e) => {
    if (!draggedVol) return;
    const ratio = volRatioFromEvent(draggedVol, e);
    setTrackVolume(parseInt(draggedVol.dataset.index, 10), ratio);
  },
  { passive: false }
);

window.addEventListener("touchend", endVolHighlight);
window.addEventListener("touchcancel", endVolHighlight);

function updatePlayhead(step) {
  // 打击模式与音序完全独立：不驱动音序播放头，只刷新 pad 发声小圆点
  if (dpPadModeActive) {
    dpUpdateSoundingPads(step);
    dpUpdateBeatNumbers(step);
    return;
  }
  // 音序模式由底部拍号显示进度，隐藏的播放头无需逐步写入布局属性。
}

let prevStep = -1;

function highlightStep(step) {
  if (document.documentElement.dataset.theme === "real" && !dpPadModeActive) {
    for (const row of pads) {
      row[prevStep]?.classList.remove("current");
      if (isPlaying) row[step]?.classList.add("current");
    }
  }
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
  activeMergedMarker = null;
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
    span.dataset.number = step + 1;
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

// One listener also handles interrupted animations. Repeated beats must not accumulate
// listeners on hidden markers or when a theme disables the animation.
function clearBeatLeave(event) {
  if (event.animationName === "beat-leave" || event.animationName === "beat-leave-no-glow") {
    event.target.classList.remove(event.animationName);
  }
}
beatMarkers.addEventListener("animationend", clearBeatLeave);
beatMarkers.addEventListener("animationcancel", clearBeatLeave);

function updateBeatMarkers(step) {
  if (dpPadModeActive) return;
  // 起止点由 buildBeatMarkers / dpApplyMarkerClasses 在编辑时同步。
  if (mergedTimeline) {
    const next = beatMarkerEls[step];
    if (activeMergedMarker !== next) {
      activeMergedMarker?.classList.remove("active");
      next?.classList.add("active");
      activeMergedMarker = next;
    }
    return;
  }
  // A printed step strip has one moving lamp, without the accent animation.
  if (document.documentElement.dataset.theme === "real" || reducedMotion) {
    beatMarkerEls.forEach((marker, i) => marker.classList.toggle("active", i === step));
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

      if (shouldActive === marker.classList.contains("active")) return;
      if (shouldActive) {
        marker.classList.add("active");
        marker.classList.remove("beat-leave", "beat-leave-no-glow");
      } else {
        marker.classList.remove("active");
        const leaveClass = !pointerCoarse && lightingScheme === "aura" ? "beat-leave" : "beat-leave-no-glow";
        marker.classList.add(leaveClass);
      }
    } else {
      marker.classList.toggle("active", markerStep === step);
    }
  });
}

function triggerAccentPadHit(step) {
  if (pointerCoarse || dpPadModeActive || reducedMotion || document.hidden) return;
  if (mergedTimeline) return; // 合并时间线下不启用重音爆发动画
  if (lightingScheme !== 'aura' || !lightingEnabled) return;
  if (!accentSteps.includes(step)) return;
  const duration = (0.5 * 60000) / bpm;

  animateAccentGlow(duration);
}

// 打击模式播放头循环长度：取所有已录 loop 层的最大跨度（至少一个小节 = STEPS）。
// 打击模式与音序完全独立，loop 长度由用户录制的实际跨度决定（几小节都行），不再受 64 列上限。
function dpPlayheadLoopLength() {
  // locked 且尚未录入任何层：播放头空跑本层预设长度网格（配合数拍）
  if (dpLoopMode === "locked" && dpLoopLayers.length === 0) return dpFixedLen();
  return Math.max(STEPS, dpLayersLength(dpLoopLayers));
}

function stopSource(src) {
  try { src.stop(); } catch (e) {}
  try { src.disconnect(); } catch (e) {}
  activeSources.delete(src);
}

function dpResetPlayhead() {
  dpLastNote = null;
  dpNextTick = 0;
  if (dpLoopRecording) dpLoopRecordStartTick = dpLoopRecordStartStep;
  if (dpPlayArrangement) buildDpArrangement();
  currentStep = dpPlayArrangement ? 0 : dpPlayheadLoopLength() - 1;
}

// 恢复/重头播放不退出打击录制，也不触碰音序的 Bank 和游标。
function dpRestartPlayback(resume = null) {
  if (schedulerTimer) clearTimeout(schedulerTimer);
  if (drawRaf) cancelAnimationFrame(drawRaf);
  activeSources.forEach(stopSource);
  notesInQueue.length = 0;
  visualizer.clear();
  dpResetPlayhead();
  prevStep = lastDrawnStep = -1;
  nextNoteTime = audioCtx.currentTime - 15 / bpm + 0.05;
  // 编辑接龙后，尽量在原槽的下一步继续。该槽已删除时从接替它的槽头开始。
  if (resume && dpPlayArrangement && dpArrOrder.length) {
    const index = dpArrOrder.findIndex(seg => dpSeq[seg.slotIdx] === resume.slotRef);
    dpArrSeg = index < 0 ? resume.slot % dpArrOrder.length : index;
    const seg = dpArrOrder[dpArrSeg];
    const repeat = index < 0 ? 0 : Math.min(resume.repeat, seg.repeat - 1);
    const pos = index < 0 ? 0 : resume.pos % seg.steps;
    dpArrSegStep = pos - 1;
    dpArrRepLeft = seg.repeat - repeat;
    dpArrGlobalStep = dpArrOrder.slice(0, dpArrSeg).reduce((n, s) => n + s.steps * s.repeat, 0)
      + repeat * seg.steps + pos - 1;
    nextNoteTime = Math.max(audioCtx.currentTime + 0.005, resume.time) - 15 / bpm;
  }
  scheduler();
  drawLoop();
}

function advanceStep(scheduling = false) {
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
      }
      if (!scheduling) presentSongBar(playOrder[playSlotIdx], slotRepeatLeft);
    }
  }
}

function presentSongBar(entry, left) {
  soundingBar = {entry, left};
  setBank(entry.bank, sequence[entry.slotIdx] ?? null);
  updateSeqSlotHighlight();
}

function scheduleAudioStep(step, time) {
  const note = { step, time };
  const hits = playStep(step, time);
  if (dpPadModeActive) {
    note.tick = dpNextTick++;
    if (dpPlayArrangement && dpArrOrder[dpArrSeg]) {
      const seg = dpArrOrder[dpArrSeg];
      note.slot = seg.slotIdx;
      note.slotRef = dpSeq[seg.slotIdx];
      note.repeat = seg.repeat - dpArrRepLeft;
      note.pos = dpArrSegStep;
    }
    note.hits = hits || [];
  } else if (seqPlayArrangement && !mergedTimeline && step === 0) {
    note.songEntry = playOrder[playSlotIdx];
    note.left = slotRepeatLeft;
  }
  notesInQueue.push(note);
}

function scheduler() {
  if (!isPlaying || !audioCtx) return;
  if (metro.active) {
    scheduleMetro();
    schedulerTimer = setTimeout(scheduler, SCHEDULER_INTERVAL);
    return;
  }
  while (nextNoteTime < audioCtx.currentTime + SCHEDULE_AHEAD_TIME) {
    // 如果主线程被长时间抢占导致 nextNoteTime 已过期，跳过过期时间继续调度，
    // 避免一次性触发多个延迟 note 或完全丢失后续 step。
    // advanceStep 会先加一步。首次起播时 nextNoteTime 本来就是第 0 步的前一步。
    if (nextNoteTime + 15 / bpm < audioCtx.currentTime) {
      nextNoteTime = audioCtx.currentTime + 0.05 - 15 / bpm;
    }
    advanceStep(true);
    scheduleAudioStep(currentStep, nextNoteTime);
  }
  schedulerTimer = setTimeout(scheduler, SCHEDULER_INTERVAL);
}

function drawLoop(frameTime) {
  if (!isPlaying || !audioCtx) return;
  if (pointerCoarse && frameTime !== undefined) recordFramePerformance(frameTime);
  if (metro.active) {
    drawMetro();
    drawRaf = requestAnimationFrame(drawLoop);
    return;
  }
  const now = audioCtx.currentTime;
  while (notesInQueue.length > 0 && notesInQueue[0].time <= now) {
    const note = notesInQueue.shift();
    if (dpPadModeActive) dpLastNote = note;
    else if (note.songEntry && seqPlayArrangement && playOrder.includes(note.songEntry)) {
      presentSongBar(note.songEntry, note.left);
    }
    lastDrawnStep = note.step;
  }
  if (lastDrawnStep !== prevStep) {
    highlightStep(lastDrawnStep);
    updatePlayhead(lastDrawnStep);
    if (dpPadModeActive && dpPlayArrangement) dpUpdateSeqSlotHighlight(dpLastNote?.slot);
    updateBeatMarkers(lastDrawnStep);
    triggerAccentPadHit((lastDrawnStep + 1) % STEPS);
    // locked 录第一遍：可闻步落在整拍时闪一下拍子点
    if (dpPadModeActive && dpLoopMode === "locked" && dpLoopRecording && dpLoopLayers.length === 0 && lastDrawnStep % 4 === 0) {
      dpPulseBeatDot(lastDrawnStep === 0);
    }
    prevStep = lastDrawnStep;
  }
  drawRaf = requestAnimationFrame(drawLoop);
}

let transportVersion = 0;
async function start() {
  if (isPlaying || (isLoadingAudio && !dpPadModeActive)) return;
  // 打击模式与音序完全隔离：free 尚无任何 loop 时，不发出音序节奏——提示先录制。
  // locked 允许无层启动（空跑固定网格 + 数拍，供边听边 punch）。
  if (dpPadModeActive && !dpPlayArrangement && dpLoopMode === "free" && dpLoopLayers.length === 0 && !dpLoopRecording) {
    dpShowHint(t("playNeedLoop"));
    return;
  }
  const requestedView = metro.viewVersion;
  const request = ++transportVersion;
  try {
    await ensureAudio();
    if (request !== transportVersion || requestedView !== metro.viewVersion) return;
    if (dpPadModeActive) await dpLoadLoopChannels();
  } catch (error) {
    if (request !== transportVersion || requestedView !== metro.viewVersion) return;
    if (!dpPadModeActive) throw error;
    stop();
    dpShowHint(t("offlineAudioMissing"));
    return;
  }
  if (request !== transportVersion || requestedView !== metro.viewVersion || isPlaying || isLoadingAudio) return;
  if (!metro.active && !dpPadModeActive && !Object.keys(sampleBuffers).length) return;
  isPlaying = true;
  if (metro.active) resetMetro();
  playBtn.classList.add("playing");
  if (typeof dpArrangePlayBtnEl !== "undefined" && dpArrangePlayBtnEl) dpArrangePlayBtnEl.classList.toggle("playing", dpPadModeActive ? dpPlayArrangement : seqPlayArrangement);
  appEl.classList.add("is-playing");
  dpRefreshBeatNumbers();
  visualizer.wake();
  refreshSelectedCenters();
  schedulePlaySourceFade();
  scheduleRevealUpdate();
  // 让第一拍在极短的缓冲后响起，并把 currentStep 重置到第一拍之前
  // 合并时间线：置于终点，使首次 advanceStep 回绕到起点（绿点）
  nextNoteTime = audioCtx.currentTime - (60.0 / bpm / 4) + 0.05;
  if (dpPadModeActive) {
    dpResetPlayhead();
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
  ++transportVersion; // 取消等待解码或解锁 AudioContext 的起播请求
  if (metro.active) resetMetro();
  isPlaying = false;
  dpRefreshBeatNumbers();
  prevStep = -1;
  lastDrawnStep = -1;
  playBtn.classList.remove("playing");
  if (typeof dpArrangePlayBtnEl !== "undefined" && dpArrangePlayBtnEl) dpArrangePlayBtnEl.classList.remove("playing");
  dpPlayArrangement = false;
  seqPlayArrangement = false;
  soundingBar = null;
  lastDpHighlightSlot = -1;
  appEl.classList.remove("is-playing");
  visualizer.clear();
  pads.forEach((row) => {
    row.forEach((pad) => pad && pad.classList.remove("current"));
  });
  // 暂停时保留底部重音点/数字的当前样式，不触发离开动画
  sequencer.classList.remove("accent-hit-active");
  stopAccentGlow();
  // 停止时清除序列槽位呼吸高亮
  lastHighlightSlot = -1;
  updateSongPosition();
  document.querySelectorAll(".seq-slot.playing-current").forEach((el) => el.classList.remove("playing-current"));
  // 打击模式：停止时结束进行中的 loop 录制（保留已录内容），清除播放闪烁
  if (dpLoopRecording) dpStopLoopRecord();
  dpLastNote = null;
  if (dpAccentMode) {
    dpAccentMode = false;
    dpUpdateLoopUI();
  }
  dpPadEls.forEach((el) => el.classList.remove("sounding"));
  // 取消可能挂起的 pad 刷新，避免停止后与旧的播放状态竞争
  if (padRefreshRaf) {
    cancelAnimationFrame(padRefreshRaf);
    padRefreshRaf = null;
    pendingPadRefresh = false;
  }
  // 立即停止所有已调度但尚未播放完毕的音频源，避免 lookahead 导致暂停延迟
  activeSources.forEach(stopSource);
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
  resetFramePerformance();
}

playBtn.addEventListener("click", () => {
  if (isLoadingAudio) return;
  if (isPlaying) stop();
  else { dpPlayArrangement = false; seqPlayArrangement = false; start(); } // 主播放：只循环当前 Bank/工作区，非接龙
});

if (restartBtn) {
  restartBtn.addEventListener("click", () => {
    if (dpPadModeActive) {
      if (isPlaying) dpRestartPlayback();
      else start();
      return;
    }
    if (metro.active) {
      if (isPlaying) stop();
      start();
      return;
    }
    if (!isPlaying) { start(); return; }
    // 合并时间线：置于终点，使首次 advanceStep 回绕到起点
    if (mergedTimeline) {
      currentStep = dpLoopMarker;
    } else if (seqPlayArrangement) {
      resetPlayheadSeq(); // 播放中从头播放：复位序列指针（内部会设 currentStep=STEPS-1）
      updateSeqSlotHighlight();
    } else {
      currentStep = STEPS - 1; // 主播放保留当前 Bank 或局部槽
    }
    rescheduleSequence();
  });
}

function rescheduleSequence() {
  activeSources.forEach(stopSource);
  visualizer.clear();
  if (schedulerTimer) clearTimeout(schedulerTimer);
  if (drawRaf) cancelAnimationFrame(drawRaf);
  notesInQueue.length = 0;
  lastDrawnStep = -1;
  nextNoteTime = audioCtx.currentTime - 15 / bpm + 0.05;
  scheduler();
  drawLoop();
}

function jumpToStep(step) {
  const target = ((step % STEPS) + STEPS) % STEPS;
  currentStep = target;
  lastDrawnStep = target;
  highlightStep(target);
  updatePlayhead(target);
  updateBeatMarkers(target);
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
  for (const slot of sequence) if (slot) delete slot.changes;
  if (!dpPadModeActive) renderSeqSlots();
  accentSteps = [];
  buildBeatMarkers();
  buildPlayOrder();
  syncDomToBank();
  refreshSelectedCenters();
  scheduleRevealUpdate();
}

function openClearConfirm() {
  if (!clearConfirmModal || dpPadModeActive || metro.active) return;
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
    if (clearConfirmModal.hidden || dpPadModeActive || metro.active) return;
    clearAll();
    autoSaveCustomRhythm();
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
  // Count captured audio so a suspended device cannot inflate the WAV duration.
  const elapsed = Math.floor(recordedFrames / audioCtx.sampleRate);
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
  // Let the browser open the download before invalidating the object URL.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function disconnectRecorder() {
  if (scriptProcessor) {
    scriptProcessor.onaudioprocess = null;
    try { masterOut.disconnect(scriptProcessor); } catch {}
    scriptProcessor.disconnect();
    scriptProcessor = null;
  }
  recordMonitor?.disconnect();
  recordMonitor = null;
}

async function startRecording() {
  if (isRecording || recordPending) return;
  const request = recordPending = {};
  recordBtn?.setAttribute("aria-busy", "true");
  try {
    await ensureAudio();
    if (recordPending !== request) return;
  } catch (err) {
    if (recordPending !== request) return;
    console.warn("无法启动录制：音频初始化失败", err);
    return;
  } finally {
    if (recordPending === request) {
      recordPending = null;
      recordBtn?.removeAttribute("aria-busy");
    }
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
      recordedFrames += inputL.length;
      const inputR = e.inputBuffer.numberOfChannels > 1 ? e.inputBuffer.getChannelData(1) : inputL;
      recordedBuffersR.push(new Float32Array(inputR));
    };
    recordMonitor = audioCtx.createGain();
    recordMonitor.gain.value = 0;
    masterOut.connect(scriptProcessor);
    scriptProcessor.connect(recordMonitor);
    recordMonitor.connect(audioCtx.destination);
  } catch (err) {
    disconnectRecorder();
    console.warn("无法启动录制：处理器创建失败", err);
    return;
  }
  isRecording = true;
  recordedFrames = 0;
  lastRecordSeconds = -1;
  if (recordBtn) recordBtn.classList.add("recording");
  if (recordTimer) recordTimer.hidden = false;
  renderRecordTimer(0);
  recordRaf = requestAnimationFrame(updateRecordTimer);
}

function stopRecording() {
  recordPending = null;
  recordBtn?.removeAttribute("aria-busy");
  if (!isRecording) return;
  isRecording = false;
  if (recordRaf) {
    cancelAnimationFrame(recordRaf);
    recordRaf = null;
  }
  if (recordBtn) recordBtn.classList.remove("recording");
  if (recordTimer) recordTimer.hidden = true;
  lastRecordSeconds = -1;
  disconnectRecorder();
  if (recordedBuffersL.length === 0) return;
  const left = concatFloat32Buffers(recordedBuffersL);
  recordedBuffersL = [];
  const right = recordedBuffersR.length > 0 ? concatFloat32Buffers(recordedBuffersR) : null;
  recordedBuffersR = [];
  let blob;
  if (typeof lamejs !== "undefined") {
    try { blob = encodeMp3(left, right, audioCtx.sampleRate); }
    catch (err) { console.warn("MP3 编码失败，改用 WAV 保存", err); }
  }
  downloadRecording(blob?.size ? blob : encodeWav(left, right, audioCtx.sampleRate));
}

if (recordBtn) {
  recordBtn.addEventListener("click", () => {
    if (isRecording || recordPending) stopRecording();
    else startRecording().catch((err) => console.warn("录制启动失败:", err));
  });
}

// Editable fields, settings and modal controls own their keyboard input.
function blocksTransportKey(e) {
  return e.defaultPrevented || e.isComposing || e.metaKey || e.ctrlKey || e.altKey ||
    e.target?.isContentEditable || e.target?.matches?.("input,textarea,select") ||
    !fullscreenSampleManager.hidden || !dialogModal.hidden || !clearConfirmModal.hidden ||
    !!activeChannelMorph || !!dpMenu || !!dpLoopMenuEl || !!dpEditing ||
    (dpKeymapModal && !dpKeymapModal.hidden) || dpListeningKey >= 0;
}

window.addEventListener("keydown", e => {
  if (blocksTransportKey(e)) return;
  if (e.code === "Space") {
    e.preventDefault();
    if (e.repeat) return;
    if (isPlaying) stop();
    else start();
  } else if (e.code === "KeyM") {
    e.preventDefault();
    if (!e.repeat) toggleMute();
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
  panelToggle.title = panelToggle.getAttribute("aria-label");
  panelToggle.setAttribute("aria-expanded", String(!isCollapsed));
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
      if (!revealEnabled()) { panelRevealAnimation = null; return; }
      if (now - lastAnimFrame >= 33) {
        lastAnimFrame = now;
        // reduced/minimal 不需要动画期间逐帧重算，伪元素会跟随父元素移动
        if (lightingScheme === 'aura' && lightingTier === "full") {
          refreshRevealEls();
        }
      }
      if (now - animStart < animDuration) {
        panelRevealAnimation = requestAnimationFrame(animateRevealHighlights);
      } else {
        panelRevealAnimation = null;
      }
    }
    if (lightingTier === "full" && revealEnabled()) panelRevealAnimation = requestAnimationFrame(animateRevealHighlights);
    // 面板展开/收起动画结束后刷新元素位置缓存
    setTimeout(() => {
      refreshRevealEls();
    }, 700);
  });
}

// Keep the hardware controls in sync with presets, mute and tap tempo.
function updateDial(id, value) {
  const input = document.getElementById(id);
  if (!input) return;
  input.value = value;
  const fraction = (value - input.min) / (input.max - input.min);
  input.parentElement.style.setProperty("--angle", (fraction * 280 - 140) + "deg");
  const unit = id === "tempoDial" ? " BPM" : id === "channelDial" ? "" : "%";
  const reading = id === "channelDial" ? String(value).padStart(2,"0") : value + unit;
  input.setAttribute("aria-valuetext", reading);
  input.parentElement.style.setProperty("--reading", JSON.stringify(reading));
}

function createDial(id, label, min, max, change) {
  const dial = document.createElement("label");
  dial.className = "hardware-dial";
  const legend = document.createElement("span");
  legend.textContent = label;
  dial.append(legend);
  const input = document.createElement("input");
  Object.assign(input, {type:"range", id, min, max});
  dial.append(input);
  document.querySelector(".scene-row").append(dial);
  input.setAttribute("aria-label", label);
  input.addEventListener("input", () => change(input.valueAsNumber));
  input.addEventListener("wheel", e => {
    if (!e.deltaY || input.disabled) return;
    e.preventDefault();
    change(Math.max(min, Math.min(max, input.valueAsNumber - Math.sign(e.deltaY))));
  }, {passive:false});
  let drag;
  input.addEventListener("pointerdown", e => {
    if (e.button !== 0 || drag || input.disabled) return;
    e.preventDefault();
    input.focus({preventScroll:true});
    input.setPointerCapture(e.pointerId);
    drag = {id:e.pointerId, x:e.clientX, y:e.clientY, start:input.valueAsNumber};
  });
  input.addEventListener("pointermove", e => {
    if (drag?.id !== e.pointerId) return;
    const delta = (e.clientX - drag.x + drag.y - e.clientY) * (max - min) / 150;
    const next = Math.max(min, Math.min(max, drag.start + Math.round(delta)));
    if (next !== input.valueAsNumber) change(next);
  });
  input.addEventListener("lostpointercapture", () => { drag = null; });
}
createDial("levelDial", "LEVEL", 0, 100, n => setVolume(n / 100));
let dialTrack = instruments.length - 1;
function selectDialTrack(index) {
  dialTrack = index;
  updateDial("channelDial", index + 1);
  updateDial("gainDial", Math.round(trackVolumes[index] * 100));
  document.querySelectorAll(".seq-labels .track-label").forEach((label, i) => {
    label.classList.toggle("dial-track", i === index);
  });
}
createDial("channelDial", "TRACK", 1, instruments.length, n => selectDialTrack(n-1));
createDial("gainDial", "GAIN", 0, 100, n => setTrackVolume(dialTrack, n/100));
createDial("tempoDial", "TEMPO", 40, 220, changeTempo);
selectDialTrack(dialTrack);

function updateMasterVolUI() {
  const pct = volume * 100;
  updateDial("levelDial", Math.round(pct));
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
  if (metro.output) metro.output.gain.value = volume;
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
  return volRatioFromEvent(volumeSlider, e);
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

function endMasterHighlight() {
  if (!draggedMasterVol) return;
  draggedMasterVol = false;
  if (volumeSlider) volumeSlider.classList.remove("dragging");
  if (lightingTier === "reduced") refreshSelectedCenters();
}
window.addEventListener("mouseup", endMasterHighlight);

window.addEventListener(
  "touchmove",
  (e) => {
    if (!draggedMasterVol) return;
    setVolume(masterVolRatioFromEvent(e));
  },
  { passive: false }
);

window.addEventListener("touchend", endMasterHighlight);
window.addEventListener("touchcancel", endMasterHighlight);

if (volumeIconBtn) {
  volumeIconBtn.addEventListener("click", toggleMute);
}

/* ---------- Reveal Highlight：按距离弥散到周围按钮 ---------- */
// 移动端只让核心交互元素参与 Reveal，减少事件触发时的计算量
const revealSelectors = pointerCoarse
  ? ".pad, .chip, .play-btn, .bank-btn, .vol-bar, .track-btn, .dp-pad, .dp-pill, .seq-slot.filled"
  : ".pad, .chip, .step-btn, .play-btn, .panel-toggle, .toggle, .bank-btn, .vol-bar, .track-btn, .morph-menu, .dp-pad, .dp-pill, .seq-slot.filled";
let revealItems = []; // 缓存元素中心点，避免 mousemove 时强制重排
let revealRaf = null;
let revealLayoutRaf = null;
let revealPositionTimer = null;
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
  if (!revealEnabled() || lightingTier !== "full") {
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
  if (lightingTier !== "full" || !revealEnabled()) {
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

// Sample the transport RAF, not pointer events or the intentionally capped canvas.
// A long background gap or a single slow frame must not demote a healthy tablet.
let perfLastFrameTime = null, perfFrameCount = 0, perfSlowCount = 0;
function resetFramePerformance() {
  perfLastFrameTime = null;
  perfFrameCount = perfSlowCount = 0;
}
function recordFramePerformance(now) {
  if (lightingTier === "minimal" || document.hidden || reducedMotion) return;
  if (perfLastFrameTime !== null) {
    if (now - perfLastFrameTime > 45) perfSlowCount++;
    if (++perfFrameCount === 60) {
      if (perfSlowCount >= 36) downgradeLightingTier();
      perfFrameCount = perfSlowCount = 0;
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
  refreshRevealEls();
}

function revealEnabled() {
  return lightingScheme === "aura" && lightingTier !== "minimal" && !reducedMotion &&
    !document.hidden && document.documentElement.dataset.theme !== "real";
}

// Rebuilding a bank, a sequence and the active view can invalidate the same geometry
// several times in one turn. Measure once after all three have finished mutating the DOM.
function refreshRevealEls() {
  if (!revealEnabled()) {
    if (revealLayoutRaf) cancelAnimationFrame(revealLayoutRaf);
    if (revealRaf) cancelAnimationFrame(revealRaf);
    if (playSourceFadeRaf) cancelAnimationFrame(playSourceFadeRaf);
    revealLayoutRaf = revealRaf = playSourceFadeRaf = null;
    playSourceFade = playSourceFadeTarget;
    for (const {el} of revealItems) {
      el.style.removeProperty("--h-opacity");
      el.style.removeProperty("--h-grad");
      el.style.removeProperty("--h-edge");
    }
    revealItems = [];
    selectedCenters = [];
    return;
  }
  if (!revealLayoutRaf) revealLayoutRaf = requestAnimationFrame(measureRevealEls);
}

function resetVisualEffects() {
  resetFramePerformance();
  if (!revealEnabled()) {
    stopAccentGlow();
    stopPanelRevealAnimation();
    lastMouseX = lastMouseY = -9999;
  }
  refreshRevealEls();
}
motionPreference.addEventListener("change", () => {
  resetVisualEffects();
  if (reducedMotion && isPlaying && lastDrawnStep >= 0) updateBeatMarkers(lastDrawnStep);
});
document.addEventListener("visibilitychange", resetVisualEffects);

function measureRevealEls() {
  revealLayoutRaf = null;
  if (!revealEnabled()) return;
  const isCollapsed = appEl && appEl.classList.contains("collapsed");
  const settingsEl = document.querySelector(".settings");
  const gridHidden = appEl.classList.contains("metro-active") || dpPadModeActive;
  const previous = new Map(revealItems.map(item => [item.el, item]));
  let firstPad = null;
  let secondPad = null;
  revealItems = [];
  document.querySelectorAll(revealSelectors).forEach((el) => {
    if (el.hidden || (isCollapsed && settingsEl?.contains(el))) return;
    if ((gridHidden && el.classList.contains("pad")) || (!dpPadModeActive && el.classList.contains("dp-pad"))) return;
    // 每个元素只测量一次，避免 filter/map 连续读取造成额外布局工作。
    const rect = el.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;
    const item = previous.get(el) || {el, touchPad:pointerCoarse && el.matches(".pad,.dp-pad")};
    if (item.width !== rect.width) item.staticSources = null;
    item.cx = rect.left + rect.width / 2;
    item.cy = rect.top + rect.height / 2;
    item.width = rect.width;
    item.height = rect.height;
    if (
      (el.classList.contains("pad") || el.classList.contains("dp-pad")) &&
      (!firstPad || !secondPad)
    ) {
      if (!firstPad) firstPad = item;
      else if (!secondPad) secondPad = item;
    }
    revealItems.push(item);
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

// 滚动和触屏布局编辑结束后更新坐标缓存；合并连续事件，避免每次 scroll 都测量整页。
function scheduleRevealPositionRefresh() {
  if (!revealEnabled()) return;
  if (revealPositionTimer) clearTimeout(revealPositionTimer);
  // 自动横滚期间相邻鼓垫的相对位置不变，等滚动结束再重测坐标。
  revealPositionTimer = setTimeout(() => {
    revealPositionTimer = null;
    if (lightingScheme === 'aura' && lightingTier !== 'minimal') refreshRevealEls();
  }, pointerCoarse && mergedTimeline && isPlaying ? 380 : 80);
}

// 相同值不重复写 inline style；渐变字符串很长，重复写入会触发不必要的样式失效。
function setRevealPaint(item, opacity, gradient) {
  const nextOpacity = String(opacity);
  if (item.hOpacity !== nextOpacity) {
    item.el.style.setProperty("--h-opacity", nextOpacity);
    item.hOpacity = nextOpacity;
  }
  if (gradient != null && item.hGrad !== gradient) {
    item.el.style.setProperty("--h-grad", gradient);
    item.hGrad = gradient;
  }
}

// Sample the same directional falloff on four edges. Plain border colors avoid
// creating two intersecting masks per pad on touch GPUs.
function paintTouchPad(item, sources, cap) {
  let top=0, right=0, bottom=0, left=0;
  if (sources) for (const center of sources) {
    const x=center.cx-item.cx, y=center.cy-item.cy;
    const distance=Math.hypot(x,y);
    const weight=center.layerRatio*(center.isSmallBtn ? .5 : 1)-distance/cap;
    if (weight<=0 || !distance) continue;
    const horizontal=weight*(x/distance)**3, vertical=weight*(y/distance)**3;
    left=Math.max(left,-horizontal); right=Math.max(right,horizontal);
    top=Math.max(top,-vertical); bottom=Math.max(bottom,vertical);
  }
  const peak=Math.min(1,Math.max(top,right,bottom,left));
  const edge=peak<.08 ? "" : [top,right,bottom,left].map(value =>
    "rgba(255,255,255,"+Math.min(.9,value*peak*.9).toFixed(2)+")").join(" ");
  if (item.hEdge===edge) return;
  if (edge) item.el.style.setProperty("--h-edge",edge);
  else item.el.style.removeProperty("--h-edge");
  item.hEdge=edge;
}

function applyStaticRevealHighlights() {
  if (!revealEnabled()) return;
  // 为 reduced 设备预置静态高光：激活元素照亮周围元素，视觉接近桌面 Reveal
  if (!revealItems.length) return;

  const maxDist = revealMaxDist;
  // 每个元素最多受 N 个最近光源影响；其余光源忽略，避免远距离弱光源堆积计算
  const MAX_SOURCES_PER_ITEM = pointerCoarse ? 3 : 5;
  // 移动端进一步缩小影响距离，只照亮紧邻元素（约 2 个 pad 间隔）
  const distanceCap = pointerCoarse ? maxDist * 0.45 : maxDist;
  // 按光源覆盖区域分桶。每个控件只检查本格内可能照到它的光源。
  const cells = new Map();
  const active = new Set();
  const cell = x => Math.floor(x / distanceCap);
  for (const center of selectedCenters) {
    active.add(center.el);
    const radius = distanceCap * (center.isSmallBtn ? 0.5 : 1) * center.layerRatio;
    for (let y = cell(center.cy - radius); y <= cell(center.cy + radius); y++) {
      for (let x = cell(center.cx - radius); x <= cell(center.cx + radius); x++) {
        const key = y * 65536 + x;
        if (!cells.has(key)) cells.set(key, []);
        cells.get(key).push(center);
      }
    }
  }

  revealItems.forEach((item) => {
    const sources = cells.get(cell(item.cy) * 65536 + cell(item.cx));
    if (item.touchPad) {
      paintTouchPad(item, active.has(item.el) ? null : sources, distanceCap);
      return;
    }
    if (active.has(item.el)) {
      if (item.el.classList.contains("pad")) setRevealPaint(item, "0");
      else setRevealPaint(item, "0.7", conicGrad(0));
      return;
    }
    if (!sources) {
      setRevealPaint(item, "0");
      return;
    }
    const nearby = [];
    sources.forEach((center) => {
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
      setRevealPaint(item, "0");
      return;
    }

    // 每个控件缓存上次的光源方向与强度，避免单次敲击重建全屏渐变。
    const previous = item.staticSources;
    if (previous && previous.length === limited.length &&
        limited.every((s, i) => s.dx === previous[i].dx && s.dy === previous[i].dy &&
          s.sourceMaxDist === previous[i].sourceMaxDist)) {
      setRevealPaint(item, item.staticOpacity, item.staticGradient);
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
    item.staticSources = limited;
    item.staticOpacity = Math.min(1, stroke.maxIntensity).toFixed(3);
    item.staticGradient = stroke.gradient;
    setRevealPaint(item, item.staticOpacity, item.staticGradient);
  });

}

const REVEAL_ACTIVE_SELECTOR = ".pad.active, .play-btn.playing, .chip.active, .bank-btn.active, .track-btn.active, .dp-pad.hit, .dp-loop.recording";

function revealCenterFromItem(item) {
  const el = item.el;
  const isPad = el.classList.contains("pad") || el.classList.contains("dp-pad");
  const isHit = el.classList.contains("accent-hit") || el.classList.contains("hit");
  const baseRatio = parseFloat(el.style.getPropertyValue("--layer-ratio")) || 1;
  return {
    el,
    cx: item.cx,
    cy: item.cy,
    isPad,
    isPlay: el.classList.contains("play-btn"),
    isSmallBtn: el.classList.contains("track-btn"),
    layerRatio: isPad
      ? isHit
        ? Math.max(0.9, baseRatio) * (parseInt(el.dataset.row, 10) === 0 ? 1.4 : 1.15)
        : baseRatio
      : 1,
  };
}

function refreshSelectedCenters() {
  if (revealLayoutRaf) return;
  if (!revealEnabled()) {
    selectedCenters = [];
    return;
  }
  const isCollapsed = appEl && appEl.classList.contains("collapsed");
  const settingsEl = document.querySelector(".settings");
  const activeEls = new Set(document.querySelectorAll(REVEAL_ACTIVE_SELECTOR));
  selectedCenters = revealItems
    .filter((item) => {
      if (!activeEls.has(item.el)) return false;
      return !(isCollapsed && settingsEl && settingsEl.contains(item.el));
    })
    .map(revealCenterFromItem);
  if (lightingTier === "reduced") {
    applyStaticRevealHighlights();
  } else {
    updateRevealHighlights();
  }
}

// 暂停时只移除失效的光源（如播放按钮），不重新扫描所有 active 元素，
// 避免新光源在暂停瞬间让周围按钮出现突兀的高光闪烁。
function pruneSelectedCenters() {
  if (!revealEnabled()) {
    selectedCenters = [];
    return;
  }
  const isCollapsed = appEl && appEl.classList.contains("collapsed");
  const settingsEl = document.querySelector(".settings");
  const itemByEl = new Map(revealItems.map((item) => [item.el, item]));
  selectedCenters = selectedCenters
    .filter((center) => {
      const el = center.el;
      if (!el.isConnected) return false;
      if (isCollapsed && settingsEl && settingsEl.contains(el)) return false;
      // 播放按钮光源在淡出期间保留，让相邻按钮高光平滑消失
      if (center.isPlay && playSourceFade > 0) return true;
      return el.matches(REVEAL_ACTIVE_SELECTOR);
    })
    .map((center) => {
      const item = itemByEl.get(center.el);
      return item ? revealCenterFromItem(item) : center;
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
  if (!revealEnabled() || revealLayoutRaf || !revealItems.length) return;

  // 仅 full tier 持续计算高光；reduced 只在拖拽音量条时进入此函数
  const isDragging = !!(draggedVol || draggedMasterVol);
  if (lightingTier !== "full" && !isDragging) {
    if (lightingTier === "reduced") applyStaticRevealHighlights();
    return;
  }

  const maxDist = revealMaxDist;
  const now = performance.now();
  const draggedVolBar = draggedVol
    ? draggedVol.querySelector(".vol-bar")
    : volumeSlider && volumeSlider.classList.contains("dragging")
    ? volumeSlider.querySelector(".vol-bar")
    : null;

  revealItems.forEach((item) => {
    // 效果层兜底：键盘暂停后短暂屏蔽传输按钮的所有高光
    if (item.el.classList.contains("play-btn") && now < transportRevealBlockUntil) {
      item.lights = null;
      setRevealPaint(item, "0");
      return;
    }
    if (lightingTier === "reduced" && item.el !== draggedVolBar) return;
    const dx = lastMouseX - item.cx, dy = lastMouseY - item.cy;
    const mouseDist = Math.hypot(dx,dy);
    const dynamic = mouseDist < maxDist || item.el === draggedVolBar || item.el.classList.contains("morph-menu");
    // The light list is replaced on geometry or selection changes. During pointer
    // motion only rebuild gradients in the old and new footprints of the pointer.
    if (item.lights === selectedCenters && !dynamic && !item.dynamic &&
        (!item.nearPlay || item.lastFade === playSourceFade)) return;
    item.lights = selectedCenters;
    item.dynamic = dynamic;
    item.nearPlay = false;
    item.lastFade = playSourceFade;
    const strokeSources = [];

    if (mouseDist < maxDist) {
      strokeSources.push({ w:1-mouseDist/maxDist, angle:Math.atan2(dy,dx), dist:mouseDist });
    }

    // 每个元素只融合最近的五个动态光源，避免密集 pattern 下计算量随激活 pad 数平方增长。
    if (lightingTier === "full") {
      const activeSources = [];
      selectedCenters.forEach((center) => {
        if (center.el === item.el) return;
        // 播放按钮光源带淡入淡出系数，避免播放/暂停瞬间硬跳变
        const dx = center.cx - item.cx;
        const dy = center.cy - item.cy;
        const distanceSq = dx*dx + dy*dy;
        if (center.isPlay && distanceSq < maxDist*maxDist) item.nearPlay = true;
        const fade = center.isPlay ? playSourceFade : 1;
        const ratio = (center.layerRatio ?? 1) * fade;
        const sourceMaxDist = (center.isSmallBtn ? maxDist * 0.5 : maxDist) * ratio;
        if (distanceSq < sourceMaxDist*sourceMaxDist && distanceSq > 0) {
          const dist = Math.sqrt(distanceSq);
          const w = (sourceMaxDist - dist) / maxDist;
          const angle = Math.atan2(dy, dx);
          activeSources.push({ w, angle, dist });
        }
      });
      activeSources.sort((a, b) => a.dist - b.dist);
      strokeSources.push(...activeSources.slice(0, 5));
    }

    const isToggle = item.el.classList.contains("toggle");
    const isVolBar = item.el.classList.contains("vol-bar");
    const baseAlpha = isToggle && strokeSources.length > 0 ? 0.28 : 0;
    const stroke = isVolBar
      ? buildVolBarGradient(strokeSources, baseAlpha, item.width)
      : buildRevealGradient(strokeSources, baseAlpha);
    let opacity = Math.min(1, stroke.maxIntensity).toFixed(3);
    let gradient = stroke.gradient;

    if (item.el.classList.contains("morph-menu")) {
      const morphLeft = item.cx - item.width / 2;
      const morphTop = item.cy - item.height / 2;
      let rx = ((lastMouseX - morphLeft) / item.width) * 100;
      let ry = ((lastMouseY - morphTop) / item.height) * 100;
      rx = Math.max(0, Math.min(100, rx));
      ry = Math.max(0, Math.min(100, ry));
      gradient = `radial-gradient(circle at ${rx.toFixed(1)}% ${ry.toFixed(1)}%, rgba(255,255,255,0.85), rgba(255,255,255,0.30) 24%, transparent 48%)`;
    }

    if (draggedVolBar === item.el) {
      const angle = Math.atan2(dy, dx);
      const draggedStroke = buildVolBarGradient([{ w: 1, angle, dist:mouseDist }], 0.45, item.width);
      opacity = "1";
      gradient = draggedStroke.gradient;
    }

    setRevealPaint(item, opacity, gradient);
  });
}

function scheduleRevealUpdate() {
  if (!revealEnabled() || revealLayoutRaf) return;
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
  });
}

document.addEventListener("mousemove", (e) => {
  // 移动端没有精细鼠标移动，跳过追踪以避免不必要的 RAF
  if (pointerCoarse || !revealEnabled()) return;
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
    }
    visualizer.resize();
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
  }
});
if (lightingScheme === 'aura') {
  refreshRevealEls();
}

// .app-scaler 宽度过渡期间元素位置连续变化，过渡结束后再刷新一次缓存，
// 避免过渡最后一帧的位置与缓存有细微偏差。
const appScalerEl = document.querySelector('.app-scaler');
if (appScalerEl) {
  appScalerEl.addEventListener('transitionend', (e) => {
    if (e.propertyName === 'width' && lightingScheme === 'aura') {
      refreshRevealEls();
    }
  });
}

function setBpm(next) {
  const oldBpm = bpm;
  bpm = Math.max(40, Math.min(220, Math.round(next)));
  if (metro.active && isPlaying && bpm !== oldBpm && metro.cursor > 0) {
    rescheduleMetro(oldBpm / bpm);
  }
  if (topBpmValue) topBpmValue.value = bpm;
  updateDial("tempoDial", bpm);
  metroEl("Tempo").textContent = bpm;
  // 重音动画时长为 2 个 16 分音符的 70%，提前一列触发，峰值正好对齐当前播放列
  document.documentElement.style.setProperty("--beat-accent-duration", `${(0.5 * 60 * 0.7) / bpm}s`);
}

function changeTempo(next) {
  const previous = bpm;
  setBpm(next);
  if (bpm !== previous && isCustomRhythm(currentRhythm)) autoSaveCustomRhythm();
}

function commitBpmInput(input) {
  const val = parseInt(input.value, 10);
  if (!isNaN(val)) changeTempo(val);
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
    end();
    changeTempo(bpm + delta);
    timeout = setTimeout(() => {
      interval = setInterval(() => changeTempo(bpm + delta), 80);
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
  btn.addEventListener("touchcancel", end);
  window.addEventListener("blur", end);
  btn.addEventListener("click", e => { if (!e.detail) changeTempo(bpm + delta); });
}

if (topBpmMinus) setupBpmStepper(topBpmMinus, -1);
if (topBpmPlus) setupBpmStepper(topBpmPlus, 1);

function setScheme(scheme) {
  if (!SCHEMES.includes(scheme)) return;
  if (scheme !== lightingScheme) {
    try { localStorage.setItem(LIGHTING_KEY, scheme); } catch {}
  }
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

  resetVisualEffects();
}

if (schemeSelector) {
  schemeSelector.addEventListener('click', (e) => {
    const btn = e.target.closest('.scheme-option');
    if (!btn) return;
    setScheme(btn.dataset.scheme);
  });
}

if (lightingToggle) {
  lightingToggle.addEventListener("keydown", event => {
    if (event.code === "Space") event.stopPropagation();
  });
  lightingToggle.addEventListener('change', () => {
    if (lightingToggle.checked) {
      setScheme(schemeBeforeOff);
    } else {
      setScheme('off');
    }
  });
}

setScheme(lightingScheme);

// Restore assignments before interpreting layer numbers. An old selection must
// never dictate how a new song's banks are decoded.
function applyPatternChannels(name) {
  const byBank = {};
  const data = customPatterns[name];
  const saved = data?.channels;
  const count = data?.banks?.length || arrangements[name]?.length || 1;
  const available = new Set(getAllChannelsForKit(kits[currentKit]).map(channel => channel.key));
  for (let bank = 0; bank < count; bank++) {
    const channels = saved?.[bank] ?? patternChannels[name];
    if (!channels) continue;
    for (const [row, key] of Object.entries(channels)) {
      if (instruments[row] && available.has(key)) (byBank[bank] ??= {})[row] = key;
    }
  }
  kitChannelAssignments = {[currentKit]:byBank};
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
        if (!go) return;
        switchView("pad");
      }
      // 音序节奏在打击模式 → 提示不支持
      if (!chip.dataset.dpRhythm && dpPadModeActive && name !== CUSTOM_BLANK_NAME) {
        dpShowHint(t("seqRhythmNeedSeqMode"));
        return;
      }
      // 正常加载
      if (chip.dataset.dpRhythm) {
        dpLoadRhythm(name);
      } else {
        if (unsavedRhythmEdits && !isCustomRhythm(currentRhythm)) {
          const draft = getUniqueCustomName();
          if (!await saveCurrentRhythm(draft)) return;
          const note = document.getElementById("draftSaved");
          note.textContent = t("draftSaved", {name:draft});
          note.hidden = false;
          clearTimeout(note.timer);
          note.timer = setTimeout(() => note.hidden = true, 5000);
        }
        await selectRhythm(name);
      }
    } else {
      const kit = chip.textContent.trim();
      setKit(kit);
      if (isCustomRhythm(currentRhythm)) autoSaveCustomRhythm();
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
  sampleBuffers = Object.create(null);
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
    });
  });
}

buildLanguageSelector();

/* ---------- 节奏可视化（已替换为实时音频频谱） ---------- */
/* ---------- Bank 列表 + 播放序列（两列） ---------- */
const MAX_SLOT_REPEAT = 8;

/* ---------- 圆形拖拽（长按 ~0.3s 起拖，触屏/鼠标统一；跟随手指的圆形拖拽层，替代 HTML5 方形拖影） ----------
   源：bank 圆钮 / 接龙槽位；目标：槽位（.seq-slot）或打击模式“+”（.dp-slot-add）。
   轻点（未达长按阈值）不进入拖拽，由元素自身 click 处理；拖拽完成后吞掉紧随的 click。 */
let _circleDragState = null;
// 短划保留列表的原生横向滚动；长按已起拖时才阻止 pan-x 接管并触发 pointercancel。
bankTabs.addEventListener("touchmove", e => {
  const drag = _circleDragState;
  if (drag?.active && e.cancelable && e.touches.length === 1 && drag.srcEl.contains(e.target)) e.preventDefault();
}, { passive: false });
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
  const st = { payload, srcEl, startX, startY, pointerId:e.pointerId, ghost: null, active: false, target: null, timer: 0 };
  _circleDragState = st;
  st.timer = setTimeout(() => {
    if (!srcEl.isConnected) { _circleDragCleanup(st); return; }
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
    if (ev.pointerId !== st.pointerId) return;
    if (st.active) {
      ev.preventDefault();
      _circlePositionGhost(ev.clientX, ev.clientY, st.ghost);
      _circleDragTarget(st,ev.clientX,ev.clientY);
    } else if (Math.abs(ev.clientX - startX) > 8 || Math.abs(ev.clientY - startY) > 8) {
      if (st.timer) { clearTimeout(st.timer); st.timer = 0; } // 起拖前移动=判为点击/滚动，取消长按
    }
  };
  st.onUp = ev => {
    if (ev.pointerId !== st.pointerId) return;
    if (ev.type === "pointerup" && srcEl.isConnected) _circleDragFinish(st);
    _circleDragCleanup(st);
  };
  st.cancel = () => _circleDragCleanup(st);
  window.addEventListener("blur", st.cancel);
  window.addEventListener("pointermove", st.onMove, { passive: false });
  window.addEventListener("pointerup", st.onUp);
  window.addEventListener("pointercancel", st.onUp);
}
function _circleDragTarget(st,x,y) {
  if (st.raf) cancelAnimationFrame(st.raf);
  const target = document.elementFromPoint(x,y)?.closest(".seq-slot, .dp-slot-add");
  if (st.target !== target) {
    st.target?.classList.remove("drop-hover");
    target?.classList.add("drop-hover");
    st.target = target;
  }
  // 长按拖到接龙两侧时继续滚动，允许跨可见范围移动槽位。
  const rail = dpPadModeActive ? seqSlotsEl : seqSlotsEl.querySelector(".song-rail");
  if (!rail?.clientWidth || rail.scrollWidth <= rail.clientWidth) return;
  const rect = rail.getBoundingClientRect();
  if (y < rect.top || y > rect.bottom || x < rect.left - 8 || x > rect.right + 8) return;
  const delta = x < rect.left + 20 ? -6 : x > rect.right - 20 ? 6 : 0;
  if (!delta) return;
  const before = rail.scrollLeft;
  rail.scrollLeft += delta;
  if (rail.scrollLeft !== before) st.raf = requestAnimationFrame(() => _circleDragTarget(st,x,y));
}

function _circleDragFinish(st) {
  if (!st.active) return; // 未达长按阈值：按普通点击处理
  const tgt = st.target, p = st.payload, modeDp = dpPadModeActive;
  const blocker = (ev) => {
    if (ev.detail && bankTabs.contains(ev.target)) { ev.stopPropagation(); ev.preventDefault(); }
  };
  window.addEventListener("click", blocker, { capture: true, once: true });
  setTimeout(() => window.removeEventListener("click", blocker, { capture: true }), 350);
  if (!tgt?.isConnected || !seqSlotsEl.contains(tgt)) return;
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
  if (st.raf) cancelAnimationFrame(st.raf);
  window.removeEventListener("blur", st.cancel);
  if (st.timer) clearTimeout(st.timer);
  window.removeEventListener("pointermove", st.onMove);
  window.removeEventListener("pointerup", st.onUp);
  window.removeEventListener("pointercancel", st.onUp);
  if (st.ghost && st.ghost.parentNode) st.ghost.parentNode.removeChild(st.ghost);
  if (st.target) st.target.classList.remove("drop-hover");
  if (st.srcEl) st.srcEl.classList.remove("dragging");
  if (_circleDragState === st) _circleDragState = null;
}

// Keep the page still while following a long sequence, even at CSS zoom.
function revealSongKey(key) {
  const rail = key?.parentElement;
  if (!rail?.classList.contains("song-rail")) return;
  const left = key.offsetLeft, right = left + key.offsetWidth;
  if (left < rail.scrollLeft) rail.scrollLeft = left;
  else if (right > rail.scrollLeft + rail.clientWidth) rail.scrollLeft = right - rail.clientWidth;
}

function makeSongRail(container, title, count) {
  const old = container.querySelector(".song-rail");
  const offset = old?.scrollLeft || 0;
  old?._resize?.disconnect();
  const label = document.createElement("span");
  label.className = "song-label";
  label.textContent = t(title);
  const value = document.createElement("b");
  value.textContent = count;
  label.appendChild(value);
  const rail = document.createElement("div");
  rail.className = "song-rail";
  function arrow(direction) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "song-arrow";
    button.textContent = direction < 0 ? "‹" : "›";
    button.setAttribute("aria-label", t(direction < 0 ? "previousPage" : "nextPage"));
    button.onclick = e => {
      e.stopPropagation();
      rail.scrollBy({left:direction * Math.max(34, rail.clientWidth - 34), behavior:"smooth"});
    };
    return button;
  }
  const prev = arrow(-1), next = arrow(1);
  container.replaceChildren(label, prev, rail, next);
  function update() {
    prev.disabled = rail.scrollLeft < 1;
    next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 1;
  }
  rail.onscroll = update;
  rail.addEventListener("wheel", e => {
    if (e.ctrlKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
    const before = rail.scrollLeft;
    rail.scrollLeft += e.deltaY;
    if (before !== rail.scrollLeft) e.preventDefault();
  }, {passive:false});
  rail._resize = new ResizeObserver(update);
  rail._resize.observe(rail);
  requestAnimationFrame(() => {
    if (!rail.isConnected) return;
    rail.scrollLeft = offset;
    revealSongKey(rail.querySelector(".pick-target") || rail.querySelector(".playing-current,.viewing,.active"));
    update();
  });
  return rail;
}

function updateSongPosition() {
  const counter = seqSlotsEl?.querySelector(".song-label b");
  if (!counter) return;
  const entry = seqPlayArrangement ? soundingBar?.entry ?? playOrder[playSlotIdx]
    : editingSlot && playOrder.find(item => sequence[item.slotIdx] === editingSlot);
  const played = seqPlayArrangement && entry ? entry.repeat - (soundingBar?.left ?? slotRepeatLeft) : 0;
  const bar = (entry?.firstBar ?? 1) + played;
  counter.textContent = entry ? bar + "/" + songBars : songBars;
  const seek = document.getElementById("songSeek");
  if (seek) seek.value = bar;
}

function seekToBar(bar) {
  const index = playOrder.findIndex(entry => bar < entry.firstBar + entry.repeat);
  const entry = playOrder[index];
  if (!entry || bar < 1) return;
  if (seqPlayArrangement) {
    playSlotIdx = index;
    slotRepeatLeft = entry.firstBar + entry.repeat - bar;
    slotPrimed = false;
    currentStep = STEPS - 1;
    presentSongBar(entry, slotRepeatLeft);
    if (isPlaying) rescheduleSequence();
  } else {
    setBank(entry.bank, sequence[entry.slotIdx] ?? null);
  }
  const seek = document.getElementById("songSeek");
  if (seek) seek.value = bar;
  seqSlotsEl.querySelector(".song-label b").textContent = bar + "/" + songBars;
}

function renderSongSeek() {
  document.getElementById("songSeek")?.remove();
  if (songBars <= 8) return;
  const seek = document.createElement("input");
  seek.id = "songSeek";
  seek.type = "range";
  seek.min = 1;
  seek.max = songBars;
  seek.setAttribute("aria-label", t("songSeek"));
  // One gradient segment per slot, even for a rhythm repeated 999 times.
  const stops = playOrder.map(entry => {
    const start = entry.firstBar - 1;
    const hue = (entry.bank*137.5+36)%360;
    return "hsl("+hue+" 50% 62%) "+start/songBars*100+"% "+(start+entry.repeat)/songBars*100+"%";
  });
  seek.style.setProperty("--song-track","linear-gradient(to right,"+stops.join(",")+")");
  seek.oninput = () => seekToBar(+seek.value);
  bankTabs.appendChild(seek);
}

function renderBankList() {
  if (!bankListEl) return;
  bankTabs.classList.toggle("song", !dpPadModeActive);
  const play = document.getElementById("dpArrangePlayBtn");
  play.title = t(dpPadModeActive ? "dpArrangePlay" : "songPlay");
  play.setAttribute("aria-label", play.title);
  if (dpPadModeActive) { renderDpBankList(); return; }
  const rail = makeSongRail(bankListEl, "rowBank", bankCount);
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
    rail.appendChild(btn);
  }
  const add = document.createElement("button");
  add.type = "button";
  add.className = "bank-add";
  add.textContent = "+";
  add.title = t("addBank");
  add.setAttribute("aria-label", t("addBank"));
  add.addEventListener("click", addBank);
  bankListEl.appendChild(add);
  alignHardwareBanks();
  refreshRevealEls(); // bank 按钮 DOM 重建后刷新 Reveal 缓存，使新 bank 立即参与光效
}

// 渲染第 2 列：播放序列槽位（圆形，可空可填）+ 末尾“+”
function renderSeqSlots() {
  if (!seqSlotsEl) return;
  if (dpPadModeActive) { renderDpSeqSlots(); return; }
  const rail = makeSongRail(seqSlotsEl, "songOrder", 0);
  let bars = 0;
  sequence.forEach((slot, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.slot = i;
    if (slot) {
      btn.className = "seq-slot filled";
      btn.classList.toggle("varied", !!slot.changes);
      btn.classList.toggle("viewing", slot === editingSlot);
      btn.textContent = bankName(slot.bank);
      btn.setAttribute("aria-label", `${bankName(slot.bank)} \u00d7${slot.repeat}`);
      btn.title = t("songSlot", {a:bars+1, b:bars+slot.repeat, name:bankName(slot.bank)});
      bars += slot.repeat;
      if (slot.repeat > 1) {
        const repeats = document.createElement("small");
        repeats.textContent = "×" + slot.repeat;
        btn.appendChild(repeats);
      }
    } else {
      btn.className = "seq-slot";
      btn.setAttribute("aria-label", t("seqSlotEmpty"));
    }
    if (pickingSlot === i) btn.classList.add("pick-target");
    // 交互：长按拖动（bank 拖入设 bank / 拖动本槽重排，触屏与鼠标统一圆形拖拽）/ 点击 / 双击清除 / 右键设次数
    btn.addEventListener("pointerdown", (e) => _circleDragBegin(e, { kind: "slot", index: i }, btn));
    btn.addEventListener("click", () => {
      if (sequence[i]) {
        setBank(sequence[i].bank, sequence[i]);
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
    rail.appendChild(btn);
  });
  const add = document.createElement("button");
  add.type = "button";
  add.className = "slot-add";
  add.textContent = "+";
  add.title = t("addSlot");
  add.setAttribute("aria-label", t("addSlot"));
  add.addEventListener("click", e => { e.stopPropagation(); addSlot(); });
  seqSlotsEl.appendChild(add);
  renderSongSeek();
  updateSongPosition();
  alignHardwareBanks();
  lastHighlightSlot = -1; // DOM 重建，强制下次重新评估呼吸高亮
  if (seqPlayArrangement) updateSeqSlotHighlight();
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
  alignHardwareBanks();
}

// The hardware toolbar has eight columns left after the transport controls.
// Longer chains use full 20-column rows. Only the real theme reads these spans.
function alignHardwareBanks() {
  if (bankTabs.classList.contains("song")) {
    bankTabs.removeAttribute("data-full-row");
    return;
  }
  const banks = Array.from(bankListEl.children);
  const slots = [...seqSlotsEl.children, document.getElementById("dpArrangePlayBtn")];
  const count = banks.length + slots.length;
  const columns = count <= 8 ? 8 : 20;
  bankTabs.toggleAttribute("data-full-row", columns === 20);

  function distribute(keys) {
    for (let start = 0; start < keys.length; start += columns) {
      const row = keys.slice(start, start + columns);
      // Keep every letter key the same width, and every sequence slot the
      // same width. Captions, add and play controls absorb any remainder.
      const base = Math.floor(columns / row.length);
      let spare = columns % row.length;
      const groups = [
        row.filter(key => key.matches(".bank-btn,.bank-cell")),
        row.filter(key => key.matches(".seq-slot")),
      ];
      const controls = row.filter(key => !key.matches(".bank-btn,.bank-cell,.seq-slot"));
      for (const group of groups.sort((a, b) => b.length - a.length)) {
        const widen = spare > controls.length && spare >= group.length;
        group.forEach(key => key.style.setProperty("--key-span", widen ? base + 1 : base));
        if (widen) spare -= group.length;
      }
      controls.forEach((key, i) => {
        const extra = Math.ceil(spare / (controls.length - i));
        key.style.setProperty("--key-span", base + extra);
        spare -= extra;
      });
    }
  }
  if (count > columns) {
    distribute(banks);
    distribute(slots);
  } else {
    distribute([...banks, ...slots]);
  }
}

// 深拷贝一组层（断开与 bank 快照的引用，避免编辑互污染）
function dpCloneLayers(layers) {
  if (!Array.isArray(layers)) return [];
  return layers.filter(l => Number.isInteger(l?.length) && l.length > 0 &&
    instruments.every((_, row) => Array.isArray(l.grid?.[row]) && l.grid[row].length >= l.length)
  ).map((l) => ({
    length: l.length,
    offset: Number.isInteger(l.offset) && l.offset > 0 ? l.offset : 0,
    grid: l.grid.map(row => row.slice()),
    accents: instruments.map((_, i) => Array.isArray(l.accents?.[i]) ? l.accents[i].slice() : Array(l.length).fill(0)),
    channels: instruments.map((_, i) => ({ ...l.channels?.[i] })),
  }));
}

// 点击已存 LoopX：把它的层快照还原回工作区再编辑（D6）
function dpLoadBank(i) {
  if (i < 0 || i >= dpBanks.length) return;
  const restart = isPlaying && !dpPlayArrangement;
  stop();
  dpLoopLayers = dpCloneLayers(dpBanks[i].layers);
  dpEditingBank = i;
  dpSelectedBank = i;
  dpReRecordIdx = -1;
  dpShowHint(t("dpBankLoaded", { n: bankName(i) }));
  dpUpdateLoopUI();
  renderDpBankList();
  if (restart) start();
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
  if (dpLoopRecording) stop();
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
    dpSyncArrangement();
  } else {
    if (dpBanks.length >= MAX_BANKS) {
      dpShowHint(t("dpBankFull"));
      return;
    }
    dpBanks.push({ name: bankName(dpBanks.length), layers, length });
  }
  dpClearLoops(true); // 把已存 Loop 与接龙一起写回当前打击节奏
}

// 删除一个已存 Loop bank：从 dpBanks 移除，并同步接龙槽位对该 bank 的引用（丢弃/前移索引）
async function dpDeleteBank(i) {
  if (i < 0 || i >= dpBanks.length) return;
  const target = dpBanks[i];
  const go = await openDialogModal({
    title: t("tip"),
    message: t("dpDeleteLoopConfirm", { n: bankName(i) }),
    type: "confirm",
    confirmText: t("ok"),
    cancelText: t("cancel"),
  });
  if (!go || !dpPadModeActive || dpBanks[i] !== target) return;
  dpBanks.splice(i, 1);
  dpBanks.forEach((bank, index) => { bank.name = bankName(index); });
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
  dpCommitSeqEdit();
  renderDpBankList();
  dpUpdateLoopUI();
}

function renderDpBankList() {
  if (!bankListEl) return;
  document.getElementById("songSeek")?.remove();
  bankListEl.querySelector(".song-rail")?._resize?.disconnect();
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
      if (dpPickingSlot !== -1) dpSetSeqBank(dpPickingSlot, i);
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
  const scroll = seqSlotsEl.scrollLeft;
  seqSlotsEl.querySelector(".song-rail")?._resize?.disconnect();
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
  alignHardwareBanks();
  seqSlotsEl.scrollLeft = scroll;
  lastDpHighlightSlot = -1; // DOM 重建，下次重新评估呼吸高亮
  if (dpPlayArrangement) dpUpdateSeqSlotHighlight(dpLastNote?.slot);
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

// 接龙编辑后丢弃旧预排音符，继续原位置；工作区录制的时钟不受影响。
function dpSyncArrangement() {
  if (dpPlayArrangement && !dpSeq.length) stop();
  if (dpPlayArrangement && isPlaying) {
    dpRestartPlayback(notesInQueue.find(note => note.time >= audioCtx.currentTime));
  } else buildDpArrangement();
}

function dpCommitSeqEdit(reveal = -1) {
  dpExitPicking();
  dpSyncArrangement();
  renderDpSeqSlots();
  if (reveal >= 0) dpRevealSlot(seqSlotsEl.children[reveal]);
  dpSaveToRhythmSilent();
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
  dpCommitSeqEdit(i === -2 ? dpSeq.length : i);
}

function dpAddSeqLoopSlot() {
  if (dpBanks.length === 0) { dpShowHint(t("dpSaveLoopNeed")); return; }
  dpEnterPicking(-2); // 拾取态：点 Loop → 追加为新槽
}

function dpAddSeqRestSlot() {
  dpSeq.push({ type: "rest", bars: 1, repeat: 1 });
  dpCommitSeqEdit(dpSeq.length);
}

function dpClearSeqSlot(i) {
  if (i < 0 || i >= dpSeq.length) return;
  dpSeq.splice(i, 1);
  dpCommitSeqEdit(i);
}

// 拖动重排接龙槽位顺序（把 from 槽移到 to 槽位置）
function dpMoveSeqSlot(from, to) {
  if (from === to || from < 0 || from >= dpSeq.length || to < 0 || to >= dpSeq.length) return;
  const [item] = dpSeq.splice(from, 1);
  dpSeq.splice(to, 0, item);
  dpCommitSeqEdit(to);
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
  if (val === null || !dpPadModeActive || dpSeq[i] !== slot) return;
  const n = parseInt(val, 10);
  if (Number.isNaN(n)) return;
  slot.repeat = Math.max(1, Math.min(MAX_SLOT_REPEAT, n));
  dpCommitSeqEdit(i);
}

// pad 版拾取态：高亮顶部 Loop 行为可拾
function dpEnterPicking(i) {
  // 保留同一个按钮，第二次点击才会产生原生 dblclick，长列表也不会跳回开头。
  seqSlotsEl.children[dpPickingSlot]?.classList.remove("pick-target");
  dpPickingSlot = i;
  seqSlotsEl.children[i]?.classList.add("pick-target");
  bankListEl.querySelectorAll(".bank-btn").forEach(b => b.classList.toggle("pickable", i !== -1));
}

function dpExitPicking() {
  dpEnterPicking(-1);
}

// 接龙播放时更新当前段对应槽位呼吸高亮
var lastDpHighlightSlot = -1;
function dpUpdateSeqSlotHighlight(slotIdx = -1) {
  if (slotIdx === lastDpHighlightSlot) return;
  lastDpHighlightSlot = slotIdx;
  if (!seqSlotsEl) return;
  seqSlotsEl.querySelector(".playing-current")?.classList.remove("playing-current");
  const slot = seqSlotsEl.children[slotIdx];
  if (!slot?.classList.contains("seq-slot")) return;
  slot.classList.add("playing-current");
  if (!_circleDragState && dpPickingSlot < 0) dpRevealSlot(slot);
}

function dpRevealSlot(slot) {
  if (slot && seqSlotsEl.clientWidth && seqSlotsEl.scrollWidth > seqSlotsEl.clientWidth) {
    const left = slot.offsetLeft;
    const right = left + slot.offsetWidth;
    if (left < seqSlotsEl.scrollLeft) seqSlotsEl.scrollLeft = left;
    else if (right > seqSlotsEl.scrollLeft + seqSlotsEl.clientWidth) seqSlotsEl.scrollLeft = right - seqSlotsEl.clientWidth;
  }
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
    cur.repeat = Math.min(999, cur.repeat + 1);
  } else {
    sequence[i] = { bank, repeat: 1 };
    if (cur && editingSlot === cur) setBank(bank, sequence[i]);
  }
  buildPlayOrder();
  renderSeqSlots();
  autoSaveCustomRhythm();
}

// 播放中更新序列槽位的呼吸高亮：当前 playSlotIdx 对应槽位加 .playing-current
let lastHighlightSlot = -1;
function updateSeqSlotHighlight() {
  updateSongPosition();
  const entry = seqPlayArrangement ? soundingBar?.entry ?? playOrder[playSlotIdx] : null;
  const slotIdx = entry ? entry.slotIdx : -1;
  if (slotIdx === lastHighlightSlot) return;
  lastHighlightSlot = slotIdx;
  const container = document.getElementById("seqSlots");
  if (!container) return;
  container.querySelectorAll(".seq-slot").forEach((el) => {
    el.classList.toggle("playing-current", Number(el.dataset.slot) === slotIdx && slotIdx >= 0);
    if (el.classList.contains("playing-current")) revealSongKey(el);
  });
}

function clearSlot(i) {
  if (i < 0 || i >= sequence.length) return;
  if (editingSlot && editingSlot === sequence[i]) setBank(currentBank);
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
    message: t("songRepeat"),
    type: "prompt",
    defaultValue: String(slot.repeat),
    confirmText: t("ok"),
    cancelText: t("cancel"),
  });
  if (val === null) return;
  const n = parseInt(val, 10);
  if (Number.isNaN(n)) return;
  slot.repeat = Math.max(1, Math.min(999, n));
  buildPlayOrder();
  renderSeqSlots();
  autoSaveCustomRhythm();
}

function addBank() {
  ensureBankCount(bankCount + 1);
  buildPlayOrder();
  renderBankList();
  setBank(bankCount - 1);
  autoSaveCustomRhythm();
}

function addSlot() {
  sequence.push(null);
  enterPicking(sequence.length - 1);
  autoSaveCustomRhythm();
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

// The metronome has its own cursor. The shared transport owns its timer and RAF.
const metro = {
  viewVersion:0, active:false, meter:"4/4", division:1, levels:[2,1,1,1],
  cursor:0, next:0, queue:[], last:null, taps:[], output:null
};
const metroEl = id => document.getElementById("metro"+id);
function metroOptions(id, choices, selected, apply) {
  const group=metroEl(id);
  for(const choice of choices){
    const button=document.createElement("button");
    button.type="button";
    button.className="chip";
    button.textContent=typeof choice==="number" ? "×"+choice : choice;
    const select=on=>{
      button.classList.toggle("active",on);
      button.setAttribute("aria-pressed",String(on));
    };
    select(choice===selected);
    button.onclick=()=>{
      if(button.classList.contains("active"))return;
      for(const item of group.children){
        item.classList.remove("active");
        item.setAttribute("aria-pressed","false");
      }
      select(true);
      apply(choice);
      renderMetroBeats();
      resetMetro();
      refreshSelectedCenters();
    };
    group.appendChild(button);
  }
}
function renderMetroBeats(){
  const row=metroEl("Beats");
  row.replaceChildren();
  metroEl("Meter").textContent=metro.meter;
  metroEl("Tempo").textContent=bpm;
  metro.levels.forEach((level,i)=>{
    const beat=document.createElement("button");
    beat.type="button";
    beat.textContent=i+1;
    const label=()=>{
      beat.dataset.level=metro.levels[i];
      beat.title=(i+1)+" · "+t(["metroRest","metroNormal","metroStrong"][metro.levels[i]]);
      beat.setAttribute("aria-label",beat.title);
    };
    label();
    beat.onclick=()=>{
      metro.levels[i]=(metro.levels[i]+2)%3;
      if (metro.active && isPlaying && metro.queue.some(event => event.beat === i)) rescheduleMetro();
      visualizer.refreshMeter();
      label();
    };
    row.appendChild(beat);
  });
}
// Only replace future ticks. The already sounding click keeps its natural tail.
// Scale the remaining fraction of this subdivision, not the end of the queue.
function rescheduleMetro(ratio = 1) {
  const now = audioCtx.currentTime;
  drawMetro(now);
  const first = metro.queue[0]?.time ?? metro.next;
  metro.cursor -= metro.queue.length;
  for (const tick of metro.queue) if (tick.source) stopSource(tick.source);
  metro.queue.length = 0;
  metro.next = now + Math.max(0, first - now) * ratio;
  if (ratio !== 1) {
    for (const tick of new Set([metro.last,metro.pulse])) {
      if (!tick) continue;
      tick.time = now - (now - tick.time) * ratio;
      tick.duration = 60 / bpm;
    }
  }
  scheduleMetro();
}

function resetMetro(){
  for (const tick of metro.queue) if (tick.source) stopSource(tick.source);
  if(metro.output){
    metro.output.disconnect();
    metro.output=null;
  }
  if (metro.active && isPlaying) visualizer.clear();
  metro.next=(audioCtx?.currentTime || 0)+.045;
  metro.cursor=0;
  metro.queue.length=0;
  metro.last=null;
  metro.pulse=null;
  visualizer.refreshMeter();
  metroEl("Beat").textContent="1";
  metroEl("Arm").removeAttribute("transform");
  for(const b of metroEl("Beats").children)b.classList.remove("now");
}
function scheduleMetro(){
  const now=audioCtx.currentTime;
  if(!metro.output){
    metro.output=audioCtx.createGain();
    metro.output.gain.value=volume;
    metro.output.connect(masterOut || audioCtx.destination);
  }
  if(metro.next<now)metro.next=now+.015;
  // BPM counts the displayed beats, including eighth notes in 6/8.
  const duration=60/bpm;
  while(metro.next<now+.1){
    const part=metro.cursor%metro.division;
    const ordinal=Math.floor(metro.cursor/metro.division);
    const beat=ordinal%metro.levels.length;
    const level=metro.levels[beat];
    const source=level ? dpClick(metro.next,!part && level===2,metro.output,part ? .36 : 1) : null;
    metro.queue.push({time:metro.next,beat,ordinal,duration,part,level,source});
    metro.cursor++;
    metro.next+=duration/metro.division;
  }
}
function drawMetro(now=audioCtx.currentTime){
  let changed=false;
  while(metro.queue.length && metro.queue[0].time<=now){
    changed=true;
    metro.pulse=metro.queue.shift();
    if(metro.pulse.part)continue;
    metro.last=metro.pulse;
    metroEl("Beat").textContent=metro.last.beat+1;
    [...metroEl("Beats").children].forEach((b,i)=>b.classList.toggle("now",i===metro.last.beat));
  }
  if(changed || (metro.last && !reducedMotion))visualizer.refreshMeter(!changed);
  if(metro.last && !reducedMotion){
    const {ordinal,time,duration}=metro.last;
    const fraction=Math.min(1,(now-time)/duration);
    const angle=-dial.limit*Math.cos(Math.PI*((ordinal%2)+fraction));
    metroEl("Arm").setAttribute("transform",dial.rotate(angle));
  }
}
// All dial coordinates are in the SVG viewBox. The needle tip follows this arc.
const dial={
  x:180,y:203,r:177,limit:45,
  rotate(angle){return "rotate("+angle+" "+this.x+" "+this.y+")"}
};
function initMetro(){
  const {x,y,r,limit}=dial;
  const theta=limit*Math.PI/180;
  const dx=r*Math.sin(theta), edge=y-r*Math.cos(theta);
  metroEl("Arc").setAttribute("d",["M",x-dx,edge,"A",r,r,0,0,1,x+dx,edge].join(" "));
  metroEl("Tip").setAttribute("cy",y-r);
  for(let i=-30;i<=30;i++){
    const tick=document.createElementNS("http://www.w3.org/2000/svg","path");
    tick.setAttribute("d","M"+x+" "+(y-r-13)+"v"+(i%5 ? 5 : 13));
    tick.setAttribute("stroke","currentColor");
    tick.setAttribute("opacity",i%5 ? ".35" : "1");
    tick.setAttribute("transform",dial.rotate(i*limit/30));
    metroEl("Ticks").appendChild(tick);
  }
  metroOptions("Sigs",["2/4","3/4","4/4","5/4","6/8","7/8","9/8","12/8"],metro.meter,value=>{
    metro.meter=value;
    const count=parseInt(value,10);
    metro.levels=Array.from({length:count},(_,i)=>i===0 || (count%3===0 && value.endsWith("/8") && i%3===0) ? 2 : 1);
  });
  metroOptions("Divs",[1,2,3,4],metro.division,value=>metro.division=value);
  metroEl("Tap").onclick=()=>{
    const now=performance.now();
    const times=metro.taps;
    if(now-times[times.length-1]>1800)times.length=0;
    times.push(now);
    if(times.length>6)times.shift();
    if(times.length>1)setBpm(60000*(times.length-1)/(now-times[0]));
  };
  renderMetroBeats();
}
function switchView(mode){
  const entering=mode==="metro";
  if (entering === metro.active && (mode==="pad") === !!dpPadModeActive) return;
  if (_circleDragState) _circleDragCleanup(_circleDragState);
  metro.viewVersion++;
  if (isPlaying || dpLoopRecording || activeSources.size) stop();
  seqPlayArrangement = dpPlayArrangement = false;
  dpPickingSlot = pickingSlot = -1;
  closeChannelMorph();
  closeClearConfirm();
  clearBtn.disabled = mode !== "seq";
  for (const id of ["channelDial","gainDial"]) document.getElementById(id).disabled = entering;
  if(entering!==metro.active){
    metro.active=entering;
    visualizer.setMeter(entering ? metro : null);
    appEl.classList.toggle("metro-active",entering);
    metro.taps.length=0;
    resetMetro();
  }
  setPadWorkspace(mode==="pad");
  modeSwitchEl.querySelectorAll(".mode-btn").forEach(btn=>{
    const on=btn.dataset.mode===mode;
    btn.classList.toggle("active",on);
    btn.setAttribute("aria-selected",String(on));
  });
  if(entering)renderMetroBeats();
  refreshRevealEls();
  refreshSelectedCenters();
  scheduleRevealUpdate();
  updateAppHeight();
}
initMetro();

initUserSampleManager();
loadCustomPatterns();
loadDpRhythms();
renderRhythmChips();
updateRhythmActions();
renderSampleChips();

buildSequencer();
buildTrackVolumes();
buildBeatMarkers();
setupTimeSignature();
updatePlayhead(currentStep);
applyPatternAllBanks(currentRhythm);
syncDomToBank();
setVolume(volume);
setBpm(bpm);
updateAppHeight();

const saveRhythmBtn = document.getElementById("saveRhythmBtn");
const renameRhythmBtn = document.getElementById("renameRhythmBtn");
const deleteRhythmBtn = document.getElementById("deleteRhythmBtn");

if (saveRhythmBtn) {
  saveRhythmBtn.addEventListener("click", async () => {
    if (dpPadModeActive || metro.active) return;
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
    if (dpPadModeActive || metro.active || !isCustomRhythm(currentRhythm)) return;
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
    if (dpPadModeActive || metro.active || !isCustomRhythm(currentRhythm)) return;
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
var dpLoopLayers = []; // 已完成录制的 loop 层：{ grid: 8×N, length, offset }
var dpLoopRecording = false;
var dpLoopCurrent = null; // 正在录制的 loop 层（点击 loop 预备，首次敲击才初始化）
// 打击模式 loop 双模型：free=自由录制（敲多长算多长）；locked=固定长度（录制时循环常驻）
var dpLoopMode = "free";
var dpLoopBars = 2; // 本次录制层的小节数（1-8，可为任意正整数）
var dpLastNote = null; // 已出声的最后一步；与尚未播放的 notesInQueue 一起用于吸附
var dpNextTick = 0; // 下一次调度的绝对步号，主循环回绕时仍递增
var dpLoopRecordStartStep = 0; // 本层在主循环中的起始步
var dpLoopRecordStartTick = 0; // 该起始步在这一遍的绝对步号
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
let dpHitTimeouts = Array(DP_COUNT).fill(null);
let dpMenu = null;
let dpEditing = null; // { index, mode: "move" | "resize", corner }
const dpTouches = new Map();
let dpEditBar = null;
let dpKeymapModal = null;
let dpKeymapRows = [];
let dpListeningKey = -1;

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
        new Set(arr).size === DP_COUNT &&
        arr.every(k => typeof k === "string" && k.length === 1 && !["l","m"," "].includes(k))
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
      x: 1 + col * 25,
      y: 1.5 + row * 50.5,
      w: 23,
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
          pads: data.pads.map(p => {
            const w = clampNum(Number(p.w) || 20, 8, 100);
            const h = clampNum(Number(p.h) || 20, 15, 100);
            return {x:clampNum(Number(p.x) || 0, 0, 100-w),
              y:clampNum(Number(p.y) || 0, 0, 100-h), w, h};
          }),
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
  scheduleRevealPositionRefresh();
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

function dpSnapshotPads() {
  return {channels: {...dpChannelsByKit[currentKit]}, layers: [...dpPadLayers]};
}

function dpRestorePads(saved) {
  const channels = dpChannelsByKit[currentKit] = {};
  const available = new Set(getAllChannelsForKit(kits[currentKit]).map(ch => ch.key));
  dpPadLayers = DP_PAD_ROWS.map((row, i) => {
    const key = saved?.channels?.[row];
    if (available.has(key)) channels[row] = key;
    return clampNum(Math.trunc(saved?.layers?.[i]) || 1, 1, getMaxLayer(row));
  });
  dpRefreshPads();
  if (audioCtx) loadSamples();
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
      `${channelDisplayName(channel)} — ${t("keyMapPad", { n: i + 1 })} (${(dpKeyMap[i] || "·").toUpperCase()}) · ${t("dpLayer")} ${layer}/${maxLayer}`
    );
  });
  if (dpEditing) dpRenderEditLayers();
}

/* ---------- pad 事件：桌面点击/右键，iPad 触摸（点按/长按/拖动/缩放） ---------- */
function dpBindPadEvents(el, i) {
  el.addEventListener("click", () => {
    if (!dpPadModeActive) return;
    if (dpEditing) dpStartEdit(i);
    else dpHitPad(i);
  });
  el.addEventListener("contextmenu", e => {
    e.preventDefault();
    if (!pointerCoarse) dpOpenMenu(i, { x:e.clientX, y:e.clientY });
  });
  if (!pointerCoarse) return;

  // Prevent the compatibility click. A separate entry per finger lets chords,
  // rolls and cancelled touches finish independently, even on the same pad.
  function listen(name, fn) {
    el.addEventListener(name, event => {
      if (event.cancelable) event.preventDefault();
      for (const finger of event.changedTouches) {
        if (el.contains(finger.target)) fn(finger);
      }
    }, {passive:false});
  }
  listen("touchstart", finger => {
    if (!dpPadModeActive || dpListeningKey >= 0) return;
    if (dpEditing && dpTouches.size) return;
    const touch = {index:i, x:finger.clientX, y:finger.clientY};
    dpTouches.set(finger.identifier, touch);
    if (dpEditing) {
      if (dpEditing.index !== i) dpStartEdit(i);
      const handle = finger.target.closest(".dp-handle");
      dpEditing.mode = handle ? "resize" : "move";
      dpEditing.corner = handle?.dataset.corner;
      touch.edit = true;
    } else if (dpLoopRecording || dpAccentMode || isPlaying) {
      // During performance, quantize on contact, independent of hold duration.
      touch.played = true;
      dpHitPad(i);
    } else if (dpTouches.size > 1) {
      dpTouches.forEach(other => clearTimeout(other.timer));
    } else {
      touch.timer = setTimeout(() => {
        if (dpTouches.get(finger.identifier) !== touch || !dpPadModeActive) return;
        touch.edit = true;
        dpStartEdit(i);
      }, DP_LONG_PRESS_MS);
    }
  });
  listen("touchmove", finger => {
    const touch = dpTouches.get(finger.identifier);
    if (!touch || touch.played) return;
    const dx = finger.clientX - touch.x;
    const dy = finger.clientY - touch.y;
    if (touch.edit && dpEditing?.index === i) {
      dpDragPad(i, dx, dy);
      touch.x = finger.clientX;
      touch.y = finger.clientY;
    } else if (Math.hypot(dx, dy) > 12) {
      touch.moved = true;
      clearTimeout(touch.timer);
    }
  });
  function finish(finger, cancelled) {
    const touch = dpTouches.get(finger.identifier);
    if (!touch) return;
    clearTimeout(touch.timer);
    dpTouches.delete(finger.identifier);
    if (touch.edit) {
      el.classList.remove("dragging");
      dpSaveLayout();
    } else if (!cancelled && !touch.moved && !touch.played && !dpEditing) {
      dpHitPad(i);
    }
  }
  listen("touchend", finger => finish(finger, false));
  listen("touchcancel", finger => finish(finger, true));
}

function dpCancelTouches() {
  dpTouches.forEach(touch => clearTimeout(touch.timer));
  dpTouches.clear();
}
window.addEventListener("blur", dpCancelTouches);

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
  dpCancelTouches();
  closeDpMenu();
  dpEditing = null;
  dpPadEls.forEach((el) => el.classList.remove("editing", "dragging"));
  dpShowEditBar(false);
  if (dpStageEl) dpStageEl.classList.remove("edit-mode");
  dpSaveLayout();
}

function dpDragPad(i, dx, dy) {
  const rect = dpStageEl.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const scale = pointerRectScale(dpStageEl);
  const width = rect.width * scale;
  const height = rect.height * scale;
  dx = dx * 100 / width;
  dy = dy * 100 / height;
  dpPadEls[i].classList.add("dragging");
  const pad = dpLayout.pads[i];
  if (dpEditing.mode === "move") {
    pad.x = clampNum(pad.x + dx, 0, 100 - pad.w);
    pad.y = clampNum(pad.y + dy, 0, 100 - pad.h);
  } else {
    // Relative deltas keep the opposite corner still even when the fingertip
    // lands near the edge of the handle rather than at its center.
    const corner = dpEditing.corner;
    const minW = Math.max(8, DP_MIN_SIZE_PX * 100 / width);
    const minH = Math.max(15, DP_MIN_SIZE_PX * 100 / height);
    if (corner.includes("w")) {
      const right = pad.x + pad.w;
      pad.x = clampNum(pad.x + dx, 0, right - minW);
      pad.w = right - pad.x;
    } else pad.w = Math.min(100 - pad.x, Math.max(minW, pad.w + dx));
    if (corner.includes("n")) {
      const bottom = pad.y + pad.h;
      pad.y = clampNum(pad.y + dy, 0, bottom - minH);
      pad.h = bottom - pad.y;
    } else pad.h = Math.min(100 - pad.y, Math.max(minH, pad.h + dy));
  }
  dpApplyLayout();
}

function dpShowEditBar(show) {
  if (!dpEditBar) return;
  dpEditBar.hidden = !show;
  dpEditBar.classList.toggle("on", show);
  if (show) dpRenderEditLayers();
}

function dpRenderEditLayers() {
  const i = dpEditing.index;
  const row = DP_PAD_ROWS[i];
  const count = getMaxLayer(row);
  const buttons = dpEditBar.querySelector(".dp-edit-layers");
  buttons.replaceChildren();
  const label = document.createElement("span");
  label.textContent = t("dpLayer");
  buttons.append(label);
  for (let layer = 1; layer <= count; layer++) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = layer;
    button.setAttribute("aria-label", t("dpLayer") + " " + layer);
    button.setAttribute("aria-pressed", String(layer === Math.min(count, dpPadLayers[i])));
    button.addEventListener("click", () => {
      dpPadLayers[i] = layer;
      dpRefreshPads();
      buttons.children[layer].focus({preventScroll:true});
    });
    buttons.append(button);
  }
}

function dpBuildEditBar() {
  if (!dpStageEl || dpEditBar || !pointerCoarse) return;
  const bar = document.createElement("div");
  bar.className = "dp-edit-bar";
  bar.hidden = true;
  function action(key, onClick) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.i18n = key;
    btn.textContent = t(key);
    btn.addEventListener("click", onClick);
    bar.append(btn);
    return btn;
  }
  const hint = document.createElement("span");
  hint.className = "dp-edit-hint";
  hint.dataset.i18n = "dpEditHint";
  hint.textContent = t("dpEditHint");
  bar.append(hint);
  action("dpChannel", () => dpOpenMenu(dpEditing.index, null, true));
  const layers = document.createElement("div");
  layers.className = "dp-edit-layers";
  bar.append(layers);
  action("dpResetLayout", async () => {
    const reset = await openDialogModal({
      title:t("dpResetLayout"), message:t("dpResetConfirm"), type:"confirm",
      confirmText:t("dpResetLayout"), cancelText:t("cancel"),
    });
    if (!reset || !dpEditing) return;
    dpLayout = dpDefaultLayout();
    dpApplyLayout();
    dpSaveLayout();
  });
  action("dpDone", cancelDpEdit).className = "primary";
  dpStageEl.before(bar);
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

  if (!fromBar && maxLayer > 1) {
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
    if (dpMenu !== menu) return;
    document.addEventListener("click", dpOutsideMenuClick);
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
  document.removeEventListener("click", dpOutsideMenuClick);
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
  if (dpListeningKey < 0 || e.repeat || e.isComposing || e.metaKey || e.ctrlKey || e.altKey) return;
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
  if (conflictIdx >= 0 || key === "l" || key === "m") {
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
  if (!el || !dpPadModeActive) return;
  if (dpEditing && dpEditing.index === i) return;
  // 在输入事件中取样，不等解码结束才读层级、通道或录制状态。
  const rowIdx = DP_PAD_ROWS[i];
  const channel = getActiveChannel(rowIdx);
  const layer = Math.max(1, Math.min(dpPadLayers[i], getMaxLayer(rowIdx)));
  if (dpAccentMode) dpApplyAccentAt(rowIdx, channel.key, layer);
  else {
    dpRecordHitToGrid(rowIdx, layer, channel.key);
    dpMonitorHit(rowIdx, layer, channel);
  }
  if (document.documentElement.dataset.theme === "real" && dialTrack !== rowIdx) selectDialTrack(rowIdx);
  dpFlashPad(el, i);
}

async function dpMonitorHit(rowIdx, layer, channel) {
  const view = metro.viewVersion, kit = currentKit, request = transportVersion;
  const current = () => dpPadModeActive && view === metro.viewVersion && kit === currentKit && request === transportVersion;
  try {
    if (audioCtx?.state !== "running" || !sampleBuffers[channel.key]?.[layer - 1]) {
      await ensureAudio();
      if (!current()) return;
      if (!sampleBuffers[channel.key]?.[layer - 1]) await loadChannelBuffers(channel);
    }
  } catch (error) {
    if (current()) dpShowHint(t("offlineAudioMissing"));
    return;
  }
  if (current()) playInstrument(instruments[rowIdx], null, layer, channel.key);
}

function dpFlashPad(el, i) {
  // 按压 + 变白 + 描边光晕 + aura 扩散（重新触发时重置动画）
  if (!reducedMotion && el.classList.contains("hit") && el.getAnimations) {
    for (const animation of el.getAnimations({ subtree: true })) {
      if (["dp-pad-bounce", "dp-aura-burst", "dp-flash-burst"].includes(animation.animationName)) {
        animation.currentTime = 0;
        animation.play();
      }
    }
  }
  el.classList.add("hit");
  if (dpHitTimeouts[i]) clearTimeout(dpHitTimeouts[i]);
  dpHitTimeouts[i] = setTimeout(() => {
    el.classList.remove("hit");
    if (lightingScheme === "aura") {
      schedulePadRefresh();
    }
  }, 450);

  if (lightingScheme === "aura") {
    schedulePadRefresh();
  }
  if (navigator.vibrate) {
    try { navigator.vibrate(10); } catch (e) {}
  }
}

// 在已经响过的最后一步与已调度的下一步之间吸附。调速或前瞻跨越循环
// 终点时仍使用真实的 Web Audio 时刻，不能拿调度器正在排的 step 当作可闻步。
function dpNearestStep() {
  if (!isPlaying || !audioCtx) return null;
  const now = audioCtx.currentTime;
  let nearest = dpLastNote;
  for (const note of notesInQueue) {
    if (!nearest || Math.abs(note.time - now) <= Math.abs(nearest.time - now)) nearest = note;
    if (note.time >= now) break;
  }
  return nearest;
}

function dpFixedLen() {
  return Math.max(STEPS, (Math.floor(dpLoopBars) || 1) * STEPS);
}

// locked 数拍用的轻量 click：短促方波，强拍音高/音量略高；走 masterOut。
function dpClick(when, strong, output = null, scale = 1) {
  if (!audioCtx || (!output && volume <= 0)) return;
  try {
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = "square";
    osc.frequency.value = strong ? 1500 : 900;
    const t0 = Math.max(when, audioCtx.currentTime);
    const peak = (strong ? 0.16 : 0.09) * scale * (output ? 1 : volume);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + 0.001);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.05);
    osc.connect(g);
    g.connect(output || masterOut || audioCtx.destination);
    if (!output) {
      activeSources.add(osc);
      osc.onended = () => { activeSources.delete(osc); osc.disconnect(); };
    }
    osc.start(t0);
    osc.stop(t0 + 0.06);
    return osc;
  } catch (e) {}
}

// locked 录第一遍时的视觉拍子脉冲（与 click 同步）：闪一下 #dpBeatDot
function dpPulseBeatDot(strong) {
  const el = document.getElementById("dpBeatDot");
  if (!el || reducedMotion) return;
  el.classList.remove("beat", "beat-strong");
  el.classList.toggle("pulse-alt"); // Retrigger consecutive beats without a synchronous layout.
  el.classList.add(strong ? "beat-strong" : "beat");
}

// 面板拍号（1 2 3 4）显隐：打击模式下常驻（播放时当前拍高亮，空闲时整体淡显）
function dpRefreshBeatNumbers() {
  const el = dpBeatNumbersEl;
  if (!el) return;
  const show = dpPadModeActive;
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
      const label = bar + "/" + total;
      if (barEl.textContent !== label) barEl.textContent = label;
      barEl.classList.add("show");
    } else {
      barEl.classList.remove("show");
      if (barEl.textContent) barEl.textContent = "";
    }
  }
}

// 在 rowIdx 行、距 masterStep ±win 的圆形窗口内，找最近的“已有音符”格；命中返回 {li,pos}，否则 null
function dpAccentNearestNote(rowIdx, masterStep, win, channelKey, sampleLayer) {
  const L = dpPlayheadLoopLength();
  if (L <= 0 || !dpLoopLayers.length) return null;
  const ts = ((masterStep % L) + L) % L;
  for (let d = 0; d <= win; d++) {
    let best = null, bestScore = -1;
    const deltas = d === 0 ? [0] : [-d, d];
    for (const delta of deltas) {
      const m = (((ts + delta) % L) + L) % L;
      for (let li = 0; li < dpLoopLayers.length; li++) {
        const layer = dpLoopLayers[li];
        if (rowIdx < 0 || rowIdx >= layer.grid.length) continue;
        const off = layer.offset || 0, len = Math.max(1, layer.length || 0);
        if (m < off) continue;
        const pos = (m - off) % len;
        const value = layer.grid[rowIdx][pos];
        if (!value) continue;
        // 同一个垫、同一时刻可能录了两种乐器，优先匹配当前通道和层级。
        const score = (dpNoteChannel(layer, rowIdx, pos) === channelKey ? 2 : 0) + (value === sampleLayer ? 1 : 0);
        if (score > bestScore) { best = { li, pos }; bestScore = score; }
      }
    }
    if (best) return best;
  }
  return null;
}

// 重音叠录：按当前播放头时刻吸附到该 pad 行最近的已有音符，只叠加（置 1）不取消。
// 不新增音符层；命中才发声反馈，未命中仅提示。要求传输在跑且处于工作区（非接龙/非录制）。
function dpApplyAccentAt(rowIdx, channelKey, sampleLayer) {
  const L = dpPlayheadLoopLength();
  if (!audioCtx || !isPlaying || dpPlayArrangement || dpLoopRecording || L <= 0 || !dpLoopLayers.length) {
    dpShowHint(t("dpAccentNeedWorkspace"));
    return;
  }
  const tapStep = dpNearestStep()?.step ?? 0;
  const tgt = dpAccentNearestNote(rowIdx, tapStep, DP_ACCENT_SNAP_WIN, channelKey, sampleLayer);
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
  // 重音只改变增益，反馈声也使用目标音符的原通道和层级。
  playInstrument(instruments[rowIdx], null, layer.grid[rowIdx][tgt.pos], dpNoteChannel(layer, rowIdx, tgt.pos), undefined, true);
  dpSaveToRhythmSilent();
}

// 每次只量化当前输入。停播、调速、切换垫通道都不会重算之前的音符。
// 同一录制层同一格后击覆盖，独立录制层则可以在同一时刻发不同音色。
function dpRecordHitToGrid(row, layer, key) {
  if (!dpLoopRecording) return;
  const now = performance.now();
  const freeFirst = dpLoopMode === "free" && !dpLoopLayers.length;
  if (!dpLoopCurrent) {
    const source = dpLoopLayers[dpReRecordIdx];
    const length = source?.length || (dpLoopMode === "locked" ? dpFixedLen() : dpPlayheadLoopLength());
    dpLoopCurrent = {
      length,
      offset: dpLoopRecordStartStep,
      grid: dpEmptyGrid(length),
      accents: dpNewAccents(length),
      channels: instruments.map(() => ({})),
      startT: now,
    };
  }
  const cur = dpLoopCurrent;
  let step;
  if (freeFirst) {
    // 自由首遍从第一次命中计时，按整小节扩展，保留已写入的格子。
    step = Math.max(0, Math.round((now - cur.startT) * bpm / 15000));
    if (step >= cur.length) {
      const length = (Math.floor(step / STEPS) + 1) * STEPS;
      for (const grid of [cur.grid, cur.accents]) {
        for (const cells of grid) {
          cells.length = length;
          cells.fill(0, cur.length);
        }
      }
      cur.length = length;
    }
  } else {
    const note = dpNearestStep();
    // 新层比旧循环长时，穿过旧循环的第 0 步仍须接着写到下一小节。
    const extendsLoop = cur.offset + cur.length > dpPlayheadLoopLength();
    const local = !note ? 0 : extendsLoop ? note.tick - dpLoopRecordStartTick : note.step - cur.offset;
    step = ((local % cur.length) + cur.length) % cur.length;
  }
  cur.grid[row][step] = layer;
  cur.channels[row][step] = key;
}

// 重录、撤销或删除某层时，撤回该层已提前排入音频图的音符。其余层不受影响。
function dpCancelLayer(layer) {
  for (const note of notesInQueue) {
    if (!note.hits) continue;
    note.hits = note.hits.filter(hit => {
      if (hit.layer !== layer) return true;
      stopSource(hit.source);
      return false;
    });
  }
}

/* ---------- 播放闪烁（loop 自动播放：只闪 pad 上的小圆点） ---------- */
function dpUpdateSoundingPads(step) {
  if (!dpPadModeActive) return;
  // 读取真正发声的那一步，避免接龙休止、带 offset 的层或重录静音层误闪。
  const hits = dpLastNote?.step === step ? dpLastNote.hits : [];
  const soundingRows = new Set(hits.map(hit => hit.row));

  // 播放时只让 pad 上的层级小圆点闪动，不给整个 pad 加效果
  dpPadEls.forEach((el, i) => {
    const on = soundingRows.has(DP_PAD_ROWS[i]);
    // 连续两步同一行发声时切换动画名，避免 offsetWidth 同步布局。
    if (on) el.classList.toggle("dot-alt");
    el.classList.toggle("sounding", on);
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
// seq-scroll 内容宽度包含 seq-grid，所以用 scrollWidth 而非固定计算值。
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
    const bars = arrangements[currentRhythm]?.length || 1;
    dpLoopMarker = Math.max(bars * STEPS - 1, maxStep); // 至少一整小节，保证循环拍感完整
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
  if (dpLoopRecording) stop();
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
  if (Object.hasOwn(dpRhythms, trimmed) && trimmed !== dpCurrentRhythm) {
    const overwrite = await openDialogModal({
      title:t("dpSaveRhythm"), message:t("overwriteConfirm"), type:"confirm",
      confirmText:t("save"), cancelText:t("cancel"),
    });
    if (!overwrite) return;
  }
  const original = dpCurrentRhythm;
  const source = trimmed !== original ? original : undefined;
  const snapshot = { ...dpSnapshotRhythm(), createdAt: Date.now() };
  return withRhythmLock(DP_RHYTHM_STORAGE_KEY, () => {
    const next = { ...dpRhythms, [trimmed]:snapshot };
    if (!saveDpRhythmsToStorage(next, source)) return;
    dpRhythms = next;
    if (dpCurrentRhythm === original) dpCurrentRhythm = trimmed;
    renderRhythmChips();
    if (dpPadModeActive) selectDpRhythmChip(dpCurrentRhythm);
  });
}

function dpSnapshotRhythm() {
  return {
    layers: dpCloneLayers(dpLoopLayers),
    banks: dpSerializeBanks(),
    seq: dpSerializeSeq(),
    pads: dpSnapshotPads(),
    bpm,
    kit: currentKit,
    mode: dpLoopMode,
    bars: dpLoopBars,
  };
}

function dpLoadRhythm(name) {
  const rhythm = dpRhythms[name];
  if (!rhythm || !dpPadModeActive) return;
  cancelDpEdit();
  stop();
  dpCurrentRhythm = name;
  dpLoopLayers = dpCloneLayers(rhythm.layers);
  dpRestoreBanksSeq(rhythm);
  dpLoopMode = rhythm.mode === "locked" ? "locked" : "free";
  if (Number.isInteger(rhythm.bars) && rhythm.bars >= 1 && rhythm.bars <= 8) dpLoopBars = rhythm.bars;
  if (Number.isFinite(rhythm.bpm)) setBpm(rhythm.bpm);
  if (rhythm.kit && rhythm.kit !== currentKit) setKit(rhythm.kit);
  dpRestorePads(rhythm.pads);
  selectDpRhythmChip(name);
  renderDpBankList();
  renderDpSeqSlots();
  dpUpdateLoopUI();
}

// banks 序列化：去 grid 之外的冗余（保留 grid/length/offset），每层不带 rawHits
function dpSerializeBanks() {
  return dpBanks.map((bk) => ({
    name: bk.name,
    length: bk.length || dpLayersLength(bk.layers),
    layers: dpCloneLayers(bk.layers),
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
  dpRhythms[dpCurrentRhythm] = { ...dpRhythms[dpCurrentRhythm], ...dpSnapshotRhythm() };
  return withRhythmLock(DP_RHYTHM_STORAGE_KEY, () => saveDpRhythmsToStorage());
}
// 从节奏对象还原 dpBanks/dpSeq（旧数据无 banks/seq → 空数组，向后兼容）
function dpRestoreBanksSeq(r) {
  dpBanks = (r && Array.isArray(r.banks)) ? r.banks.map((bk, i) => {
    const layers = dpCloneLayers(bk?.layers);
    return { name: bk?.name || bankName(i), length: dpLayersLength(layers), layers };
  }) : [];
  dpSeq = (r && Array.isArray(r.seq)) ? r.seq.filter((s) => s && (s.type === "bank" ? (s.bank >= 0 && s.bank < dpBanks.length) : s.type === "rest")).map((s) => {
    if (s.type === "bank") return { type: "bank", bank: s.bank, repeat: Math.max(1, s.repeat | 0) };
    return { type: "rest", bars: Math.max(1, s.bars | 0), repeat: Math.max(1, s.repeat | 0) };
  }) : [];
  dpEditingBank = -1;
  dpSelectedBank = -1;
  dpReRecordIdx = -1;
  dpPickingSlot = -1;
  buildDpArrangement();
}

/* ---------- Loop：分层叠加录制 ---------- */
// Loop 与 L 共用。先进入录制态再起播，允许空白的自由首遍；首次打击才建层。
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
  if (dpPlayArrangement) stop();
  dpAccentMode = false;
  dpLoopRecording = true;
  dpLoopCurrent = null;
  const note = dpNearestStep();
  const source = dpLoopLayers[dpReRecordIdx];
  const barStart = note && dpLoopLayers.length && dpLoopMode === "locked"
    ? Math.floor(note.step / STEPS) * STEPS : 0;
  dpLoopRecordStartStep = source ? source.offset || 0 : barStart;
  dpLoopRecordStartTick = (note ? note.tick - note.step : 0) + dpLoopRecordStartStep;
  if (source) dpCancelLayer(source);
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
    delete dpLoopCurrent.startT;
    if (dpReRecordIdx >= 0 && dpReRecordIdx < dpLoopLayers.length) {
      dpLoopLayers[dpReRecordIdx] = dpLoopCurrent;
    } else {
      dpLoopLayers.push(dpLoopCurrent);
    }
  }
  dpLoopCurrent = null;
  dpLoopRecording = false;
  dpReRecordIdx = -1;
  dpUpdateLoopUI();
  if (lightingScheme === "aura") {
    refreshSelectedCenters();
    scheduleRevealUpdate();
  }
}

function dpToggleLoopRecord() {
  if (dpLoopRecording) {
    stop();
    return;
  }
  dpStartLoopRecord();
  if (dpLoopRecording && !isPlaying) return start();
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
  if (dpLoopRecording) stop();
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
  dpDeleteLayer(dpLoopLayers.length - 1);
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
  dpCancelLayer(dpLoopLayers[k]);
  dpLoopLayers.splice(k, 1);
  if (!dpLoopLayers.length && !dpPlayArrangement) stop();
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

// 预备录制时的提示：引导先在传输区设好 BPM 再录制
let dpHintTimer = null;
function dpShowHint(text) {
  const hint = document.getElementById("dpLoopHint");
  if (!hint) return;
  hint.textContent = text;
  hint.classList.toggle("show", !!text);
  clearTimeout(dpHintTimer);
  if (!text) return;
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

function dpClearLoops(savedBank = false) {
  dpLoopLayers = [];
  dpLoopCurrent = null;
  dpLoopRecording = false;
  if (!dpPlayArrangement) stop();
  dpAccentMode = false;
  dpEditingBank = -1;
  dpSelectedBank = -1;
  dpReRecordIdx = -1;
  dpUpdateLoopUI();
  if (dpPadModeActive) {
    renderDpBankList();
    if (savedBank) dpSaveToRhythmSilent();
    else {
      // 清空的是工作区。保留已命名的节奏，避免后续接龙编辑把空稿写回。
      dpCurrentRhythm = null;
      selectDpRhythmChip(null);
    }
  }
}

/* ---------- 打击节奏持久化与加载 ---------- */
function loadDpRhythms() {
  dpRhythms = loadRhythmLibrary(DP_RHYTHM_STORAGE_KEY);
}
function saveDpRhythmsToStorage(next = dpRhythms, copyFrom) {
  const error = writeRhythmLibrary(DP_RHYTHM_STORAGE_KEY, next, copyFrom);
  if (error) dpShowHint(t(error === "rhythmConflict" ? error : "dpSaveTemporary"));
  return error !== "rhythmConflict";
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
    if (Number.isInteger(p?.bars) && p.bars >= 1 && p.bars <= 8) dpLoopBars = p.bars;
  } catch (e) {}
}
function selectDpRhythmChip(name) {
  if (name) showRhythmGroup("pads");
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
// Keep both drafts in memory. Only choosing a saved rhythm replaces a draft.
const modeMix = {};
function dpSetMode(active) {
  switchView(active ? "pad" : "seq");
}

function setPadWorkspace(active) {
  if (dpPadModeActive === active) return;
  const outgoing = dpPadModeActive ? "pad" : "seq";
  modeMix[outgoing] = {
    kit:currentKit, bpm, dialTrack,
    gain:[...trackVolumes], muted:[...mutedTracks], solo:[...soloTracks],
  };
  const mix = modeMix[active ? "pad" : "seq"];
  dpPadModeActive = active;
  appEl.classList.toggle("pad-mode-active", active);
  trackVolumes.forEach((_, row) => {
    trackVolumes[row] = mix?.gain[row] ?? 0.8;
    mutedTracks[row] = mix?.muted[row] ?? false;
    soloTracks[row] = mix?.solo[row] ?? false;
  });
  if (mix) setBpm(mix.bpm);
  if (mix && mix.kit !== currentKit) {
    setKit(mix.kit);
  } else if (audioCtx) {
    // The same kit can have different assigned voices in the two workspaces.
    loadPromise = null;
    ensureAudio();
  }
  selectDialTrack(mix?.dialTrack ?? instruments.length - 1);
  const hint = document.getElementById("dpPadHint");
  hint.hidden = !active;
  hint.dataset.i18n = pointerCoarse ? "dpTouchHint" : "dpMouseHint";
  hint.textContent = t(hint.dataset.i18n);
  renderRhythmChips();
  updateRhythmActions();
  if (active) {
    dpRefreshPads();
    selectDpRhythmChip(dpCurrentRhythm);
  } else {
    dpCancelTouches();
    closeDpMenu();
    dpCloseLoopMenu();
    cancelDpEdit();
    dpCloseKeymap();
    dpShowHint("");
    dpAccentMode = false;
    dpPadEls.forEach(el => el.classList.remove("sounding", "hit"));
    syncDomToBank();
    buildTrackVolumes();
  }
  renderBankList();
  renderSeqSlots();
  dpUpdateLoopUI();
}

if (modeSwitchEl) {
  modeSwitchEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".mode-btn");
    if (!btn) return;
    switchView(btn.dataset.mode);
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
  if (dpPlayArrangement) { stop(); return; }
  buildDpArrangement();
  if (!dpArrOrder.length) { dpShowHint(t("dpArrangeEmpty")); return; }
  if (isPlaying || dpLoopRecording || dpAccentMode) stop(); // 从工作区切到接龙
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
  if (dpLoopRecording) stop(); // 提交本层并清理旧的前瞻调度，重音从新网格开始
  dpPlayArrangement = false;
  if (!isPlaying) start(); // 需听循环、拿 playhead 时刻
  dpAccentMode = true;
  dpUpdateLoopUI();
  dpShowHint(t("dpAccentArmed"));
}

if (dpAccentBtn) {
  dpAccentBtn.addEventListener("click", () => dpToggleAccentMode());
}

if (dpKeymapBtn) {
  dpKeymapBtn.addEventListener("click", () => dpOpenKeymap());
}

/* ---------- 键盘映射触发 ---------- */
function dpKeydown(e) {
  if (!dpPadModeActive || e.repeat) return;
  if (e.key === "Escape" && dpEditing && !dpMenu && dialogModal.hidden) {
    cancelDpEdit();
    return;
  }
  if (blocksTransportKey(e)) return;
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
  if (!idbPromise) idbPromise = idbOpen().catch(error => {
    idbPromise = null; // 浏览器权限或可用空间恢复后允许下一次重试
    throw error;
  });
  return idbPromise;
}
function idbPutBlob(id, blob) { return idbWriteValue(id, blob); }
function idbGetBlob(id) { return idbReadValue(id); }
function idbWriteValue(id, value) {
  return idb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(USER_SAMPLE_STORE, "readwrite");
        tx.objectStore(USER_SAMPLE_STORE).put(value, id);
        tx.oncomplete = () => resolve();
        tx.onabort = tx.onerror = () => reject(tx.error);
      })
  );
}
function idbReadValue(id) {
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
        tx.onabort = tx.onerror = () => reject(tx.error);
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
    return true;
  } catch { return false; }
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
  if (!smSession || smSession.busy) return;
  smSetBusy(true);
  try {
    await smImportFiles(Array.from(files || []));
  } finally {
    smSetBusy(false);
  }
}

async function smImportFiles(list) {
  const accepted = /\.(wav|mp3|ogg|m4a|aac|flac|mp4|aif|aiff)$/i;
  let added = 0, failed = 0;
  for (const file of list) {
    const ok = accepted.test(file.name) || (file.type && file.type.indexOf("audio/") === 0);
    if (!ok) continue;
    const id = "us" + (++userSampleCounter);
    try {
      await idbPutBlob(id, file);
    } catch {
      failed++;
      continue;
    }
    const entry = {
      id,
      name: file.name,
      size: file.size,
      rel: "user://" + sanitizeFilename(file.name),
      url: URL.createObjectURL(file),
      missing: false,
      folder: "",
    };
    added++;
    userSampleLib.push(entry);
    // 会话内新增：记录以便"恢复默认"时回滚
    if (smSession) smSession.addedSampleIds.push(id);
  }
  if (added) {
    persistUserSamples();
    syncUserSamplesToKits();
    renderKitEditor(smEditingKit());
    refreshUserSampleUI();
  }
  if (failed) setSmStatus(t("smStorageFailed"), true);
  else if (added) setSmStatus(t("smAdded"), false);
  else if (list.length) setSmStatus(t("smFileRejected"), true);
}

/* ---------- 试听 ---------- */
// 所有试听共用一个音源。取消后，迟到的解码与旧音源结束事件不能干扰下一次试听。
let smPreviewVersion = 0;

function stopSmPreview() {
  smPreviewVersion++;
  if (userPreviewSrc) {
    userPreviewSrc.onended = null;
    try { userPreviewSrc.stop(); } catch {}
    userPreviewSrc = null;
  }
  currentPreviewId = null;
  updateUserPreviewButtons();
}

async function previewAudioUrl(url, id = null) {
  stopSmPreview();
  if (!url) return;
  const version = smPreviewVersion;
  currentPreviewId = id;
  updateUserPreviewButtons();
  try {
    await ensureAudio();
    if (version !== smPreviewVersion) return;
    const buf = await decodeSample(url);
    if (version !== smPreviewVersion) return;
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.8, audioCtx.currentTime + 0.008);
    src.connect(g);
    g.connect(masterOut || audioCtx.destination);
    src.onended = () => {
      if (userPreviewSrc !== src) return;
      userPreviewSrc = null;
      currentPreviewId = null;
      updateUserPreviewButtons();
    };
    src.start();
    userPreviewSrc = src;
  } catch (e) {
    if (version !== smPreviewVersion) return;
    stopSmPreview();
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

function toggleUserPreview(entry, btn) {
  if (btn.dataset.active === "1") return stopSmPreview();
  if (entry.missing) {
    stopSmPreview();
    setSmStatus(t("smMissing"), true);
    return;
  }
  return previewAudioUrl(entry.url, entry.id);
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
function toggleBuiltinPreview(bItem, btn) {
  if (btn.dataset.active === "1") return stopSmPreview();
  return previewAudioUrl(bItem.url, bItem.url);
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

// 管理器右侧的编辑目标与主界面当前演奏的鼓组可以不同。
function smEditingKit() {
  return kits[smKitSelect?.value] || kits[currentKit];
}

// 内置采样条目：试听 + 分配（通道/层级），无重命名与删除
function buildBuiltinSampleItem(bItem) {
  const kit = smEditingKit();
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
      renderKitEditor(kit);
    }
  };

  chSel.addEventListener("change", () => {
    if (!kit) return;
    if (!chSel.value) {
      layerSel.hidden = true;
      if (unassignSampleFromKit(kit, bItem.url)) {
        saveKits();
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
  const kit = smEditingKit();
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
  renderUserChannels();
  refreshUserSampleUI();
  // 同步刷新鼓组编辑器（采样下拉与通道采样块）
  try {
    const k = smEditingKit();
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
  if (!smKitEditor || !kit) return;
  // 左侧下拉框读取当前通道和层级，切换、重命名、拖放等操作后同步刷新。
  renderUserSampleList();
  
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
        kitChannelAssignments[newName] = smDeepClone(kitChannelAssignments[oldName]);
      }
      if (dpChannelsByKit[oldName]) dpChannelsByKit[newName] = { ...dpChannelsByKit[oldName] };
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
    if (dpChannelsByKit[oldName]) {
      dpChannelsByKit[newName] = dpChannelsByKit[oldName];
      delete dpChannelsByKit[oldName];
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
    play.addEventListener("click", () => previewAudioUrl(url, ref));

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
  if (smKitSelect) smKitSelect.value = kitName;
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
  delete dpChannelsByKit[key];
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
  try {
    const k = smEditingKit();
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
  const busy = !!smSession?.busy;
  if (smSaveBtn) smSaveBtn.disabled = busy || !dirty;
  if (smRevertBtn) smRevertBtn.disabled = busy || !dirty;
  if (smBackBtn) smBackBtn.disabled = busy;
  if (fullscreenSampleManager) fullscreenSampleManager.inert = busy;
}

function smSetBusy(busy) {
  if (smSession) smSession.busy = busy;
  smUpdateSessionButtons();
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
    sampleCounter: userSampleCounter,
    channelCounter: userChannelCounter,
    assignments: smDeepClone(kitChannelAssignments),
    padChannels: smDeepClone(dpChannelsByKit),
    padLayers: [...dpPadLayers],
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
  if (currentPreviewId === id) stopSmPreview();
  if (smSession) {
    smSession.pendingDeletes.push({ id, url: url || "" });
    return Promise.resolve();
  }
  return idbDeleteBlob(id).catch(() => {});
}

// 每个 setItem 各自原子。第二份元数据写入失败时回退第一份，不删除任何旧音频。
function smWriteMetadata() {
  try {
    const previous = localStorage.getItem(KIT_STORAGE_KEY);
    if (!writeKitsNow()) return false;
    if (writeUserSamplesNow()) return true;
    if (previous === null) localStorage.removeItem(KIT_STORAGE_KEY);
    else localStorage.setItem(KIT_STORAGE_KEY, previous);
  } catch (e) {}
  return false;
}

// 确认两份元数据都写入后，才清理已不再引用的 Blob 并更新回滚基线。
async function saveSmSession() {
  if (!smSession || smSession.busy) return false;
  if (!smWriteMetadata()) {
    setSmStatus(t("smStorageFailed"), true);
    return false;
  }
  smSetBusy(true);
  try {
    for (const item of smSession.pendingDeletes) {
      try { await idbDeleteBlob(item.id); } catch (e) {}
      if (item.url) URL.revokeObjectURL(item.url);
    }
    startSmSession();
    setSmStatus(t("smSaved"), false);
    return true;
  } finally {
    smSetBusy(false);
  }
}

// 恢复默认：回到打开管理界面时的状态（新上传的采样也会被清除）
async function restoreSmSnapshot(opts = {}) {
  if (!smSession || smSession.busy) return;
  stopSmPreview();
  smSetBusy(true);
  try {
    await smApplySnapshot(opts);
  } finally {
    smSetBusy(false);
  }
}

async function smApplySnapshot(opts) {
  const sess = smSession;

  const addedIds = sess.addedSampleIds.slice();
  const addedSet = new Set(addedIds);
  for (const id of addedIds) {
    try { await idbDeleteBlob(id); } catch (e) {}
  }
  [...userSampleLib, ...sess.pendingDeletes].forEach((l) => {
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
  userSampleCounter = sess.sampleCounter;
  userChannelCounter = sess.channelCounter;
  kitChannelAssignments = smDeepClone(sess.assignments) || {};
  Object.keys(dpChannelsByKit).forEach(name => delete dpChannelsByKit[name]);
  Object.assign(dpChannelsByKit, smDeepClone(sess.padChannels));
  dpPadLayers = [...sess.padLayers];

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
  if (!fullscreenSampleManager || smSession) return;

  // 建立编辑会话快照：本次改动在点"保存"前不写入本地存储
  startSmSession();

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
  stopSmPreview();
  fullscreenSampleManager.hidden = true;
  if (appEl) appEl.hidden = false;
  document.removeEventListener("keydown", smKeydown);
  endSmSession();
  // 同步主界面的套件按钮（改名/新增/克隆/恢复默认后都生效）
  renderSampleChips();
  // 回到鼓机前，重载当前鼓组采样缓冲，让拖入的自定义层/改动即时生效
  try {
    const k = kits[currentKit];
    if (k && audioCtx) {
      sampleBuffers = Object.create(null);
      loadPromise = null;
      ensureAudio().catch(error => console.warn("Kit reload", error));
    }
  } catch (e) {}
  dpRefreshPads();
  syncDomToBank();
  buildTrackVolumes();
}

// 返回入口：有未保存改动时先询问"保存并返回"还是"直接退出"
async function requestCloseSampleManager() {
  if (!smSession || smSession.busy) return;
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
    if (await saveSmSession()) closeSampleManager();
  } else if (choice === false) {
    await restoreSmSnapshot({ silent: true });
    closeSampleManager();
  }
  // choice 为 null（弹窗不可用）时保持当前界面，不关闭
}

function smKeydown(e) {
  if (e.key === "Escape" && !e.defaultPrevented && (!dialogModal || dialogModal.hidden)) {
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
  if (sampleManagerBtn) sampleManagerBtn.disabled = true;
  userSamplesReadyPromise = loadUserSamples().finally(() => {
    if (sampleManagerBtn) sampleManagerBtn.disabled = false;
  });
}

