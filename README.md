# Yeetus

An original retro pixel art platformer for iPhone Safari. The whole game is one file, `index.html`, with no libraries.

**Install on iPhone:** open the game's web address in Safari, tap Share, then Add to Home Screen. Open it once with a connection and it also works offline.

| File | What it is |
|---|---|
| `index.html` | The game. Physics values and level data are in labelled sections at the top of the script. |
| `manifest.webmanifest`, `icon-*.png` | Name and icon for the home screen |
| `sw.js` | Keeps a copy of the game on the phone for offline play |
| `test/`, `runs/` | Playwright test scripts and recorded winning runs |

The home screen is a map: tap an island to walk there, tap PLAY (or the island again) to start. Each level has a `map` entry with its place and landmarks; section 13 of the script draws them.

The opening story plays before the first level and can be replayed with the Story button on the map. Its scenes are in section 12 of the script.

Progress is stored on the phone only. The Backup button on the map gives a code to move it elsewhere.
