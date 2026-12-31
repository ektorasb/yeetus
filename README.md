# Thieve’s cloak

The hero is Yeetus. An original retro pixel art platformer for iPhone Safari. The whole game is one file, `index.html`, with no libraries.

**Install on iPhone:** open the game's web address in Safari, tap Share, then Add to Home Screen. Open it once with a connection and it also works offline.

| File | What it is |
|---|---|
| `index.html` | The game. Physics values and level data are in labelled sections at the top of the script. |
| `manifest.webmanifest`, `icon-*.png` | Name and icon for the home screen |
| `sw.js` | Keeps a copy of the game on the phone for offline play |
| `test/`, `runs/` | Playwright test scripts and recorded winning runs |

On the very first launch the player creates and names the hero (Yeetus, if no other name is typed; `hero()` in the script): male or female, hair, hat or no hat, beard, skin and eyes. The choice is made once and kept with the progress. The lists of choices are in section 3 of the script, the screen in section 11.

The home screen is a map: tap a level to walk there, tap PLAY (or the level again) to start. Each level has a `map` entry with its place and landmarks; section 13 of the script draws them.

The opening story plays before the first level and can be replayed with the Story button on the map. Its scenes are in section 12 of the script, cut to the bars of the villain's theme (`BOSS_SONG`, section 7).

Chapter 1 ends with level 4 and its boss, the crystal golem. Its rules, talking scenes and drawing are in section 14; its numbers (hits, speeds, warning times, whether a lost fight goes on in front of the hall) are at the end of the physics values in section 1. `test/boss.js` checks the rules, `test/bossbot.js` and `test/bosshuman.js` fight it.

Chapter 2, levels 5 to 8, is the sky harbor. In its levels Yeetus can glide (keep holding Jump) and throw energy balls without a limit (one for every press of Ability); chapter 1 is played without both. The map has one page per chapter. New map characters: `V` a flying ship (its size and path are in the part's `ships` list), `<` `>` side wind, `r` a rolling barrel, `k` a kite. Level 8 ends with Captain Skarl, section 15 of the script, numbers `CAP_*`, `KEG_*`, `BALL_*`, `BOAT_*`, `GALE_*` in section 1. `test/plan5.js` finds winning runs, `test/goals5.js` checks the idols, `test/gift.js` the two powers, `test/captain.js`, `test/capbot.js` and `test/caphuman.js` the fight, `test/plan8.js` plays level 8 whole. `test/kite.js` checks the kites' rules (they only hurt while they dive, and landing on one always works), `test/kitefair.js` whether every dive can be avoided, `test/boxhigh.js` whether a short jump reaches every box, `test/shards.js` and `test/streams.js` whether every sun shard can be collected, also from the wind.

From chapter 3 on Yeetus can also dash: tap left or right twice, on the ground or in the air (once per jump). For a moment he shoots straight ahead without falling and nothing can hurt him. Numbers `DASH_*` in section 1, rules in `feelTap` and `startDash` (section 5). `dash: true` in the entry of an earlier level switches it on there, for trying things out. `test/dash.js` checks the rules with real touches, `test/dashwall.js` how high one wall can be climbed, `test/plandash.js` is a bot that dashes. The test scripts open another page than `index.html` when `PAGE` holds its path.

Chapter 3, levels 9 to 13, is Clockwork City. Its machines move to the beat of the level's own tune: a level's `bpm` sets the beat, `BEAT` is its length, `G.m` the time of the machines, and `Snd.follow` keeps the music with them. New map characters: `O` a great gear that carries Yeetus, `T` a press, `Y` a clock hand, `v` a steam vent, `U` the stop bell, `d` a sky drum, `W` a weight plate; monsters `b` Tickbug, `g` Brass Guard, `q` `Q` Cuckoo, `A` Alarmling, whose bang breaks cracked walls and lights a seal. `@` is a ceiling (ground `#` grows a rocky underside that would fill a tunnel). Only two places need a jump and a dash together: "Mind the gap" in level 10 and "The mainspring" in level 13. `test/clockwork.js` checks the rules, `test/plan9.js` finds winning runs, `test/goals9.js` checks the idols, `test/map.js` draws a whole level.

Level 13 ends with Professor Grumbolt in a walking clock, section 16, numbers `INV_*`. The whole fight is cut to ektoras's song (`CLOCK_SONG`, the second long line at the end of `index.html`): `CLOCK_ONE` and `CLOCK_TWO` say at which bar which attack begins, `b.pos` is the moment of the song and `Snd.at` keeps the sound there, also when the song jumps to the part where time runs backwards. `test/clocksong.js` measures how far apart the two are, `test/clockbot.js` and `test/clockhuman.js` fight it. The magic clock Yeetus wins there does nothing yet; it is meant for chapter 4.

Every level has one checkpoint, the bonfire with a banner (map character `H`), close to its middle; nothing in the game says so. Once Yeetus is past it, falling or losing his last form brings him back there; after losing the last form the level is as it was when he reached it, and the clock runs on. Before it, the level starts over. A lost boss fight also goes back to the checkpoint; `BOSS_RETRY` in section 1 adds an extra fire (`K`) in front of the boss's hall instead. `test/checkpoint.js` checks all of this in every level, `test/after.js` that the level can still be finished from there.

Every boss has its own music (section 7). Captain Skarl's, "Throwdown" (`SKARL_SONG`), is made of notes and played live by its own instruments (`Band`). The golem's (`GOLEM_SONG`) is an MP3 written as text in one very long line at the very end of `index.html`; if it can't be read, the villain's theme plays instead. `test/bossmusic.js` checks that both start and stop, `test/bosssongs.js` measures how loud they are.

The rules and the levels count in units, 16 to a tile. The drawing (sections 3, 8, 9 and on) counts in screen dots, 24 to a tile (`A`), and shows 270 dots, or 180 units, from top to bottom (`VH`, `HIGH`). `Z` = 1.5 turns one into the other, `inUnits` draws a piece in units. Yeetus is built from a skeleton with one pose per movement; the cloak and the scarf are cloth that moves by itself. `moveCamera` looks ahead, down in a fall and up in a climb. If a phone can't keep up, `watchSpeed` leaves out the sunbeams. `test/replay.js` makes a sheet of pictures from a recorded run, `test/talk.js` and `test/screens.js` of the talking scenes and menus, `test/sheet.js` of the story; `test/blind.js` lists landings that come into view late, `test/speed.js`, `test/slow.js` and `test/canvases.js` check time and memory.

Progress is stored on the phone only. Settings (on the map and in the pause menu) holds music, sound effects, button size, swapped sides, simple light effects and the backup code, which moves the progress elsewhere. The settings themselves stay on the phone. Typing `FRESH START` in place of a backup code starts the whole game over, `OLD GAME` brings the earlier progress back; `test/create.js` checks both. `test/settings.js` checks them.

With the game's music off, the game asks the iPhone for sound that mixes, so music or a video from another app plays on; with it on, the game takes the sound for itself (`loud`, section 7). `test/othermusic.js` checks what is asked for.
