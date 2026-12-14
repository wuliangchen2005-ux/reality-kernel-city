import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync("index.html", "utf8");
const scriptStart = html.indexOf("<script>");
const scriptEnd = html.indexOf("</script>", scriptStart);
assert.ok(scriptStart >= 0 && scriptEnd > scriptStart, "inline application script exists");
const source = html.slice(scriptStart + "<script>".length, scriptEnd);

const elements = [];
const node = (id, x, y, tags = undefined) => {
  const item = { type: "node", id, lat: 41.55 + y * 0.0014, lon: -93.66 + x * 0.0014 };
  if (tags) item.tags = tags;
  elements.push(item);
};
const grid = 10;
for (let y = 0; y < grid; y++) for (let x = 0; x < grid; x++) node(1 + y * grid + x, x, y);
let wayId = 10000;
for (let y = 0; y < grid; y++) for (let x = 0; x < grid - 1; x++) {
  elements.push({ type: "way", id: wayId++, nodes: [1 + y * grid + x, 1 + y * grid + x + 1], tags: { highway: "residential" } });
}
for (let x = 0; x < grid; x++) for (let y = 0; y < grid - 1; y++) {
  elements.push({ type: "way", id: wayId++, nodes: [1 + y * grid + x, 1 + (y + 1) * grid + x], tags: { highway: "residential" } });
}
elements.push(
  { type: "node", id: 50001, lat: 41.61, lon: -93.67 },
  { type: "node", id: 50002, lat: 41.611, lon: -93.67 },
  { type: "node", id: 50003, lat: 41.612, lon: -93.67 },
  { type: "node", id: 50004, lat: 41.613, lon: -93.67 },
  { type: "node", id: 50005, lat: 41.614, lon: -93.67 },
  { type: "node", id: 50006, lat: 41.615, lon: -93.67 },
);
elements.push(
  { type: "way", id: 60001, nodes: [50001, 50002], tags: { highway: "primary", sidewalk: "no" } },
  { type: "way", id: 60002, nodes: [50003, 50004], tags: { highway: "primary", foot: "yes" } },
  { type: "way", id: 60003, nodes: [50005, 50006], tags: { highway: "footway", foot: "private" } },
);
let poiId = 20000;
const poi = (x, y, tags) => node(poiId++, x, y, tags);
for (let i = 0; i < 24; i++) poi(i % 10, Math.floor(i / 10) + 1, { building: "house" });
for (let i = 0; i < 12; i++) poi(5 + (i % 4), 5 + Math.floor(i / 4), { office: "company", name: "Workplace " + i });
poi(8, 8, { amenity: "school", name: "Test School" });
poi(2, 8, { leisure: "park", name: "Test Park" });
poi(1, 7, { shop: "convenience", name: "Test Shop" });
poi(3, 7, { amenity: "cafe", name: "Test Cafe" });

const dom = new Map();
const getElementById = (id) => {
  if (!dom.has(id)) dom.set(id, { id, textContent: "", innerHTML: "", className: "", onclick: null });
  return dom.get(id);
};
const layer = () => ({
  addTo() { return this; }, clearLayers() {}, bindTooltip() { return this; },
  on() { return this; }, setLatLng() { return this; }
});
const map = { setView() { return this; }, fitBounds() { return this; }, panTo() { return this; } };
const L = {
  map: () => map,
  tileLayer: () => layer(),
  layerGroup: () => layer(),
  circleMarker: () => layer(),
  polyline: () => layer()
};
let mockFetch = async () => ({ ok: true, text: async () => JSON.stringify({ elements }) });
const context = {
  console, Intl, Date, Math, Map, Set, Array, String, Number, Object, JSON,
  Intl: globalThis.Intl,
  L,
  document: { getElementById, querySelectorAll: () => [] },
  window: { handlers: {}, addEventListener(type,fn){this.handlers[type]=fn}, localStorage: { data: new Map(), setItem(k,v){this.data.set(k,v)}, getItem(k){return this.data.get(k) ?? null} } },
  fetch: (...args) => mockFetch(...args),
  setTimeout: (fn) => { fn(); return 1; },
  clearTimeout: () => {},
  setInterval: () => 1,
  clearInterval: () => {},
};
vm.createContext(context);
vm.runInContext(source, context, { filename: "index.html" });
await new Promise((resolve) => setTimeout(resolve, 0));

