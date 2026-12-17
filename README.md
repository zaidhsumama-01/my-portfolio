# Student Portfolio

A responsive, single-page portfolio starter for an ICT/software student. It uses semantic HTML, plain CSS, and vanilla JavaScript; there is no build step, backend, or package dependency. Personal details and project content are marked with `[PLACEHOLDER]` text rather than invented.

## Run locally

From this folder, start Python's built-in static web server (use whichever Python command is installed):

```powershell
python -m http.server 8000
# Or on Windows installations with the Python launcher:
py -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). A local server is needed because project cards are loaded from `data/projects.json` with `fetch`; opening `index.html` directly may block that request. If Python is unavailable, use another static file server you already have. To stop the server, press `Ctrl+C` in its terminal.

## Structure

- `index.html`, `404.html` — portfolio and not-found page
- `css/` — theme variables, base rules, components, sections, and responsive styles
- `js/` — theme, motion, navigation/contact behavior, and project loading/filter/modal
- `data/projects.json` — project card content; add or edit entries here
- `assets/images/` — replaceable project screenshot placeholder
- `assets/icons/` — SVG favicon
- `assets/cv/CV.pdf` — starter CV PDF; replace with your own final PDF

## Personalize

The portfolio name is set to Fawwas Sumama. Search for `[PLACEHOLDER]` and other bracketed labels such as `[PROFESSIONAL EMAIL]` and replace them with accurate details. Update project entries in `data/projects.json`; each entry uses `id`, `title`, `category`, `summary`, `problem`, `contribution`, `details` (optional heading/text sections), `tools`, `screenshot`, `screenshotWebp`, `alt`, `github`, and `live`. Use absolute `https://` URLs for `github` and `live`, and image paths for `screenshot`. For optimized screenshots, set `screenshotWebp` to a WebP path; the existing SVG screenshot remains the fallback. Replace skill levels with honest labels and remove experience timeline entries that do not apply. Replace the starter CV file with your own PDF.

The contact form creates a prefilled `mailto:` draft in the visitor's email application. It does not submit to a server or collect data.

## Credits

- Typography: [Inter](https://fonts.google.com/specimen/Inter) and [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) via Google Fonts; system sans-serif fallbacks are included.
- Icons and screenshot art: original inline SVG and local SVG files created for this starter. No icon library or third-party image is used.
