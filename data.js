/* Shared preset data: single source of truth for instruments, kits,
   patterns and bank configuration, consumed by the client (script.js). */
window.FOURFOUR_PRESETS = {
  STEPS: 16,
  BANKS: 4,
  MAX_BANKS: 8, // 用户可添加的最大 bank 组数（A..H）；BANKS 保留为旧数据/性能缓冲基准
  instruments: ["Perc", "Crash", "Ride", "Hi-Hat", "Rim", "Tom Hi", "Snare", "Kick"],
  kits: {
    Acoustic: {
      // 按单击前 200 ms 和两小节混音的 RMS 调平，保留各层差异与重音余量。
      masterGain: 1.04,
      layerGains: { Snare: [0.84] },
      channelGains: {
        Kick: 1.24,
        Snare: 2.15,
        "Tom Hi": 1.85,
        Rim: 1.3,
        "Hi-Hat": 4.0,
        Crash: 5.3,
        Ride: 4.8,
        Perc: 3.1,
      },
      labels: ["Sidestick", "Ride", "Crash", "Hi-Hat", "Rack Tom", "Floor Tom", "Snare", "Kick"],
      samples: {
        Kick: [
          "samples/Acoustic/20%20Inch%20Kick4.wav",
          "samples/Acoustic/20%20Inch%20Kick%20Dampened3.wav",
        ],
        Snare: [
          "samples/Acoustic/SLP%20Aluminium%20Snare3.wav",
          "samples/Acoustic/SLP%20Aluminium%20Tuned%20Down%20Snare3.wav",
          "samples/Acoustic/SLP%20Aluminium%20Tuned%20Up%20Snare3.wav",
        ],
        "Tom Hi": [
          "samples/Acoustic/Floor%20Tom%2016%20Inch4.wav",
        ],
        Rim: [
          "samples/Acoustic/Rack%20Tom2.wav",
        ],
        "Hi-Hat": [
          "samples/Acoustic/Prototype%20Dry%20Hihat%20Closed3.wav",
          "samples/Acoustic/Flat%20Hats%2014%20Inch%20Open5.wav",
          "samples/Acoustic/Flat%20Hats%2014%20Inch%20Half%20Open3.wav",
        ],
        Crash: [
          "samples/Acoustic/HHXtreme%20Crash%2019%20Inch4.wav",
        ],
        Ride: [
          "samples/Acoustic/Artisan%20Lite%20Ride%2022%20Inch3.wav",
        ],
        Perc: [
          "samples/Acoustic/Birch%20Snare%2012%20Inch%20Sidestick3.wav",
          "samples/Acoustic/Radioking%20Snare%20Sidestick3.wav",
        ],
      },
    },
    Vinyl: {
      masterGain: 0.98,
      channelGains: {
        Kick: 0.95,
        Snare: 0.92,
        "Tom Hi": 0.9,
        Rim: 1.35,
        "Hi-Hat": 1.5,
        Crash: 1.2,
        Ride: 2,
        Perc: 1.45,
      },
      labels: ["Perc", "Crash", "Ride", "Hi-Hat", "Rim", "Tom Hi", "Snare", "Kick"],
      samples: {
        Kick: [
          "samples/Vinyl/BD%20Clean%20Vinyl%2007.wav",
          "samples/Vinyl/BD%20Clean%20Vinyl%2011.wav",
        ],
        Snare: ["samples/Vinyl/SD%20Degraded%20Vinyl%2006.wav"],
        "Hi-Hat": [
          "samples/Vinyl/CH%20Color%20Hi%20Vinyl%2003.wav",
          "samples/Vinyl/CH%20Color%20Vinyl%2003.wav",
          "samples/Vinyl/CH%20Color%20Vinyl%2008.wav",
        ],
        "Tom Hi": ["samples/Vinyl/Tom%20Silky%20Vinyl%2002.wav"],
        Rim: ["samples/Vinyl/Rim%20Tube%20Vinyl%2003.wav"],
        Perc: ["samples/Vinyl/Shaker%20Hard%20Vinyl.wav"],
        Ride: ["samples/Vinyl/Ride%20FX%20Phaser%20Vinyl%2003.wav"],
        Crash: ["samples/Vinyl/Crash%20FX%20Wobble%20Vinyl%2001.wav"],
      },
    },
    "808": {
      masterGain: 0.8,
      // 延音层按完整小节的叠加能量校准，尤其是 Rock 默认选用的第三层底鼓。
      layerGains: { Kick: [1, 0.56, 0.29], "Hi-Hat": [1, 0.86, 0.8] },
      channelGains: {
        Kick: 0.72,
        Snare: 1.08,
        "Tom Hi": 0.84,
        Rim: 1,
        "Hi-Hat": 1.15,
        Crash: 0.98,
        Ride: 1.22,
        Perc: 1.06,
      },
      labels: ["Clap", "Crash", "Cowbell", "Hi-Hat", "Rim", "Tom", "Snare", "Kick"],
      samples: {
        Kick: [
          "samples/808/BD%20808%20Mid%20Color%20A%2005.wav",
          "samples/808/BD%20808%20Sat%20Click%20Decay%20B%2002.wav",
          "samples/808/BD%20808%20Noise%2001.wav",
        ],
        Snare: [
          "samples/808/SD%20B%20808%20Tape%20Tone%20C%2006.wav",
          "samples/808/SD%20808%20Crisp%20B%2002.wav",
        ],
        "Hi-Hat": [
          "samples/808/CH%20A%20808%20Tape.wav",
          "samples/808/OH%20808%20Tape%20Decay%2002.wav",
          "samples/808/OH%20808%20Sat%20A%2002.wav",
        ],
        "Tom Hi": [
          "samples/808/Tom%20Low%20A%20808%2003.wav",
          "samples/808/Tom%20Mid%20A%20808%2008.wav",
          "samples/808/Tom%20Hi%20A%20808%2008.wav",
        ],
        Rim: ["samples/808/Rim%20Shot%20A%20808%20Tape.wav"],
        Perc: [
          "samples/808/Clap%20808%20Color%2003.wav",
          "samples/808/Clap%20A%20808.wav",
        ],
        Ride: ["samples/808/Cowbell%20808%20Color%20Short%2003.wav"],
        Crash: ["samples/808/Cym%20A%20808%20Tape%20Decay%20C%2001.wav"],
      },
      channels: {
        4: [
          { key: "Rim", label: "Rim", samples: ["samples/808/Rim%20Shot%20A%20808%20Tape.wav"] },
          { key: "Conga", label: "Conga", samples: [
            "samples/808/LC50.WAV",
            "samples/808/MC50.WAV",
            "samples/808/HC50.WAV",
          ]},
        ],
      },
    },
  },
  patterns: {
    Rock: [
      [], [], [], [0, 2, 4, 6, 8, 10, 12, 14], [], [], [4, 12], [0, 6, 8]
    ],
    Funk: [
      [],
      [],
      [],
      [0, 2, 4, 6, 8, 10, 12, 14],
      [],
      [],
      [[3, 1], [4, 3], [7, 1], [9, 1], [11, 1], [12, 3], [15, 1]],
      [[0, 2], [2, 2], [6, 1], [10, 1], [13, 1]],
    ],
    Techno: [
      [4, 12],
      [],
      [],
      [0, 2, [4, 3], 6, 8, 10, 12, [14, 3]],
      [[10, 2], [11, 1]],
      [],
      [],
      [0, 4, 8, 12],
    ],
    House: [
      [4, 12],
      [0],
      [],
      [0, [2, 2], 4, [6, 2], 8, [10, 2], 12, [14, 2]],
      [],
      [],
      [],
      [0, 4, 8, 12],
    ],
    "Hip-Hop": [
      [],
      [0],
      [],
      [0, 2, 4, 6, 8, 10, 12, 14, 15],
      [],
      [],
      [4, 12],
      [0, 7, 10],
    ],
    Trap: [
      [8],
      [],
      [],
      [0, 2, 4, [6, 2], 8, 10, 11, 12, 13, 14, 15],
      [],
      [],
      [8],
      [0, 3, 6, 10],
    ],
    "Drum & Bass": [
      [],
      [0],
      [],
      [0, 2, 4, 6, 8, 10, 12, [14, 2]],
      [],
      [],
      [[2, 1], [4, 3], [7, 1], [12, 3], [15, 1]],
      [0, 10],
    ],
    Reggaeton: [
      [],
      [],
      [],
      [0, 2, 4, 6, 8, 10, 12, 14],
      [],
      [],
      [3, 6, 11, 14],
      [0, 4, 8, 12],
    ],
  },
  patternSettings: {
    Rock: { bpm: 110, kit: "Acoustic" },
    Funk: { bpm: 82 },
    Techno: { bpm: 132, kit: "808" },
    House: { bpm: 124, kit: "808" },
    "Hip-Hop": { bpm: 88, kit: "Vinyl" },
    Trap: { bpm: 140, kit: "808" },
    "Drum & Bass": { bpm: 174, kit: "Acoustic" },
    Reggaeton: { bpm: 96, kit: "808" },
  },
  patternLayers: {
    Rock: {
      "Hi-Hat": { default: 2, Acoustic: 1 },
      "Snare": { Acoustic: 1 },
    },
    Funk: {
      "Hi-Hat": 1,
    },
    Techno: {
      Perc: 2,
      "Hi-Hat": 1,
      Kick: 2,
    },
    House: {
      Perc: 1,
      Kick: 1,
    },
    "Hip-Hop": {
      "Hi-Hat": 1,
      Kick: 1,
    },
    Trap: {
      Perc: 1,
      "Hi-Hat": 1,
      Snare: 1,
      Kick: 1,
    },
    "Drum & Bass": {
      "Hi-Hat": 1,
      Kick: 1,
    },
    Reggaeton: {
      "Hi-Hat": 1,
      Snare: 1,
      Kick: 1,
    },
  },
  patternChannels: {
    Techno: { 4: "Conga" },
  },
  patternAccents: {
    Rock: [0, 4, 8, 12],
    Techno: [0, 4, 8, 12],
    House: [0, 4, 8, 12],
    "Hip-Hop": [0, 4, 8, 12],
    Trap: [0, 8],
    "Drum & Bass": [0, 4, 8, 12],
    Reggaeton: [0, 4, 8, 12],
  },
};


