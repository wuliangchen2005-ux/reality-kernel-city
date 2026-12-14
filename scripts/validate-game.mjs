import fs from "node:fs";
import vm from "node:vm";

const file = new URL("../game.html", import.meta.url);
const html = fs.readFileSync(file, "utf8");
const failures = [];

function requireMatch(pattern, message) {
  if (!pattern.test(html)) failures.push(message);
}

const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
if (scripts.length === 0) failures.push("No inline application script found.");

for (let i = 0; i < scripts.length; i += 1) {
  const attrs = scripts[i][1] ?? "";
  const source = scripts[i][2] ?? "";
  if (/\bsrc\s*=/.test(attrs) || !source.trim()) continue;
  try {
    new vm.Script(source, { filename: `game.html:inline-script-${i + 1}` });
  } catch (error) {
    failures.push(`Inline script ${i + 1} has a syntax error: ${error.message}`);
  }
}

requireMatch(/<canvas\b/i, "Canvas-based town scene is missing.");
requireMatch(/id=["']game["']/i, "Main game scene element #game is missing.");
requireMatch(/id=["']command["']/i, "Free-text command input #command is missing.");
requireMatch(/id=["']send["']/i, "Command execution control #send is missing.");
requireMatch(/id=["']npcList["']/i, "Nearby resident list #npcList is missing.");
requireMatch(/id=["']events["']/i, "World event log #events is missing.");
requireMatch(/build\s*0\.4/i, "Expected current prototype marker build 0.4 was not found.");

if (failures.length) {
  console.error("Reality Kernel source quality gate: FAILED");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log("Reality Kernel source quality gate: PASSED");
  console.log(`- Parsed ${scripts.length} inline script block(s).`);
  console.log("- Required game, command, resident, and event elements are present.");
  console.log("- This is a source/syntax check, not a browser or gameplay test.");
}
