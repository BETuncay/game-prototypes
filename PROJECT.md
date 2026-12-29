# Project: Hex collapse

## Goal
Find out through quick prototypes whether we can make a small, simple strategy game that stays fun until the end. Current candidate: **Hex collapse**, a roguelike in the spirit of Antiyoy, for phone and PC.

Formula: 1/3 copy of a proven game, 1/3 quality of life, 1/3 new ideas.

## What makes it fun for me
- Simplicity: everything readable at a glance, no extra numbers to remember
- Cutting a realm in two so its army starves
- Different maps and rivals that play differently

## What I don't want
- A dragging endgame, or fighting back and forth over the same spot
- Bots that cheat with extra gold. They should be smarter instead.
- Boring power-ups that only add a few percent
- Fiddly unit moves on big maps

## The game now
- Hex map, turns, 1 gold per hex, upkeep, 4 unit levels, merging, farms, towers, forts
- A run: 4 maps. After each conquest the sea falls, the map grows, bigger rivals appear, and I pick 1 of 3 powers. One life.
- A map is won at the goal shown on the bar, or when no rival is left
- Rules beyond Antiyoy: breakthrough (walk on through unguarded enemy land), knights guard weakly, capitals can be plundered, encircled free land is taken at once
- 5 rival characters: Farmer, Raider, Builder, Slicer, Vulture. From map 2 they form a pact against a leading player.
- Rivals think by Monte Carlo sampling: simulate whole turns, my reply and one more round, then score the result
- Comfort: pinch zoom, tap far away to walk over several turns, "Send all", "Next unit", undo, autosave

## Technical
- One `index.html` per prototype, plain JavaScript and canvas, no build step, no libraries
- Repository: `C:\_Repos\game-prototypes`, one folder per idea. Main version: `hex-collapse-roguelike`
- `balance.js` lets computers play whole runs. Test balance changes with it, and judge fun by playing.
- Must work by touch on a phone

## Open questions
- Are the thinking rivals hard enough, and fun to play against?
- Are the 8 powers interesting, or is one always best?
- Is map 4 still exciting, or does my lead snowball?
- Later: more events (falling ice), a daily map, human opponents

## Tried and dropped
- Ice finger (real-time, drawing loops): circling mindlessly was enough to win
- Ice finger turns (drawing loops on hexes): clear, but no excitement
