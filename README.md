# Yeetus

An original retro pixel art platformer for iPhone Safari. The whole game is one file, `index.html`, with no libraries.

**Install on iPhone:** open the game's web address in Safari, tap Share, then Add to Home Screen. Open it once with a connection and it also works offline.

| File | What it is |
|---|---|
| `index.html` | The game. Physics values and level data are in labelled sections at the top of the script. |
| `manifest.webmanifest`, `icon-*.png` | Name and icon for the home screen |
| `sw.js` | Keeps a copy of the game on the phone for offline play |
| `test/`, `runs/` | Playwright test scripts and recorded winning runs |

The opening story plays before the first level and can be replayed with the Story button on the title screen. Its scenes are in section 12 of the script, cut to the bars of the villain's theme (`BOSS_SONG`, section 7).

Progress is stored on the phone only. The Backup button on the title screen gives a code to move it elsewhere.