// Four-bar edits of the included grooves. Each replacement is an existing
// full instrument lane. Keep explicit sample layers and rests intact.
(function registerEdits(data) {
  const { patterns, patternLayers, patternSettings, patternAccents, instruments } = data;
  const arrangements = data.arrangements = {};
  const rock = "Rock", funk = "Funk", breaks = "Drum & Bass";
  const hip = "Hip-Hop", house = "House", trap = "Trap", techno = "Techno";
  function edit(name, base, kit, bpm, bars) {
    const rows = bars.map(changes => instruments.map((instrument, i) => {
      const source = changes[instrument] ?? base;
      if (source === "mute") return [];
      const layer = patternLayers[source]?.[instrument];
      const value = typeof layer === "object" ? layer[kit] ?? layer.default : layer;
      return patterns[source][i].map(hit => Array.isArray(hit) ? hit.slice()
        : value ? [hit, value] : hit);
    }));
    arrangements[name] = rows;
    patterns[name] = rows[0];
    patternSettings[name] = { kit, bpm };
    patternAccents[name] = [...(patternAccents[base] || [])];
  }

  edit("Rock Drive", rock, "Acoustic", 128, [
    { Crash: breaks }, { Kick: hip }, {}, { "Hi-Hat": breaks, Snare: breaks }
  ]);
  edit("Rock Half", rock, "Acoustic", 92, [
    { Snare: trap }, { Snare: trap, Kick: trap },
    { Snare: trap, Crash: hip }, { Kick: hip, "Hi-Hat": hip }
  ]);
  edit("Rock Fast", rock, "Acoustic", 158, [
    { Kick: house, Crash: breaks }, { Kick: house, "Hi-Hat": hip },
    { Kick: house }, { Kick: breaks, Snare: breaks, "Hi-Hat": breaks }
  ]);
  edit("Funk Dry", funk, "Acoustic", 94, [
    { "Hi-Hat": "mute" }, {}, { Kick: rock }, { "Hi-Hat": hip }
  ]);
  edit("Funk Disco", funk, "Acoustic", 116, [
    { Kick: house, "Hi-Hat": house }, { Kick: house, "Hi-Hat": house, Perc: house },
    { Kick: house, "Hi-Hat": techno }, { "Hi-Hat": house, Perc: house }
  ]);
  edit("Funk Break", funk, "Vinyl", 104, [
    { Crash: hip }, { "Hi-Hat": breaks, Kick: breaks },
    { "Hi-Hat": hip }, { Snare: breaks, "Hi-Hat": trap }
  ]);
  edit("House Dub", house, "808", 122, [
    { Perc: "mute" }, { Crash: "mute" },
    { Crash: "mute", Rim: techno }, { Crash: "mute", "Hi-Hat": techno, Kick: "mute" }
  ]);
  edit("Lo-Fi Hop", hip, "Vinyl", 78, [
    { "Hi-Hat": funk }, { Crash: "mute", Kick: funk },
    { Crash: "mute" }, { Crash: "mute", Snare: funk, "Hi-Hat": "mute" }
  ]);
  edit("D&B Roll", breaks, "Acoustic", 168, [
    {}, { Crash: "mute", Kick: funk },
    { Crash: "mute", "Hi-Hat": hip }, { Crash: "mute", Kick: trap, "Hi-Hat": trap }
  ]);
})(window.FOURFOUR_PRESETS);

