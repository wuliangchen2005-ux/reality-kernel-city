# Playable Alpha — Quick Start

## Launch
Open `game.html` in a modern mobile or desktop browser. The current build is a single-page, client-side prototype. Progress is stored in that browser's local storage.

## Controls
- Mobile: hold the on-screen directional pad to walk.
- Desktop: use WASD or the arrow keys.
- Tap/click a resident on the map or select a resident in the nearby list to inspect them.
- Use **互动 / 交谈** or the free-text command box to start a conversation.

## Daily-life loop
1. Go to the Corner Store.
2. Buy a sandwich, coffee, or bottled water.
3. Eat or drink from the life panel.
4. Visit the park and rest when needed.
5. Talk to one of the residents.
6. Complete all four daily objectives to receive the small daily reward.
7. Return to the home district and sleep when energy is low.

## Simulation behavior
- The town clock advances while the world is running.
- Player hunger and energy change with world time.
- Residents continue their schedules and needs while the player moves, rests, or sleeps.
- Sleeping and resting fast-forward the town in one-minute simulation steps; NPC updates continue during those steps.
- Player cash, needs, inventory, resident state, and daily objective progress are saved locally.

## Current limitations
- The convenience store is currently a functional shop screen, not a walkable interior.
- Homes and workplaces are represented as map destinations, not full interiors.
- Dialogue is rule-based and does not yet use the SiliconFlow API.
- The town is a small prototype map, not the full Des Moines-scale world.
- Automated Chromium coverage checks the mobile viewport, store purchase, item use, NPC conversation, and save persistence. It is not a real-device test on every Android browser.
