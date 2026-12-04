# wulime-portfolio

Personal portfolio site for **Gambo Cosmos Wulime** — Development & Operations
professional, ICT & Business Process Automation specialist, trainer, and
lifestyle & personal development coach. Abuja, Nigeria.

**Live:** _not yet deployed_

---

## Stack

Hand-written HTML, CSS and vanilla JavaScript. No framework, no build step, no
dependencies. Open `index.html` in a browser and it runs.

- `style.css` — one stylesheet: design tokens, components, print styles
- `main.js` — menu, scroll reveal, project filters, copy-email; ~140 lines, no libraries
- Google Fonts (Geist, Geist Mono) are the only external request

## Design

Modern product UI: zinc-black base (`#09090b`), one electric-lime accent
(`#c8f03c`), Geist + Geist Mono, hairline borders, bento cards and dot grids.
Project screenshots sit in browser-window frames; the home page includes a
small diagram of how the systems are wired. All text meets WCAG AA contrast;
tokens and their ratios are at the top of `style.css`.

## Pages

| File | Purpose |
|------|---------|
| `index.html` | Hero, capabilities, stats, featured work |
| `about.html` | Bio, toolkit, AI-assisted development, competencies |
| `experience.html` | Role timeline and working process |
| `projects.html` | Filterable grid — automation systems, custom builds, WordPress |
| `education.html` | Degrees and certifications |
| `cv.html` | Full CV, styled for screen and print-to-PDF |

## Motion

One quiet fade-up as sections scroll into view, and small hover states on
links and project thumbnails. Content is visible without JavaScript; the reveal
only applies once a `js` class is set on `<html>`.

All of it sits behind `prefers-reduced-motion: reduce` — with motion disabled the
site is fully readable and every element renders in its final state.

## Images

`images/` holds only the cropped and redacted screenshots — `site-*.webp` for
websites, `sys-*.webp` for internal systems.

The raw captures are **deliberately gitignored**. Some contain client financial
figures and live internal URLs, and git history is permanent. See `.gitignore`
before changing this.

## Development

No tooling required:

```bash
# open directly
start index.html

# or serve, if you want correct relative-path behaviour
python -m http.server 8000
```

## Deployment

Static — deploy anywhere. GitHub Pages, Netlify, Cloudflare Pages, or any
shared host: upload the folder, no build required.