assert.equal(vm.runInContext("networkReady", context), true, "road network loads");
const beforeFailure = vm.runInContext("({ agents: agents.length, nodes: graph.size, ready: networkReady })", context);
let failedRequests = 0;
mockFetch = async () => { failedRequests++; return { ok: true, text: async () => "<xml version=1.0><remark>server busy</remark></xml>" }; };
await vm.runInContext("loadRoads()", context);
assert.equal(failedRequests, 3, "XML error responses trigger fallback across all three independent Overpass endpoints");
assert.equal(vm.runInContext("agents.length", context), beforeFailure.agents, "failed refresh preserves existing agents");
assert.equal(vm.runInContext("graph.size", context), beforeFailure.nodes, "failed refresh preserves existing road graph");
assert.equal(vm.runInContext("networkReady", context), beforeFailure.ready, "failed refresh preserves previous network readiness");
mockFetch = async () => ({ ok: true, text: async () => JSON.stringify({ elements }) });
assert.equal(vm.runInContext("agents.length", context), 32, "32 agents initialized");
assert.equal(vm.runInContext("households.length", context), 12, "12 households initialized");
assert.equal(vm.runInContext("households.reduce((n,h)=>n+h.members.length,0)", context), 32, "all agents belong to a household");
assert.ok(vm.runInContext("households.every(h => h.members.every(id => agents.find(a => a.id === id).home === h.home))", context), "household members share a home");
assert.ok(vm.runInContext("agents.every(a => a.householdId && a.needs && a.traits && a.relationships)", context), "agents have household, needs, traits and relationships");
assert.ok(vm.runInContext("agents.every(a => Object.values(a.needs).every(v => Number.isFinite(v) && v >= 0 && v <= 100))", context), "agent needs remain within valid ranges");
assert.ok(vm.runInContext("roadCount", context) >= 100, "road graph has enough nodes");
assert.equal(vm.runInContext("graph.has(50001)", context), false, "major road without sidewalk is excluded");
assert.equal(vm.runInContext("graph.has(50003)", context), true, "major road with explicit pedestrian access is included");
assert.equal(vm.runInContext("graph.has(50005)", context), false, "private footway is excluded");
assert.ok(vm.runInContext('pois.filter(p => p.kind === "home").length', context) >= 20, "residential buildings discovered");
assert.ok(vm.runInContext('pois.filter(p => p.kind === "work").length', context) >= 10, "workplaces discovered");
assert.ok(vm.runInContext('agents.every(a => nodeById.has(a.home))', context), "every agent home is on the road graph");
assert.ok(vm.runInContext('agents.every(a => nodeById.has(a.work))', context), "every agent workplace is on the road graph");
assert.ok(vm.runInContext('route(agents[0].home, agents[0].work)?.length > 1', context), "shortest path connects home and workplace");
vm.runInContext("tick()", context);
assert.ok(vm.runInContext("worldEpoch > Date.parse('2026-12-14T08:00:00-06:00')", context), "simulation clock advances");
vm.runInContext("agents[0].activity=\"Sleeping\"; agents[0].needs.energy=40; updateNeeds(agents[0],200)", context);
assert.ok(vm.runInContext("agents[0].needs.energy > 40", context), "sleep restores energy");
vm.runInContext("agents[0].activity=\"Working\"; agents[0].needs.energy=40; updateNeeds(agents[0],700)", context);
assert.ok(vm.runInContext("agents[0].needs.energy < 40", context), "work consumes energy");
vm.runInContext("agents[0].needs.energy=5; agents[0].needs.hunger=99; agents[0].activity=\"Working\"", context);
assert.equal(vm.runInContext("planFor(agents[0],800)[0]", context), "Getting food", "hunger can override the schedule");
vm.runInContext("agents[0].needs.hunger=20; agents[0].needs.energy=5", context);
assert.equal(vm.runInContext("planFor(agents[0],800)[0]", context), "Resting", "low energy triggers rest");
vm.runInContext("agents.forEach(a => { a.moving=false; a.lat=nodeById.get(a.home).lat; a.lon=nodeById.get(a.home).lon; a.needs.social=100; a.traits.sociability=1; a.lastSocialAt=0; a.socialCooldowns={}; }); seed=1; processSocialInteractions()", context);
assert.ok(vm.runInContext("agents.some(a => Object.values(a.relationships).some(v => v > 48))", context), "social encounters can improve relationships");
const savedHunger = vm.runInContext("agents[0].needs.hunger", context);
const savedEpoch = vm.runInContext("worldEpoch", context);
vm.runInContext("saveWorld(true); agents[0].needs.hunger=99; worldEpoch+=60000; restoreWorld()", context);
assert.equal(vm.runInContext("agents[0].needs.hunger", context), savedHunger, "save/restore preserves agent needs");
assert.equal(vm.runInContext("worldEpoch", context), savedEpoch, "save/restore preserves world time");
vm.runInContext("agents[0].needs.hunger=12; window.handlers.pagehide()", context);
const pagehideSave = JSON.parse(vm.runInContext("window.localStorage.getItem(SAVE_KEY)", context));
assert.equal(pagehideSave.agents[0].needs.hunger, 12, "page exit triggers an autosave");
console.log("PASS: mock city loaded, 32 agents initialized, homes/workplaces snapped to roads, routing and clock tick verified.");
