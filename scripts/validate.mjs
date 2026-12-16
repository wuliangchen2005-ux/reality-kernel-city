import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync("index.html", "utf8");
const scripts = [];
let cursor = 0;

while (true) {
  const start = html.indexOf("<script", cursor);
  if (start === -1) break;
  const tagEnd = html.indexOf(">", start);
  const end = html.indexOf("</script>", tagEnd);
  if (tagEnd === -1 || end === -1) throw new Error("Malformed inline script tag");
  const source = html.slice(tagEnd + 1, end).trim();
  if (source) scripts.push(source);
  cursor = end + "</script>".length;
}

if (scripts.length === 0) throw new Error("No inline JavaScript found in index.html");
for (const [index, source] of scripts.entries()) {
  new vm.Script(source, { filename: `index.html:inline-script-${index + 1}` });
}

const required = [
  "function buildPOIs(raw)",
  "function route(from,to)",
  "function move(a)",
  "makeNodeIndex(window.__roadResponse)",
  "buildPOIs(data)",
  "function chooseWorkNode(home,role)",
  "function cachedDestination",
  "function updateNeeds(a,m)",
  "function processSocialInteractions()",
  "function saveWorld(silent=false)",
  "function restoreWorld()",
  "window.addEventListener(\"pagehide\"",
  "stop();saveWorld(true);status(\"Simulation paused",
  "worldEpoch-lastAutosave>=10*MINUTE",
  "households=[]",
  "needs:{hunger:",
  "America/Chicago",
  "maps.vk.com/osm/tools/overpass/api/",
  "ovp.dresel.systems/api-na/interpreter",
  "overpass.private.coffee/api/interpreter",
  "const body=await res.text()",
  "JSON.parse(body)",
  "已轮询3个独立 Overpass 服务",
  "graph.clear();pois=[]",
  "原有模拟状态已保留",
  "w.tags.foot===\"no\"",
];
for (const marker of required) {
  if (!html.includes(marker)) throw new Error(`Missing required implementation marker: ${marker}`);
}

console.log(`PASS: parsed ${scripts.length} inline script(s); required simulation markers found.`);
