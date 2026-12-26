# FourFour 单击采样来源

这里收录 82 个独立打击声。以下六个来源均标明 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)，已对照发布页和压缩包内的说明。此清单只覆盖本目录。其他目录的原有素材保留各自的授权信息。

| 鼓组 | WAV 数 | 发布页 | 原始音源 | 下载 |
| --- | ---: | --- | --- | --- |
| Rock · 摇滚 | 14 | [Audizer · Big Rusty](https://audizer.com/free-drum-kits/big-rusty/) | Karoryfer Samples · Big Rusty Drums | [ZIP](https://audizer.com/sample-packs/big-rusty-wav.zip) |
| Jazz · 爵士 | 14 | [Audizer · Virtuosity Jazz](https://audizer.com/free-drum-kits/virtuosity-jazz/) | Versilian Studios · Virtuosity Drums，Austin McMahon 演奏 | [ZIP](https://audizer.com/sample-packs/virtuosity-jazz-wav.zip) |
| Brush · 鼓刷 | 15 | [Audizer · Swirly Brushes](https://audizer.com/free-drum-kits/swirly-brushes/) | Karoryfer Samples · Swirly Drums | [ZIP](https://audizer.com/sample-packs/swirly-brushes-wav.zip) |
| Seventies · 复古 | 10 | [Audizer · Gogodze Seventies](https://audizer.com/free-drum-kits/gogodze-seventies/) | Karoryfer Samples · Gogodze Phu Vol II | [ZIP](https://audizer.com/sample-packs/gogodze-seventies-wav.zip) |
| Latin · 拉丁打击乐 | 15 | [Audizer · Virtuosity Percussion](https://audizer.com/free-drum-kits/virtuosity-percussion/) | Versilian Studios · Virtuosity Drums | [ZIP](https://audizer.com/sample-packs/virtuosity-percussion-wav.zip) |
| Analog · 模拟 | 14 | [FreePats · Synthesizer Percussion](https://freepats.zenvoid.org/Percussion/electric-percussion.html) | Roberto，2022-07-18 版 | [SFZ WAV](https://freepats.zenvoid.org/Percussion/SynthesizerPercussion/SynthesizerPercussion-SFZ-20220718.7z) |

Seventies 还复用了 Jazz 的 `Crash Sizzle.wav` 和 `Flat Ride.wav`。文件数只按实际存储计一次。具体通道与层次见 [data.js](../../data.js)。

## 预处理与复现

把六个压缩包的原始顶层目录解压到同一目录。在仓库根目录执行 `node tools/prepare-commons.cjs "<解压目录>"`，然后执行 `node tools/build-offline.cjs`。已有 WAV 可直接构建离线版，常规开发无须重新下载。

[预处理脚本](../../tools/prepare-commons.cjs) 选取独立单击声，优先取 hard 层。保留 48 kHz 采样率，将 24 位音频合为单声道，裁去首尾静音，按乐器的起音均方根和峰值调整音量，淡出尾部后保存为 16 位 PCM WAV。踩镲最长 1.4 秒，碎音镲和叮叮镲最长 3 秒，其余最长 1.8 秒。

## 原始压缩包 SHA-256

以下数值由本次下载的压缩包计算。五个 ZIP 另已与 Audizer 发布值核对。

| 压缩包 | SHA-256 |
| --- | --- |
| big-rusty-wav.zip | `f27eea5295e25bd9ae0bd5895b71514902cd0ba6294f6066951614380705253d` |
| virtuosity-jazz-wav.zip | `343f5ac36ca5aa4f0a018a0746c4db71d6fdd3e8ed714885c6af2cf809a0c21c` |
| swirly-brushes-wav.zip | `edb26ad7ed2f6b08c92aa536d66aabb2438d39924dea3546d1422ecb53da9e36` |
| gogodze-seventies-wav.zip | `6f2c91582c3697235ccf8538e744cbaff0a0a4c0b1ab4d005294f03d04af7af9` |
| virtuosity-percussion-wav.zip | `a252308746be97c1d96453adc3d3e2fa831014af3dcde362cbca86bced02e763` |
| SynthesizerPercussion-SFZ-20220718.7z | `dbb2e5bb8268022fffa6dcc3d11a93368316038bf3ae81a965c58e9d490ed23b` |
