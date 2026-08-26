/* Client-side loader for admin-authored data (fourfour-admin-data.json).
   Loaded between data.js and script.js so the merged presets are in place
   before the client initializes. Fails soft when the file is absent. */
window.FOURFOUR_ADMIN_RHYTHM_META = window.FOURFOUR_ADMIN_RHYTHM_META || {};
(function () {
  var url = "fourfour-admin-data.json";
  var data = null;
  try {
    var xhr = new XMLHttpRequest();
    xhr.open("GET", url + "?rev=" + Date.now(), false);
    xhr.send();
    if (xhr.status === 200 || xhr.status === 0) {
      data = JSON.parse(xhr.responseText);
    }
  } catch (e) {
    data = null;
  }
  if (!data) return;

  var presets = window.FOURFOUR_PRESETS;
  if (!presets) return;

  function clone(obj) {
    return obj == null ? obj : JSON.parse(JSON.stringify(obj));
  }

  function mergeKit(target, src) {
    if (!src) return target;
    ["masterGain", "channelGains", "labels", "labelsZh"].forEach(function (key) {
      if (src[key] != null) target[key] = clone(src[key]);
    });
    if (src.samples) {
      if (!target.samples) target.samples = {};
      Object.keys(src.samples).forEach(function (inst) {
        target.samples[inst] = clone(src.samples[inst]);
      });
    }
    if (src.channels) {
      if (!target.channels) target.channels = {};
      Object.keys(src.channels).forEach(function (row) {
        target.channels[row] = clone(src.channels[row]);
      });
    }
    return target;
  }

  function mergeRhythm(name, rhs) {
    if (!name || !rhs || !Array.isArray(rhs.pattern) || rhs.pattern.length !== presets.instruments.length) {
      return;
    }
    presets.patterns[name] = clone(rhs.pattern);
    if (rhs.layers && typeof rhs.layers === "object") {
      presets.patternLayers[name] = clone(rhs.layers);
    }
    if (rhs.channels && typeof rhs.channels === "object") {
      presets.patternChannels[name] = clone(rhs.channels);
    }
    if (Array.isArray(rhs.accents)) {
      presets.patternAccents[name] = clone(rhs.accents);
    }
    if (rhs.bpm || rhs.kit) {
      window.FOURFOUR_ADMIN_RHYTHM_META[name] = {
        bpm: rhs.bpm,
        kit: rhs.kit,
      };
    }
  }

  if (data.kits && typeof data.kits === "object") {
    Object.keys(data.kits).forEach(function (kitName) {
      presets.kits[kitName] = mergeKit(
        presets.kits[kitName] || {},
        data.kits[kitName]
      );
    });
  }

  if (data.rhythms && typeof data.rhythms === "object") {
    Object.keys(data.rhythms).forEach(function (rhythmName) {
      mergeRhythm(rhythmName, data.rhythms[rhythmName]);
    });
  }
})();