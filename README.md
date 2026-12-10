# Personal website

Built with [Quarto](https://quarto.org). Every push to `main` rebuilds and publishes the site automatically.

## Updating the site

All pages are plain text files. Edit them directly on github.com (open the file, click the pencil icon, then "Commit changes"). The site updates about a minute later.

| To change | Edit this file |
|---|---|
| Home page text, photo, selected work cards | `index.qmd` |
| Research interests and talk list | `research.qmd` |
| Projects | `projects.qmd` |
| Talk abstracts | `talks.qmd` |
| CV | `cv.qmd` |
| Menu, links, site title | `_quarto.yml` |
| Colours and fonts | `styles/light.scss`, `styles/dark.scss` |

Math works anywhere with LaTeX: `$\omega$-stable` inline, `$$ ... $$` for displayed formulas.

To attach slides or a PDF, upload it into the `files/` folder and link it as `[Slides](files/name.pdf)`.
