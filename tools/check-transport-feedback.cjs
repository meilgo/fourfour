const assert = require("node:assert/strict");
const {withBrowser} = require("./browser.cjs");

withBrowser(async ({open,run,until,size}) => {
  const selector = id => "document.getElementById(" + JSON.stringify(id) + ")";
  const main = selector("playBtn");
  const order = selector("dpArrangePlayBtn");
  const source = () => run("document.querySelector('.preparing-at-source')?.id ?? null");
  const click = elm => run(elm + ".click()");
  const installGate = () => run(`
    (() => {
      const original = ensureAudio;
      ensureAudio = async () => {
        ensureAudio = original;
        setAudioLoading(true);
        await new Promise(resolve => { window.releaseTransportTest = resolve; });
        setAudioLoading(false);
        return original();
      };
    })()
  `);
  const assertStatus = async (id, text) => {
    assert.equal(await source(), id);
    assert.equal(await run("document.getElementById('transportAnnouncement').textContent"), text);
  };
  const release = () => run("window.releaseTransportTest()");
  const assertLabels = async () => {
    for (const button of [main, order]) {
      assert.ok(await run(`(() => {
        const btn = ${button};
        const label = btn.querySelector('.transport-caption');
        const r = btn.getBoundingClientRect(), c = label.getBoundingClientRect();
        return c.width > 0 && c.left >= r.left - 1 && c.right <= r.right + 1 &&
          c.bottom <= r.bottom + 1 && c.top >= r.top - 1 &&
          r.left >= -1 && r.right <= innerWidth + 1;
      })()`), button + " label fits in the visible button");
    }
  };

  await open();
  await run("setLanguage('en')");
  await assertLabels();
  await size(768, 1024);
  await assertLabels();
  await size(1440, 900);
  assert.equal(await run(main + '.getAttribute("aria-label")'), "Play or pause current bank");
  await installGate();
  await click(main);
  await assertStatus("playBtn", "Preparing sounds…");
  assert.ok(await run(order + ".disabled"));
  await click(order); // disabled while main starts
  await release();
  await until("isPlaying");
  await assertStatus(null, "");
  assert.equal(await run("seqPlayArrangement"), false);
  await click(main);

  await open();
  await run("setLanguage('zh')");
  await installGate();
  await click(order);
  await assertStatus("dpArrangePlayBtn", "正在准备音色…");
  await release();
  await until("isPlaying");
  await assertStatus(null, "");
  assert.equal(await run("seqPlayArrangement && playOrder.length > 0"), true, "empty visible slots retain bank fallback");
  await click(order);
  await run("selectRhythm('Rock Drive')");
  await click(order);
  await until("isPlaying && document.querySelector('#seqSlots .playing-current')?.textContent.trim() === 'B'");
  await click(order);

  await installGate();
  await click(main);
  await assertStatus("playBtn", "正在准备音色…");
  await run("switchView('metro')");
  await assertStatus(null, "");
  await release();
  await until("!isLoadingAudio");
  assert.equal(await run("isPlaying"), false, "stale request did not start in Metronome");
  assert.equal(await run(main + '.getAttribute("aria-label")'), "播放/暂停");
  await run("switchView('pad')");
  await click(order);
  assert.equal(await run("isPlaying"), false, "empty Pad arrangement still does not start");
  await assertStatus(null, "");

  console.log("Transport feedback: cold main and order, warm A→B, fallback, narrow labels, mode cancellation, empty Pads pass.");
}).catch(() => { process.exitCode=1; });
