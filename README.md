# Shailendra Malviya — Portfolio

Personal portfolio of **Shailendra Malviya**, Full Stack Developer (React.js · Next.js · TypeScript · Python · AI Integration).

Built with **React 19, TypeScript, Vite, Tailwind CSS v4 and Motion**.

## Features

- Hero with rotating headline, cursor spotlight, interactive 3D code card and animated stats
- Categorised skills bento grid with technology icons (no made-up percentages)
- Scroll-linked experience timeline with live “time in role” durations
- Filterable project showcase with illustrative UI mockups and accessible detail modals
- Command menu (<kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd> or <kbd>/</kbd>) for quick navigation and actions
- Dark / light theme with a circular reveal transition, saved per visitor
- Responsive from 320 px phones to wide desktops
- Accessible: semantic landmarks, skip link, focus-trapped dialogs, keyboard support, `prefers-reduced-motion` respected
- SEO ready: meta description, Open Graph + Twitter cards, JSON-LD `Person` schema, 1200×630 social preview image

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build locally
npm run lint
```

## Make it yours — edit content in two files

| File | What lives there |
| --- | --- |
| [`src/data/site.ts`](src/data/site.ts) | Name, title, location, education, **contact links**, **site URL** (also used for SEO tags) |
| [`src/data/portfolio.ts`](src/data/portfolio.ts) | About summary, skills, experience, projects, hero phrases, stats |

### Before you share the link

1. **Add your links** in `src/data/site.ts` → `links`: `email`, `linkedin`, `github` (and optionally `phone`).
   Any link left empty is hidden automatically, so nothing ever points at a placeholder.
2. **Add your resume**: copy the PDF into `public/` (e.g. `public/Shailendra-Malviya-Resume.pdf`) and set
   `links.resume = '/Shailendra-Malviya-Resume.pdf'`. This turns on the “Download resume” buttons.
3. **Deploy**, then set `site.url` (e.g. `https://shailendramalviya.vercel.app`) and redeploy. This makes LinkedIn,
   WhatsApp and X show the preview card when you paste your link.
4. Check the preview with [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).

### Social preview image

`public/og-image.png` and `public/apple-touch-icon.png` are rendered from the HTML templates in [`scripts/`](scripts/).
After editing a template, regenerate them with a locally installed Chrome or Edge:

```bash
npm run images
```

## Deploy

The site is a static build (`dist/`), so it runs on any static host.

- **Vercel** (recommended): import the repository at vercel.com → framework preset *Vite* → Deploy.
- **Netlify**: build command `npm run build`, publish directory `dist`.
- **GitHub Pages**: works best from a `<username>.github.io` repository. For a project page such as
  `/<repo>/`, set `base: '/<repo>/'` in `vite.config.ts`.

## Project structure

```
src/
  data/          site.ts (profile + links) · portfolio.ts (all section content)
  components/    one file per section + ui/ primitives (Section, SpotlightCard, Reveal…)
  context/       app-wide theme, command menu and toast state
  hooks/         theme, active section, dialogs, clock
  lib/           small utilities
scripts/         social image templates + renderer
```
