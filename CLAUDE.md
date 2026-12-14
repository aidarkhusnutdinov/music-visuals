# Syncomania

Syncomania is the music-visuals studio of Ed Krasilnikov and Aidar Khusnutdinov. This repository hosts its English-language portfolio. The public site is [aidarkhusnutdinov.github.io/music-visuals/](https://aidarkhusnutdinov.github.io/music-visuals/).

## Run and publish

- From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/`. The site uses plain HTML, CSS, and JavaScript with no build step or package install.
- Run `node --check site.js` after JavaScript changes and `git diff --check` before committing. Preview visual changes in a browser at desktop and mobile widths. Use a short desktop viewport such as 1422 × 709 when checking the first screen.
- GitHub Pages publishes the repository root from `main`. The recent workflow uses a branch and pull request. After merging site changes, check the Pages deployment in Actions and verify the live site.

## Code and assets

- `index.html` contains the portfolio copy, project links, contact address, and Open Graph card. Keep asset paths relative because the live site is served under `/music-visuals/`.
- `style.css` contains the layout, breakpoints, color variables, and local Space Grotesk font. `site.js` handles the video dialog and copies the visible footer email. If the email changes, update both its visible text and `mailto:` target in `index.html`.
- Video links use `data-video="vimeo"`, `data-video="youtube"`, or `data-video="local"`. Keep `data-portrait` on portrait reels and keep a `figcaption > span` in each video figure. The player uses it for the dialog title.
- When changing `style.css` or `site.js`, update the corresponding `?v=` value in `index.html` using the first eight characters of the file's SHA-256 hash. Get it with `shasum -a 256 style.css site.js`.

## Design and content decisions

- The hero leads with **Visuals for your music.**, the orange dot, and four services on separate lines. Each service is an orange label placed like a clip on a timeline. On every page load `site.js` gives it a random shift to the right and a random width from 1 to 1.5 times its text, always inside the hero text column. The labels appear one by one from top to bottom. The studio name is visible in the header. Keep the desktop biography between the service list and the actions in visual weight.
- On desktop, keep the 9:16 Vimeo reel, its caption, and the hero contact button visible together on a typical first screen. The header stays visible while scrolling. The additional hero **Get in touch** button appears on desktop only.
- Keep **Selected work** smaller than the category headings. Work descriptions sit to the left of the media on desktop and above it on mobile.
- The featured reel is [Vimeo 1253225891](https://vimeo.com/1253225891). The cover with the apartment building is `assets/demoreel-cover-vimeo.webp`, used in both the hero and the Open Graph image. The public contact is `eduard@edcreativecoder.com`.