// CC0 one-shots. Each row gives a display name and its selectable articulations.
// The first kick, snare and hat are also the reference voices for drum analysis.
((data) => {
  function add(name, gain, rows, mix = {}) {
    const samples = {};
    data.instruments.forEach((key, i) => {
      samples[key] = rows[i].slice(2).map(sound => {
        const path = sound.includes("/") ? sound : name + "/" + sound;
        return "samples/Commons/" + path.replaceAll(" ", "%20") + ".wav";
      });
    });
    data.kits[name] = {
      masterGain:gain, ...mix, labels:rows.map(row => row[0]), labelsZh:rows.map(row => row[1]), samples
    };
  }
  add("Rock", 1.09, [
    ["Side Stick","侧击","Side Stick"], ["Crash","碎音镲","Crash","China"],
    ["Ride","叮叮镲","Ride","Ride Bell"], ["Hi-Hat","踩镲","Closed Hat","Pedal Hat","Open Hat"],
    ["Rimshot","边击","Rimshot"], ["Tom","桶鼓","Tom 14","Floor Tom 22"],
    ["Snare","军鼓","Snare"], ["Kick","底鼓","Kick","Kick Open"]
  ]);
  add("Jazz", .99, [
    ["Cross Stick","侧击","Cross Stick"], ["Crash","碎音镲","Crash","Crash Sizzle"],
    ["Ride","叮叮镲","Ride","Flat Ride"], ["Hi-Hat","踩镲","Closed Hat","Pedal Hat","Open Hat"],
    ["Rimshot","边击","Rimshot"], ["Tom","桶鼓","Rack Tom","Floor Tom"],
    ["Snare","军鼓","Snare","Snare Off-Center"], ["Kick","底鼓","Kick"]
  ]);
  add("Analog", 1.04, [
    ["Clap","拍手","Clap01"], ["Crash","碎音镲","Cymbal02"],
    ["Cymbal","合成镲","Cymbal01-02"], ["Hi-Hat","踩镲","ClosedHiHat01-01","ClosedHiHat02-01","OpenHiHat02-01"],
    ["Claves","响棒","Claves01"], ["Tom","合成桶鼓","LowTom02-01","MidTom02-01","HighTom02-01"],
    ["Snare","军鼓","Snare14","Snare09"], ["Kick","底鼓","Kick06","Kick04"]
  ], {layerGains:{Kick:[.78,1]}});
  add("Brush", 1.04, [
    ["Bongo","邦戈鼓","Hi Bongo","Low Bongo"], ["Splash","水镲","Splash"],
    ["Ride","叮叮镲","Ride"], ["Hi-Hat","踩镲","Closed Hat","Pedal Hat","Open Hat"],
    ["Snare Edge","鼓边","Snare Edge"], ["Tom","桶鼓","Tom 10","Tom 16"],
    ["Brush","鼓刷","Snare","Snare Dig","Stir"], ["Kick","底鼓","Cajon Kick","Marching Kick"]
  ], {layerGains:{Snare:[1,1,.26], Kick:[1,.88]}}); // Stir 的延音会在连续击打时叠加
  add("Latin", .98, [
    ["Tambourine","铃鼓","Tambourine","Cabasa"], ["Triangle","三角铁","Open Triangle"],
    ["Cowbell","牛铃","Cowbell","High Agogo"], ["Shaker","沙锤","Shaker Down","Shaker Up"],
    ["Claves","响棒","Claves","Low Woodblock"], ["Bongo","邦戈鼓","Hi Bongo","Low Bongo"],
    ["Timbale","天巴鼓","High Timbale","Low Timbale"], ["Conga","康加鼓","Low Conga","Open Hi Conga"]
  ], {channelGains:{Rim:.83, "Tom Hi":.94}, layerGains:{"Hi-Hat":[1,.76]}});
  add("Seventies", .99, [
    ["Side Stick","侧击","Side Stick"], ["Crash","碎音镲","Jazz/Crash Sizzle"],
    ["Ride","叮叮镲","Jazz/Flat Ride"], ["Hi-Hat","踩镲","Tight Hat","Closed Hat","Loose Hat"],
    ["Snare Edge","鼓边","Snare Edge"], ["Tom","桶鼓","High Tom","Mid Tom","Low Tom"],
    ["Snare","军鼓","Snare"], ["Kick","底鼓","Kick"]
  ]);
})(window.FOURFOUR_PRESETS);
