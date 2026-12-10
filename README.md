# sachmii.github.io

Personal website of Sehmuel Wagner, built with [Astro](https://astro.build) and hosted on GitHub Pages.
Static HTML, no cookies, no tracking, fonts served from the site itself.

**Design:** an editorial layout with an animated trajectory scene in the hero. The scene is a toy version
of what my research project measures: a "model" keeps re-planning (dashed line), has a favourite side and
never steers back to the lane centre, so the car (solid line) slowly drifts out of its lane while the page
counts the *time in lane*.

---

## 1. Run it locally

Requires Node.js 22.23 or newer (`node -v`).

```bash
npm install        # once: installs Astro and the fonts into node_modules/
npm run dev        # development server at http://localhost:4321
```

In dev mode the page reloads on every save. **Yellow TODO boxes** show open items from the content files.
They appear only locally and are never part of the production build.

```bash
npm run build      # builds the final site into dist/
npm run preview    # serves dist/ locally: exactly what goes live, without TODOs
```

`npm run build` stops with a clear message if a content file has a missing or wrong field (for example no
`title` or an invalid date). That is intentional.

## 2. What each file does

```
astro.config.mjs          Base configuration (domain, static output)
src/site.config.ts        Personal data: name, email, links, CV
src/content.config.ts     Which fields each content file must have (schemas)

src/content/projects/*.md Projects as case studies (one file = one project page)
src/content/news/*.md     Short dated news, one file per entry
src/content/publications/ Publications (section stays hidden while all entries are draft: true)
src/content/now/now.md    "Now" block at the top of the home page
src/data/timeline.yaml    Experience, education, teaching

src/pages/index.astro     Home page: section order, about text, research interests
src/pages/projects/[...slug].astro   Template for every project page
src/pages/privacy.astro, imprint.astro, 404.astro

src/layouts/Base.astro    Frame of every page: <head>, header, footer, fonts
src/components/           Reusable building blocks
  Hero.astro              First screen (name, question, links)
  TrajectoryScene.astro   The road scene (static SVG + animation, open/closed-loop switch)
  Journey.astro           Experience as a road: filters and a scroll-linked car
  Illustration.astro      Drawn project diagrams (animate on hover)
  ProjectCard.astro       Project card on the home page
  EmailLink.astro         Email link assembled in the browser (spam protection)
  Todo.astro              The yellow dev-only notes
src/scripts/road.ts       Road geometry (used at build time AND in the browser)
src/scripts/content.ts    Sorting, filtering (drafts, future dates), date format
src/styles/global.css     Colours, fonts, spacing: all design tokens at the top in :root

public/                   Copied as is: favicon.svg, robots.txt, later cv.pdf
.github/workflows/deploy.yml   Builds and publishes the site on every push to main
```

### How an `.astro` file works

The code between the `---` fences at the top is JavaScript/TypeScript that runs **only at build time**,
for example to load content. Below it is HTML with `{expressions}`. A `<style>` block applies only to that
component; a `<script>` block runs in the browser. As a result the site ships almost no JavaScript: only
the theme toggle, the email link and the hero animation.

### The hero scene

The picture is written into the HTML as a finished SVG at build time, so it is visible immediately and
works without JavaScript. The script then animates it, but only if:

- the visitor has **not** enabled `prefers-reduced-motion`,
- the scene is on screen and the tab is visible.

Parameters to play with are in `TrajectoryScene.astro`: `speed`, the bias values in `reset()`, and
`replan()`, which re-plans every 0.6 s. The shape of the road is defined in `road.ts` (control points `P`).

## 3. Editing content

**News:** create a file such as `src/content/news/2027-01-main-comparison.md`:

```md
---
date: 2027-01-20
---
Finished the main comparison of four driving VLAs. [Read more](/projects/driving-vla-evaluation/)
```

Entries dated in the future appear on their date; the GitHub Action rebuilds the site every morning.

**Projects:** copy an existing file in `src/content/projects/` and adjust the fields. `kind: research`
gives a large card with an image area, `kind: engineering` a compact one. `order` sets the position,
`draft: true` hides the project on the live site.

**Images and videos in projects:**
- Cover image: put it in `src/assets/` and set `cover: ../../assets/carla.jpg` and `coverAlt: "…"` in the
  front matter. Astro generates suitable sizes automatically.
- Without a cover, `illustration: pipeline` or `illustration: audio` shows a drawn diagram
  (`src/components/Illustration.astro`). A real cover always takes precedence.
- Portrait: replace `src/assets/portrait.jpg` (4:5 works best; strip location metadata first).
- GIFs and videos: put them in `public/media/` and write directly in the Markdown:
  ```html
  <figure>
    <video src="/media/run.mp4" autoplay muted loop playsinline></video>
    <figcaption>Closed-loop drive in CARLA.</figcaption>
  </figure>
  ```
  Prefer MP4 over GIF; the file is roughly ten times smaller. To convert:
  `ffmpeg -i in.gif -movflags faststart -pix_fmt yuv420p -vf "scale=1280:-2" out.mp4`

**First publication:** fill in `src/content/publications/example.md` and set `draft: false`. The
Publications section then appears automatically.

**Experience:** edit `src/data/timeline.yaml`. Leave out `end` while something is ongoing; set
`expected: true` for an expected graduation date. Entries that start in the future are labelled
"upcoming" automatically.

**CV and link preview:** both are generated from the site's own content. The CV is the page `/cv/`
(`src/pages/cv.astro`, which also holds the skills list); the LinkedIn/Slack preview image is
`src/pages/social-card.astro`. After changing content, run

```bash
npm run export
```

This builds the site and uses Chrome to write `public/cv.pdf` and `public/og.png`. Commit both files.
The "CV (PDF)" link in the hero appears as soon as `public/cv.pdf` exists.

## 4. Deployment (GitHub Pages)

The repository is named `sachmii.github.io`, so the site is served at the root of
`https://sachmii.github.io`. Under **Settings → Pages → Build and deployment → Source**, **GitHub
Actions** is selected.

Every push to `main` runs the workflow "Deploy to GitHub Pages" (tab **Actions**). After about a minute
the new version is live. The workflow also runs once a day, so dated news entries and "upcoming" labels
stay current without a new commit, and it can be started by hand with **Run workflow**.

Day-to-day workflow: check the change locally with `npm run dev`, then commit and push.

**Own domain (optional).** To move from `sachmii.github.io` to e.g. `sehmuelwagner.com`:

1. Buy the domain from any registrar.
2. At the registrar, add DNS records: four `A` records for the bare domain pointing to
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, and a `CNAME` record
   for `www` pointing to `sachmii.github.io`.
3. Create `public/CNAME` containing just the domain (one line, e.g. `sehmuelwagner.com`).
4. Set `site` in `astro.config.mjs` to `https://sehmuelwagner.com`, run `npm run export`, commit and push.
5. In **Settings → Pages**, enter the domain under **Custom domain** and tick **Enforce HTTPS** once the
   certificate is ready. Then update the links on LinkedIn, GitHub and in your applications.

## 5. Quality checks

- **Keyboard:** tab through the page; focus must be visible, and "Skip to content" comes first.
- **Reduced motion:** with "Reduce motion" enabled in the operating system, the hero scene must stand still.
- **Lighthouse:** run it in Chrome DevTools against `npm run preview` or the live site; aim for 95+ in every
  category. Last run (Dec 2026): mobile 98 / 100 / 100 / 100, desktop 100 in all four categories.
- **Images:** every image has alt text; videos are muted and have a caption.
- **Privacy:** the site loads no external resources. Adding embeds (e.g. YouTube) or analytics requires
  updating `src/pages/privacy.astro`.

## License

No license: all rights reserved. The source is public for transparency, but the texts and content may
not be reused.
