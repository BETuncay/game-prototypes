# Hex collapse

Turn-based hex strategy against two computer rivals, close to Antiyoy. Land earns gold, units cost upkeep, and a realm cut off from its capital starves.

**Rules that differ from Antiyoy** (first four have a switch on the start screen)

- Breakthrough: a unit walks on through unguarded enemy land, up to 4 hexes a turn
- Ram knight: beats everything, guards like a peasant
- Plunder: capturing a capital gives you its gold
- Early win: start your turn with 60% of the island
- Merging is free if the unit you merge into has not moved yet

**Known gaps:** rivals never merge units and do not plan ahead. One island size, no levels.

**Next idea:** the ice finger as an event, announced two rounds ahead, that destroys a patch of the map.

`node balance.js` plays computer-only games and compares the rule sets.
