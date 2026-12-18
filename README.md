# sachmii.github.io

[![Deploy to GitHub Pages](https://github.com/sachmii/sachmii.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/sachmii/sachmii.github.io/actions/workflows/deploy.yml)

Source of my personal website: **[sachmii.github.io](https://sachmii.github.io)**

[![Preview of the website](public/og.png)](https://sachmii.github.io)

I'm Sehmuel Wagner. This site collects my research on evaluating driving vision-language-action models,
my engineering projects, my experience and my CV.

## Highlights

- **Animated hero scene.** A toy version of what my research measures: a "model" keeps re-planning
  (dashed line) and has a favourite side, so the car (solid line) slowly drifts out of its lane while the
  page counts the *time in lane*. The scene is rendered as a static SVG at build time and animated
  afterwards. It works without JavaScript and stands still when `prefers-reduced-motion` is set.
- **Experience as a road.** The timeline is drawn as a road with filters and a car that follows your
  scroll position.
- **Content as Markdown.** Projects, news and publications are Markdown files with typed front matter.
  The build fails if a field is missing or wrong.
- **CV and link preview from the same content.** `/cv/` and the social preview image are ordinary
  pages, exported to `cv.pdf` and `og.png` with headless Chrome.
- **Privacy and speed.** The output is static HTML with no cookies, no tracking and no external
  requests. Fonts are self-hosted, and very little JavaScript is shipped. Lighthouse (Dec 2026):
  98 / 100 / 100 / 100 on mobile and 100 in every category on desktop.

## Tech stack

[Astro](https://astro.build) 7, TypeScript, plain CSS with design tokens, and self-hosted fonts (Fraunces,
Inter, JetBrains Mono). The site is deployed to GitHub Pages by GitHub Actions.

## Run it locally

Requires Node.js 22.23 or newer.

```bash
npm install
npm run dev        # dev server at http://localhost:4321
npm run build      # static build in dist/
npm run preview    # serve the production build
npm run export     # build, then render public/cv.pdf and public/og.png with Chrome
```

## Structure

```
src/
  content/          Projects, news, publications, "now" block (Markdown)
  data/timeline.yaml Experience, education, teaching
  pages/            Home, project pages, CV, social card, privacy, imprint, 404
  components/       Hero, TrajectoryScene, Journey, ProjectCard, Illustration, …
  scripts/          Road geometry (shared by build and browser), content helpers
  styles/global.css Design tokens and global styles
  site.config.ts    Name, links, contact
public/             Static files (favicon, cv.pdf, og.png, robots.txt)
scripts/export.mjs  CV and preview-image export
.github/workflows/  Build and deploy on push to main, plus a daily rebuild
```

The daily rebuild publishes news entries that are dated in the future on their date and keeps the
"upcoming" labels current.

## License

No license, all rights reserved. The source is public for transparency. You are welcome to look at how
the site is built, but please don't reuse the texts, images or personal content.
