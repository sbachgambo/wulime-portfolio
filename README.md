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
- `main.js` — all motion, ~250 lines, no libraries
- Google Fonts (Space Grotesk + Inter) are the only external request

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

Scroll reveal, word-by-word headline lift, typing role rotator, animated
counters, cursor-tracked card spotlight, portrait tilt, self-drawing timeline,
scroll progress bar, infinite marquee.

All of it sits behind `prefers-reduced-motion: reduce` — with motion disabled the
site is fully readable and every element renders in its final state.

## Images

`images/` holds only the cropped and redacted screenshots — `site-*.png` for
websites, `sys-*.png` for internal systems.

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
