// Node 22+, a fresh profile per test. Never attach to an existing browser.
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawn } = require("node:child_process");
const { pathToFileURL } = require("node:url");
const { setTimeout: wait } = require("node:timers/promises");
const app = path.resolve(__dirname, "..");
const chrome = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";

async function withBrowser(test) {
  if (!fs.existsSync(chrome)) throw Error("Set CHROME_PATH to the Chrome executable");
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "fourfour-audio-"));
  const browser = spawn(chrome, ["--headless=new", "--mute-audio", "--disable-extensions",
    "--no-first-run", "--disable-background-networking", "--no-default-browser-check",
    "--remote-debugging-port=0", "--user-data-dir=" + profile, "about:blank"],
    {windowsHide:true, stdio:"ignore"});
  const exited = new Promise(resolve => browser.once("exit", resolve));
  let socket;
  try {
    const portFile = path.join(profile, "DevToolsActivePort");
    let port;
    for (let i=0; i<100 && browser.exitCode === null; i++) {
      try {
        // Chrome on Windows may have created this file but still hold the
        // exclusive write handle. Wait for a complete first line.
        const line = fs.readFileSync(portFile, "utf8").match(/^(\d+)\r?\n/);
        if (line && Number(line[1]) > 0) { port = Number(line[1]); break; }
      } catch (error) {
        if (!["ENOENT","EBUSY","EPERM","EACCES"].includes(error.code)) throw error;
      }
      await wait(100);
    }
    if (!port) throw Error("Chrome did not start or expose DevToolsActivePort");
    const tabs = await (await fetch("http://127.0.0.1:" + port + "/json/list")).json();
    socket = new WebSocket(tabs.find(t => t.type === "page").webSocketDebuggerUrl);
    await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
    let id = 0;
    const warnings = [], errors = [];
    const pending = new Map();
    socket.onmessage = e => {
      const msg = JSON.parse(e.data);
      if (msg.id) {
        const request = pending.get(msg.id);
        if (!request) return;
        if (msg.error) request.reject(Error(msg.error.message));
        else request.resolve(msg.result);
        pending.delete(msg.id);
      } else if (msg.method === "Runtime.exceptionThrown") {
        errors.push(msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text);
      } else if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "warning") {
        warnings.push(msg.params.args.map(a => a.value ?? a.description).join(" ").slice(0,320));
      }
    };
    function call(method, params = {}, sessionId) {
      return new Promise((resolve, reject) => {
        const messageId = ++id;
        const timeout = setTimeout(() => {
          pending.delete(messageId);
          reject(Error("Chrome did not respond to " + method));
        }, 45000);
        pending.set(messageId, {
          resolve(value) { clearTimeout(timeout); resolve(value); },
          reject(error) { clearTimeout(timeout); reject(error); }
        });
        socket.send(JSON.stringify({id:messageId, method, params, sessionId}));
      });
    }
    async function run(expression) {
      const r = await call("Runtime.evaluate", {expression, awaitPromise:true, userGesture:true, returnByValue:true, timeout:8000});
      if (!r.result || r.exceptionDetails) throw Error(r.exceptionDetails?.exception?.description || r.message);
      return r.result.value;
    }
    async function until(expr) {
      for (let i=0; i<400; i++) {
        if (await run(expr)) return;
        await wait(75);
      }
      throw Error("Timed out waiting for " + expr);
    }
    socket.onclose = () => {
      for (const request of pending.values()) request.reject(Error("Chrome disconnected"));
      pending.clear();
    };
    await call("Page.enable");
    await call("Runtime.enable");
    await call("Network.enable");
    await call("Network.setBlockedURLs", {urls:["*cdn.jsdelivr.net*"]});
    const size = (width,height) => call("Emulation.setDeviceMetricsOverride", {width,height,deviceScaleFactor:1,mobile:false});
    async function screenshot(name) {
      if (!process.argv.includes("--screens")) return;
      const folder = path.resolve(process.argv[process.argv.indexOf("--screens")+1]);
      fs.mkdirSync(folder, {recursive:true});
      const {data} = await call("Page.captureScreenshot");
      fs.writeFileSync(path.join(folder, name+".png"), Buffer.from(data,"base64"));
    }
    async function open({width=1440, height=900, touch=false, url=pathToFileURL(path.join(app,"index.html")).href} = {}) {
      await size(width,height);
      await call("Emulation.setTouchEmulationEnabled", {enabled:touch, maxTouchPoints:5});
      await call("Page.navigate", {url});
      await wait(250);
      await until("!!document.querySelector('.app.loaded')");
    }
    await test({call, run, until, wait, open, size, screenshot, warnings, errors});
    if (errors.length) throw Error(errors.join("\n"));
  } catch (error) {
    console.error("Browser test failed:", error.message);
    throw error;
  } finally {
    if (socket?.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({id:99999, method:"Browser.close"}));
      socket.onmessage = null;
      socket.close();
    }
    if (browser.exitCode === null) await Promise.race([exited, wait(1500)]);
    if (browser.exitCode === null) browser.kill();
    await exited;
    if (path.dirname(profile) === path.resolve(os.tmpdir()) && path.basename(profile).startsWith("fourfour-audio-")) {
      await fs.promises.rm(profile, {recursive:true, force:true, maxRetries:8, retryDelay:150});
    }
  }
}
module.exports = {withBrowser};
