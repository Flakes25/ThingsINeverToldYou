# Things I Never Told You

A quiet, anonymous message board on a globe. People leave a letter they never sent, and it appears as a small torn-paper scrap on a paper globe sitting on a lamplit desk. Visitors can spin the globe, click a letter to read it, and light a candle to say "I felt this."

This is a front-end prototype. It runs in the browser with no build step, but letters are **not saved yet** (see [What's still placeholder](#whats-still-placeholder)).

## Features

- **Live view:** a spinning paper globe with drifting popups of newly sent letters, a running letter count, zoom, and a "Random letter" button.
- **Leave a message:** click the globe to choose a spot, add an optional name and an optional "To" line, then either **Put on globe** or **Tear it**.
- **Torn letters:** tearing a letter rips it in two, and it joins the papers orbiting the globe, where anyone can click it to read.
- **Reading a letter:** opens centered over a blurred background, with a wax seal and an "I felt this" candle. Lit letters glow brighter on the globe.
- **Send animation:** the letter folds into an envelope, is sealed, and flies to its spot.
- **Sound:** paper rustle effects and optional ambient background music, with a mute button (♪).
- **About screen** on first visit, reopened from the About link.
- Works on desktop and phones. Mouse wheel, pinch, and the +/- buttons zoom.

## Files

```
index.html     page structure
style.css      all styling
app.js         globe, letters, animations, sound
assets/        put your music here (see below)
README.md      this file
```

## Run it locally

Open `index.html` in a browser. No install is needed.

If you prefer a local server (needed once you add a database or load audio files in some browsers):

```
npx serve
```

## Deploy on Vercel

1. Put the folder in a GitHub repository:
   ```
   git init
   git add .
   git commit -m "first version"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```
2. On vercel.com choose **Add New > Project**, pick the repository, and press **Deploy**. No settings need changing.
3. Later updates: `git add .`, `git commit -m "message"`, `git push`. Vercel redeploys automatically.

You can also run `npx vercel` inside the folder.

## Add background music

1. Put your track in `assets/`, for example `assets/ambient.mp3`. Use music you have the rights to.
2. In `app.js`, find this line and set the path:
   ```js
   var MUSIC_SRC='assets/ambient.mp3';
   ```
3. Music fades in when a visitor presses **Open the letters**. Browsers block sound that starts by itself, so it needs that first click. The ♪ button mutes everything.

If `MUSIC_SRC` is left empty, a soft generated drone plays instead.

## Customize

All in `app.js`:

| What | Where to look |
| --- | --- |
| Sample letters on the globe | `var msgs=[` |
| Letters that arrive in the Live view | `var inc=[` |
| Torn letters orbiting the globe | `var tornSeed=[` |
| Starting letter count | `setCount` (the `1260+` number) |
| Seal colors | `var SEALS=[` |
| Music file | `var MUSIC_SRC` |

Colors and layout are in `style.css`.

## What's still placeholder

- **Letters are not saved.** Everything people write disappears on refresh. The letters that arrive in the Live view, the orbiting torn papers, the candle counts, and the letter count are made-up samples.
- **Coastlines are hand-drawn** and approximate. Real map data (for example Natural Earth) would make them accurate.
- **No moderation.** Do not connect this to a public database without it.

## Suggested next steps

1. **A database** (for example Supabase) so letters are stored and appear live for everyone.
2. **Moderation:** a report button, a bad-word filter, rate limits, and a way to delete letters.
3. **Privacy:** round each letter's location to the nearest city so nobody can be pinpointed.
4. **Real coastlines** from map data.
5. **Share links** for individual letters.
6. A calm support note under the writing box with a help line, since people will write about grief and regret.
7. Split `app.js` into smaller files (globe, letters, sound, database) as it grows.

## Notes

- Built with plain HTML, CSS, and JavaScript. No frameworks or libraries.
- Tested in a simulated browser. Test on real phones and several browsers before launching.
- Add a license and your name or credit here before publishing.