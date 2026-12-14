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
requireMatch(/build\s*1\.2/i, "Expected current prototype marker build 1.2 was not found.");
requireMatch(/rkTeenSprite\.src='https:\/\/grab3d\.com\/m\/2d\/character-sprites\/walk\/teen-walk-se\.webp'/, "CC0 animated resident sprite source is missing.");
requireMatch(/a\.id===2&&rkTeenSpriteReady/, "Ethan's animated sprite rendering branch is missing.");
requireMatch(/ctx\.drawImage\(rkTeenSprite/, "Animated resident sprite is not drawn on the game canvas.");

requireMatch(/lifePanel/, "Playable life-status panel is missing.");
requireMatch(/function person\(a,isPlayer=false\)/, "Illustrated resident rendering is missing.");
requireMatch(/hairStyle:'ponytail'/, "Distinct resident hair silhouettes are missing.");
requireMatch(/look\.item==='apron'/, "Occupation-specific clothing details are missing.");
requireMatch(/function mailbox\(x,y\)/, "Street mailbox props are missing.");
requireMatch(/function car\(x,y,color/, "Vehicle props are missing.");
requireMatch(/const trafficCars=\[/, "Independent moving traffic entities are missing.");
requireMatch(/function advanceTraffic\(realSeconds\)/, "Traffic movement update is missing.");
requireMatch(/trafficCars\.forEach\(v=>car\(v\.x,v\.y,v\.color\)\)/, "Traffic entities are not rendered from live positions.");
requireMatch(/building\(13,1,3,4,'police','POLICE'\)/, "Police station model is missing.");
requireMatch(/building\(13,12,3,4,'fire','FIRE STATION'\)/, "Fire station model is missing.");
requireMatch(/kind==='police'/, "Police station architecture palette is missing.");
requireMatch(/kind==='fire'/, "Fire station architecture palette is missing.");
requireMatch(/function bicycle\(x,y\)/, "Bicycle prop is missing.");
requireMatch(/function flowerBed\(x,y\)/, "Flower-bed props are missing.");
requireMatch(/const raw=Math\.sin\(\(x\+17\)/, "Deterministic ground variation is missing.");
requireMatch(/item-icon/, "Store item icon styling is missing.");
requireMatch(/🥪 三明治/, "Inventory item pictograms are missing.");
requireMatch(/function building\(x,y,w,h,kind,label\)/, "Detailed building rendering is missing.");
requireMatch(/COMMUNITY PARK/, "World location labels are missing.");
requireMatch(/const hour=\(minutes\/60\)%24/, "Time-of-day lighting is missing.");
requireMatch(/canvas\.addEventListener\(\x27click\x27/, "Pointer navigation handler is missing.");
requireMatch(/const bob=moving\?/, "Resident movement animation is missing.");
requireMatch(/image-rendering:auto/, "Canvas should use smooth rendering rather than pixelated scaling.");
requireMatch(/storeSheet/, "Convenience-store interaction is missing.");
requireMatch(/id="storeInterior"/, "Illustrated convenience-store interior is missing.");
requireMatch(/function drawStoreInterior\(\)/, "Store interior renderer is missing.");
requireMatch(/id="homeInterior"/, "Illustrated home interior is missing.");
requireMatch(/function drawHomeInterior\(\)/, "Home interior renderer is missing.");
requireMatch(/function sleepInBed\(\)/, "Explicit sleep interaction is missing.");
requireMatch(/function sitAtBench\(/, "Physical bench sitting action is missing.");
requireMatch(/const parkBench=\{x:14\.5,y:10\.5/, "Bench interaction must use a grounded physical location.");
requireMatch(/moveTarget=\x27rk:rest-bench\x27/, "Bench rest must wait until the player physically arrives.");
requireMatch(/function standUp\(/, "Standing up from the bench is missing.");
requireMatch(/poseStatus/, "Player posture status is missing.");
requireMatch(/a\.pose===\x27sitting\x27/, "Seated player sprite is missing.");
requireMatch(/advanceWorldMinutes\(420\)/, "Seven-hour sleep must advance the world simulation.");
requireMatch(/arrival===openHome\?\x27rk:home\x27/, "Home arrival must route into the home interior.");
requireMatch(/target===\x27rk:home\x27\)openHome\(\)/, "Home arrival callback is missing.");
requireMatch(/socialLinks:\{\}/, "Persistent resident-to-resident relationship state is missing.");
requireMatch(/function rememberSocialEncounter\(a,b,place\)/, "Autonomous social memory updates are missing.");
requireMatch(/function socialLinksLabel\(a\)/, "Resident relationship display is missing.");
requireMatch(/if\(a.id===12\)/, "Expanded resident schedule coverage is missing.");
requireMatch(/function handleLifeCommand/, "Life-action command handling is missing.");
requireMatch(/function buyItem/, "Purchasing logic is missing.");
requireMatch(/function eatItem/, "Food-use logic is missing.");
requireMatch(/lifeTasks/, "Daily objectives are missing.");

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
