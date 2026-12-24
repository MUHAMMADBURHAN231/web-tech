# Muhammad Burhan: portfolio

A career portfolio for the pathway **AI Product Engineer**. Plain HTML, CSS and JavaScript. No frameworks, no build step.

## Run it
Open `index.html` in a browser, or serve the folder:

    python -m http.server 8000

Then visit http://localhost:8000.

## Publish it
- **Vercel:** import the repository, choose the "Other" preset and leave the build command empty. `404.html` and the security headers in `vercel.json` are picked up automatically.
- **GitHub Pages:** Settings, Pages, deploy from `main`. In `404.html`, change the `/` links to `/<repo-name>/`.

## Where things are
| Path | What it holds |
|---|---|
| `index.html` | All sections of the home page |
| `case-study.html` | One template for every project, opened with `?p=<id>` |
| `credits.html`, `404.html` | Credits and AI disclosure, not-found page |
| `js/data/projects.js` | Projects and case studies. Copy an object to add one |
| `js/data/content.js` | Skills, courses, roadmap, journal, hero search passages |
| `js/config.js` | Email address and optional form endpoint |
| `js/ask.js` | Hero search and the 3D stack |
| `js/home.js`, `case.js`, `contact.js`, `site.js`, `theme.js` | Page sections, case pages, form, shared behaviour, theme |
| `css/base.css`, `home.css`, `case.css` | Tokens and shared parts, home, inner pages |
| `docs/` | Testing notes and the resume source |

## Contact form
It starts as a demonstration form and says so. To connect it, create a free Formspree form and paste its URL into `FORM_ENDPOINT` in `js/config.js`.

## Update the resume
Edit `docs/resume-source.html`, open it in Chrome and print to PDF (A4, background graphics on). Save it over `assets/resume/Muhammad-Burhan-Resume.pdf`.

## AI assistance
Built with Claude (Anthropic). See `credits.html`.
