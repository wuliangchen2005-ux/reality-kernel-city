import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";

const html = await readFile(new URL("../game.html", import.meta.url));
const server = createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(html);
});
await new Promise(resolve => server.listen(4173, "127.0.0.1", resolve));

let browser;
try {
  browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  await page.addInitScript(() => {
    Math.random = () => 0;
    if (!localStorage.getItem("rk_smalltown_v03")) {
      localStorage.setItem("rk_smalltown_v03", JSON.stringify({
        minutes: 480,
        day: 1,
        player: { x: 18.5, y: 10.5, cash: 35, hunger: 40, energy: 70, inventory: { sandwich: 0, coffee: 0, water: 0 } },
        agents: [
          { id: 2, x: 12, y: 9, social: 100, lastSocial: -99 },
          { id: 3, x: 12.5, y: 9, social: 100, lastSocial: -99, socialLinks: { 2: 4 } }
        ],
        events: [],
        lifeTasks: { bought: false, ate: false, talked: false, park: false, rewarded: false }
      }));
    }
    const relocation = sessionStorage.getItem("rk_test_relocate");
    if (relocation) {
      const state = JSON.parse(localStorage.getItem("rk_smalltown_v03"));
      Object.assign(state.player, JSON.parse(relocation));
      localStorage.setItem("rk_smalltown_v03", JSON.stringify(state));
      sessionStorage.removeItem("rk_test_relocate");
    }
  });
  await page.goto("http://127.0.0.1:4173/game.html");
  assert.equal(await page.locator("#lifePanel").isVisible(), true, "life panel should render on mobile");
  assert.equal(await page.locator("#population").textContent(), "12", "town should contain twelve autonomous residents");
  for (const resident of ["Ava", "Ben", "Zoe", "Oliver"]) assert.ok((await page.locator("#npcList").textContent()).includes(resident), `${resident} should appear in the resident roster`);
  await page.waitForFunction(() => document.querySelector("#events").textContent.includes("偶遇并聊了几句"), null, { timeout: 5000 });
  assert.match(await page.locator("#npcDetail").textContent(), /Ethan（熟悉）/, "resident detail should show a persisted relationship with another resident");
  assert.equal(await page.locator("#game").isVisible(), true, "town canvas should render");
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), "mobile page should not overflow horizontally");
  await page.locator("#pause").click();
  await page.locator("#goStore").click();
  assert.equal(await page.locator("#storeSheet").isVisible(), true, "store should open at its entrance");
  assert.equal(await page.locator("#storeInterior").isVisible(), true, "illustrated store interior should render");
  assert.equal(await page.locator(".item-icon").count(), 3, "store goods should display individual pictograms");
  assert.ok(await page.locator("#storeInterior").evaluate(el => el.width === 440 && el.height === 190), "store interior canvas should have its designed dimensions");
  await page.locator('[data-buy="sandwich"]').click();
  assert.equal(await page.locator("#wallet").textContent(), "$29", "purchase should deduct cash");
  assert.match(await page.locator("#inventory").textContent(), /三明治 ×1/, "food should enter inventory");
  await page.locator("#closeStore").click();
  await page.locator("#eatFood").click();
  assert.equal(await page.locator("#playerHunger").textContent(), "0", "eating should reduce hunger");
  await page.locator("#command").fill("和Maya交谈");
  await page.locator("#send").click();
  assert.equal(await page.locator("#chatbox").isVisible(), true, "NPC conversation should open");
  assert.match(await page.locator("#chatTitle").textContent(), /Maya/);
  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("rk_smalltown_v03")));
  assert.equal(saved.player.cash, 29, "cash should persist");
  assert.equal(saved.player.hunger, 0, "needs should persist");
  assert.equal(saved.lifeTasks.talked, true, "daily progress should persist");
  await page.locator("#game").evaluate(canvas => {
    const rect = canvas.getBoundingClientRect();
    const x = rect.left + (22.5 * 32 / canvas.width) * rect.width;
    const y = rect.top + (15.5 * 32 / canvas.height) * rect.height;
    canvas.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: x, clientY: y }));
  });
  assert.match(await page.locator("#response").textContent(), /开始向指定位置移动/, "tapping walkable ground should create a movement attempt");
  await page.reload();
  assert.equal(await page.locator("#wallet").textContent(), "$29", "saved cash should load after reload");
  assert.equal(await page.locator("#playerHunger").textContent(), "0", "saved needs should load after reload");
  assert.match(await page.locator("#npcDetail").textContent(), /Ethan（熟悉）/, "resident social ties should persist after reload");
  await page.evaluate(() => {
    const state = JSON.parse(localStorage.getItem("rk_smalltown_v03"));
    state.player.x = 11.5; state.player.y = 9.8; state.player.energy = 60;
    localStorage.setItem("rk_smalltown_v03", JSON.stringify(state));
  });
  await page.reload();
  await page.locator("#sleepHome").click();
  assert.equal(await page.locator("#homeSheet").isVisible(), false, "home should not open before the player reaches it");
  await page.locator("#homeSheet").waitFor({ state: "visible", timeout: 12000 });
  assert.equal(await page.locator("#homeSheet").isVisible(), true, "arrival at home should open the home interior");
  assert.equal(await page.locator("#homeInterior").isVisible(), true, "home interior illustration should render");
  assert.ok(await page.locator("#homeInterior").evaluate(el => el.width === 440 && el.height === 210), "home interior canvas should have its designed dimensions");
  const beforeSleep = await page.evaluate(() => JSON.parse(localStorage.getItem("rk_smalltown_v03")).minutes);
  await page.locator("#sleepInBed").click();
  const afterSleep = await page.evaluate(() => JSON.parse(localStorage.getItem("rk_smalltown_v03")));
  const sleptMinutes = (afterSleep.minutes - beforeSleep + 1440) % 1440;
  assert.ok(sleptMinutes >= 420 && sleptMinutes < 425, `sleep should advance at least seven hours without a large time jump (got ${sleptMinutes})`);
  assert.equal(afterSleep.player.energy, 100, "sleep should restore player energy");
  await page.locator("#closeHome").click();
  await page.evaluate(() => sessionStorage.setItem("rk_test_relocate", JSON.stringify({ x: 11.5, y: 9.8, energy: 50, pose: "standing" })));
  await page.reload();
  await page.locator("#command").fill("坐下");
  await page.locator("#send").click();
  assert.equal(await page.locator("#poseStatus").textContent(), "当前姿势：站立", "the player must remain standing while approaching the bench");
  assert.match(await page.locator("#response").textContent(), /开始走向公园长椅/, "sitting should begin with a physical approach");
  const beforeBenchArrival = await page.evaluate(() => JSON.parse(localStorage.getItem("rk_smalltown_v03")).player);
  assert.equal(beforeBenchArrival.x, 11.5, "requesting to sit must not teleport the player to the bench");
  await page.waitForFunction(() => document.querySelector("#poseStatus").textContent.includes("坐在公园长椅上"), null, { timeout: 12000 });
  const seatedPosition = await page.evaluate(() => JSON.parse(localStorage.getItem("rk_smalltown_v03")).player);
  assert.ok(Math.hypot(seatedPosition.x - 14.5, seatedPosition.y - 10.5) < 0.3, "player should sit only after physically reaching the bench");
  assert.equal(await page.locator("#standUp").isVisible(), true, "sitting should reveal the stand-up control");
  await page.locator("#standUp").click();
  assert.equal(await page.locator("#poseStatus").textContent(), "当前姿势：站立", "stand-up should restore the standing posture");
  await page.evaluate(() => sessionStorage.setItem("rk_test_relocate", JSON.stringify({ x: 14.5, y: 9.5, energy: 50, pose: "standing" })));
  await page.reload();
  await page.locator("#restPark").click();
  await page.waitForFunction(() => document.querySelector("#poseStatus").textContent.includes("坐在公园长椅上"), null, { timeout: 12000 });
  assert.equal(await page.locator("#poseStatus").textContent(), "当前姿势：坐在公园长椅上", "park rest should use the seated posture");
  const rested = await page.evaluate(() => JSON.parse(localStorage.getItem("rk_smalltown_v03")).player);
  assert.ok(rested.energy > 70, "resting on the bench should restore energy");
  await page.reload();
  assert.equal(await page.locator("#poseStatus").textContent(), "当前姿势：坐在公园长椅上", "seated posture should persist after reload");
  assert.equal(await page.locator("#standUp").isVisible(), true, "stand-up control should be restored after reload");
  await page.locator("#standUp").click();
  assert.equal(await page.locator("#poseStatus").textContent(), "当前姿势：站立", "player should be able to stand after resting");
  assert.deepEqual(pageErrors, [], "no uncaught browser errors should occur");
  console.log("Playable Alpha browser smoke test: PASSED");
  console.log("- Mobile viewport, shop purchase, inventory, eating, NPC conversation, save persistence, tap navigation, home entry, sleep time advancement, bench sitting, and standing.");
} finally {
  if (browser) await browser.close();
  await new Promise(resolve => server.close(resolve));
}
