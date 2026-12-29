# Hex collapse: roguelike

Built on [hex-collapse](../hex-collapse). Conquer a small island, then the sea falls, new land appears and bigger rivals are waiting. Four maps, one life, one power after each map.

**New compared to hex-collapse**

- The map grows four times. You keep your land, army and up to 40 gold.
- Island shapes: round, long, with a lake, with a bay, three-armed, tied together by narrow bridges
- Chests give 15 gold once. Gold veins (5 a turn) are an option on the start screen, off by default.
- Encircling: free land that no rival touches becomes yours at once (lakes and coast count as a border)
- Pines spread slowly, palms spread fast along the coast. Cutting either gives 3 gold.
- Five rival characters: Farmer, Raider, Builder, Slicer, Vulture. Rivals can merge units.
- Marching orders: tap far away and a unit walks there over several turns. "Send all" moves every free unit. Tap a unit twice and it stays put.
- From map 2 on, rivals form a pact against you once you get ahead
- Rivals never cheat: same income and rules as you. They think ahead instead (see below).
- Powers that change the rules (boats, defectors, domino, siege, archers and others) instead of small bonuses
- Zoom, pan, "Next unit" button, automatic saving in the browser

**How rivals think** (`ai` in the script)

Monte Carlo sampling: a rival plays up to 24 complete turns in its head, each with a slightly different style, then simulates your reply and one more round. `worth` scores the result (land, income, gold, army, starvation risk), and the best turn is played.

Duels on the same maps with equal income, against the old move-by-move bot: 136 of 160 won. With an earlier 12-plan version it was 53 to 47 against a bot with 30% extra income. Taking the worst of 2 or 3 replies (minimax) was not better: 129 and 132 of 160. Classic alpha-beta does not fit, because one turn is dozens of moves in any order.

**Tuning:** `PLAN` sets the size and strength of each map, `CH` the rival characters, `PERK` the powers.

**Known gaps:** income can still snowball late, and difficulty was only tuned with a simple bot.

`node balance.js 24 smart habit` simulates 24 runs (rivals: `smart` or `easy`, player: `smart` or `habit`).
