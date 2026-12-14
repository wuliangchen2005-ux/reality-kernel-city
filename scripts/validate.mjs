import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync("index.html", "utf8");
const scripts = [...html.matchAll(/<script\\b[^>]*>([\\s\\S]*?)<\\/script>/gi)]
  .map((match) => match[1].trim())
  .filter(Boolean);

if (scripts.length === 0) throw new Error("No inline JavaScript found in index.html");
for (const [index, source] of scripts.entries()) {
  new vm.Script(source, { filename: `index.html:inline-script-${index + 1}` });
}

const required = [
  'timeZone:TZ',
  'function buildPOIs(raw)',
  'function route(from,to)',
  'function move(a)',
  'makeNodeIndex(data);buildPOIs(data);',
  'cachedDestination(a,"lunch-stop","shop")',
  'cachedDestination(a,"retired-afternoon","park")',
  'w.tags.foot==="no"',
];
for (const marker of required) {
  if (!html.includes(marker)) throw new Error(`Missing required implementation marker: ${marker}`);
}

console.log(`PASS: parsed ${scripts.length} inline script(s); required simulation markers found.`);
