// Local regression entry point. Node 22+ and Chrome, no npm dependencies.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {spawnSync} = require("node:child_process");
const root = path.resolve(__dirname, "..");

function run(...args) {
  console.log("\nnode", args.join(" "));
  const job = spawnSync(process.execPath, args, {cwd:root,stdio:"inherit",windowsHide:true});
  if (job.error) throw job.error;
  assert.equal(job.status,0,"failed: " + args[0]);
}
const options = process.argv.slice(2);
const song = options.includes("--song") ? options[options.indexOf("--song")+1] : null;
if (options.includes("--song")) {
  assert.ok(song && fs.existsSync(song) && fs.statSync(song).isFile(), "--song needs an existing local audio file");
}
if (options.includes("--no-browser") && (song || options.includes("--standalone"))) {
  throw new Error("--standalone and --song require browser tests");
}
for (const file of fs.readdirSync(root).filter(file => /\.js$/.test(file))) run("--check", file);
run("--test", ...fs.readdirSync(path.join(root,"test")).filter(file=>file.endsWith(".cjs")).map(file=>"test/"+file));
run("tools/build-offline.cjs","--check");
if (!options.includes("--no-browser")) {
  run("tools/check-delivery.cjs");
  for (const suite of ["design","transport-feedback","kits","levels","library","sync","workspaces","loop","import","samples","performance","metro","recording"]) {
    run("tools/check-"+suite+".cjs");
  }
  run("tools/check-audio.cjs", "--local-web");
  if (song) run("tools/check-audio.cjs","--song",path.resolve(song));
  if (options.includes("--standalone")) {
    for (const suite of ["design","kits","levels","loop","import","samples","performance","metro","recording","sync"]) run("tools/check-"+suite+".cjs","--standalone");
  }
}
console.log("\nFourFour checks passed.");
