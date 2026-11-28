# Beyond the Classroom

Favour James's site for statistics students: written content, webinars, interviews and events.
It is a plain static site: HTML pages, one CSS build, no framework and no server.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `about.html` | Mission & About (founder's note) |
| `archive.html` | Written Content Archive |
| `webinars.html` | Webinars & Videos |
| `interviews.html` | Interviews |
| `events.html` | Events & Roadmap |
| `404.html` | Not-found page |

## Updating content (no build needed)

All posts, webinars, interviews and events live in **`assets/data.js`**.
Add a new object to the right list and save. A "Manage / Add Content" helper that generates the snippet is built in but hidden: to bring the
button back, remove the comment markers around "Portfolio Updates" in the footer in `assets/app.js`.

## Changing the design

Styling uses Tailwind, pre-built into `assets/tailwind.css` so visitors don't download Tailwind itself.
If you add or change Tailwind classes in any `.html` file or `assets/app.js`, rebuild:

```bash
npm install          # first time only
npm run build:css    # or: npm run watch:css while editing
```

Hand-written styles and animations are in `assets/styles.css`; header, footer and all motion are in `assets/app.js`.

## Images

`images/` holds only what the site serves: the portrait as WebP (480px and 960px), the favicon,
the home-screen icon and `og-image.jpg` (the preview shown when the link is shared).

## Previewing locally

```bash
python3 -m http.server 4321
# open http://localhost:4321
```

## Deploying (Vercel)

No build step: Vercel serves the files as they are. `vercel.json` gives clean URLs (`/archive`).
`.vercelignore` keeps `node_modules/` and the build tooling off the live site.

After the first deploy, change `og:image` in the six pages from `/images/og-image.jpg` to the full
address (for example `https://your-domain.com/images/og-image.jpg`), because WhatsApp and LinkedIn
need a full URL to show the preview image.
