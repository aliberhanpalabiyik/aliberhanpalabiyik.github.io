# Personal website

Built with [Quarto](https://quarto.org). Every push to `main` rebuilds and publishes the site automatically.

## Updating the site

All pages are plain text files. Edit them directly on github.com (open the file, click the pencil icon, then "Commit changes"). The site updates about a minute later.

| To change | Edit this file |
|---|---|
| Home page text, photo, selected work list | `index.qmd` |
| Research interests and talk list | `research.qmd` |
| Projects | `projects.qmd` |
| Talk abstracts | `talks.qmd` |
| CV | `cv.qmd` |
| Blog intro text | `blog.qmd` |
| Notes intro text | `notes.qmd` |
| Name, subtitle and menu at the top of every page | `_includes/header.html` |
| Site title, footer text | `_quarto.yml` |
| Colours and fonts | `styles/light.scss`, `styles/dark.scss` |
| The Hopf fibration animation | `scripts/hopf.js` |
| The map of first-order theories (regions, texts, examples) | `scripts/theory-map.js` |
| Math pictures (snake lemma, Dynkin diagrams, covering tree, lens spaces, curves, binary tree) | `figures/` |
| The "page not found" page | `404.qmd` |

Math works anywhere with LaTeX: `$\omega$-stable` inline, `$$ ... $$` for displayed formulas.

To attach slides or a PDF, upload it into the `files/` folder and link it as `[Slides](files/name.pdf)`.

## Adding a blog post

1. Open the `posts/` folder and click **Add file → Create new file**.
2. Name it something like `my-first-post.qmd`.
3. Copy the contents of `posts/_template.qmd` into it, then change the title, date and text.
4. Click **Commit changes**. The post appears on the Blog page about a minute later.

## Adding a note (article, lecture notes, homework solutions)

Same steps in the `notes/` folder, starting from `notes/_template.qmd`. Use `categories` to label it, for example `[lecture notes]`, `[homework]` or `[for fun]`. For a PDF, upload it into `files/` first and link to it from the note.

Files whose names start with `_` (such as the templates) are never published.
