# Majd Matar — Developer Profile

A dark, modern, single-page portfolio for a fullstack developer. Built from scratch with
semantic HTML, modern CSS and a small amount of vanilla JavaScript — no framework, no build
step, no dependencies.

## Run it

The folder lives at `/Applications/MAMP/htdocs/p`, so with MAMP running the site is available at:

```
http://localhost:8888/p/
```

(MAMP's default Apache port is 8888. If you changed it, adjust the URL.)

You can also run it with any static server:

```bash
cd /Applications/MAMP/htdocs/p
python3 -m http.server 8765
# open http://localhost:8765
```

## Files

| File | Purpose |
| --- | --- |
| `index.html` | All page content, metadata and inline SVG icons |
| `styles.css` | Design tokens, layout, components, motion and responsive rules |
| `script.js` | Scroll reveals, active nav, mobile menu, project dialogs, copy-email |
| `README.md` | This file |

## What's included

- **Hero** with an availability pill, animated code editor and monogram-style stats chip
- **Infinite tech marquee** (pauses on hover, disabled for reduced motion)
- **About** section with a sticky profile card, service list, stat strip and toolkit
- **Selected work** cards with hand-built CSS UI previews; each opens a native `<dialog>`
  case study with problem, build notes, impact and tech stack
- **Testimonial**, **experience timeline** and a large **contact** section
- **Accessible & responsive** from 320px up: skip link, semantic landmarks, visible focus
  states, labelled controls, AA-contrast text, reduced-motion support and no-JS fallback
- **No tracking, no cookies, no dependencies** (only Google Fonts is loaded remotely)

## Make it yours

1. **Name and identity** — replace `Majd Matar` in the `<title>`, meta tags, JSON-LD, hero
   kicker, profile card and footer. The `MM` monogram appears in the nav and profile card.
2. **Email** — `maaajd5@gmail.com` is set in the `mailto:` links, the copy button's
   `data-email`, and the JSON-LD block. Update those spots if it changes.
3. **Social links** — GitHub (`https://github.com/maajd12/`) and LinkedIn
   (`https://www.linkedin.com/in/maaajd5/`) are set in the hero, profile card, contact
   section, and JSON-LD `sameAs`.
4. **Projects** — the visible card copy lives in `index.html` inside `.work-grid`. The
   case-study content is the `projectData` object near the top of `script.js`. Replace the
   sample projects or add a new key and a matching card with `data-project="your-key"`.
5. **Stats, services and experience** — edit the text directly in `index.html`.
6. **Colors and type** — everything is driven by the custom properties at the top of
   `styles.css` (`--bg`, `--mint`, `--indigo`, `--grad`, fonts, radii).
7. **Motion** — elements animated on scroll use `data-reveal` plus an optional
   `style="--delay:80ms"`. Remove the attribute to opt an element out.

### Before publishing

The projects, experience entries, testimonial, stats and contact details are realistic
**sample content**. Replace them with your own, then double-check the social URLs and email.

## Notes

- The layout switches to a featured horizontal project card between 721–980px and to a
  single-column stack below that.
- Project modal uses the native `<dialog>` element, so `Esc` and focus management work out of
  the box.
- Scroll reveals only run when JavaScript and `IntersectionObserver` are available; without
  them, all content is visible immediately.
- For a fully offline build, self-host the Instrument Sans / Instrument Serif / JetBrains Mono
  font files and replace the Google Fonts `<link>` tags.
