/* Shared preset data: single source of truth for instruments, kits,
   patterns and bank configuration, consumed by the client (script.js). */
window.FOURFOUR_PRESETS = {
  STEPS: 16,
  BANKS: 4,
  MAX_BANKS: 8, // 用户可添加的最大 bank 组数（A..H）；BANKS 保留为旧数据/性能缓冲基准
  instruments: ["Perc", "Crash", "Ride", "Hi-Hat", "Rim", "Tom Hi", "Snare", "Kick"],
  kits: {
    Acoustic: {
      masterGain: 0.95,
      // 响度均衡：实测各乐器攻击段 RMS，Acoustic 采样普遍偏轻（尤以踩镲/叠镲/叮镲近静音），
      // 按「匹配最响套件同乐器输出」逐通道提升；因重音改为相对 ×1.35，普通命中峰值限 ≈0.72 留 headroom（无压限器）
      channelGains: {
        Kick: 1.2,
        Snare: 2.15,
        "Tom Hi": 2.0,
        Rim: 1.1,
        "Hi-Hat": 4.0,
        Crash: 4.0,
        Ride: 4.0,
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
      masterGain: 0.88,
      channelGains: {
        Kick: 0.95,
        Snare: 0.9,
        "Tom Hi": 1,
        Rim: 1,
        "Hi-Hat": 1,
        Crash: 0.95,
        Ride: 0.95,
        Perc: 1.05,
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
      masterGain: 0.85,
      channelGains: {
        Kick: 0.92,
        Snare: 0.88,
        "Tom Hi": 1,
        Rim: 1,
        "Hi-Hat": 1,
        Crash: 0.95,
        Ride: 0.95,
        Perc: 0.95,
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
  },
  patternChannels: {
    Techno: { 4: "Conga" },
  },
  patternAccents: {
    Rock: [0, 4, 8, 12],
    Techno: [0, 4, 8, 12],
  },
};
