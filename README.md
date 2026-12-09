# A Little Book of Us — Birthday Website

A static sunflower-themed birthday scrapbook. It uses plain HTML, CSS and JavaScript, so there is no build step.

## Files
- `index.html` — page structure
- `style.css` — styling and book/cake animations
- `script.js` — interactions and memory content
- `images/` — the four scrapbook photographs
- `music/` — optional folder for a music file

## Put it on GitHub Pages
1. Create a new GitHub repository (a public repository is the simplest option for GitHub Pages).
2. Upload **all the contents of this folder** to the repository root. Make sure `index.html` is at the top level, not inside another folder.
3. Open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/(root)`, then Save.
5. Wait for GitHub Pages to publish the site.

## Interactions
- Press the sunflower on the welcome screen. The book starts opening immediately; there is no artificial wait before the animation.
- The cover can also be tapped.
- Use Previous / Next to move through the four memories.
- After the fourth memory, the cake appears. Tap it to reveal the birthday message.

## Optional background music
The website currently works without music. If you want to add a song you have permission to publish, place the audio file at `music/background.mp3` and add an audio player in `index.html`. A public GitHub Pages site makes uploaded audio publicly accessible.
