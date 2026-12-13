# Personal website

Built with [Quarto](https://quarto.org). Every push to `main` rebuilds and publishes the site automatically.

## Updating the site

All pages are plain text files. Edit them directly on github.com (open the file, click the pencil icon, then "Commit changes"). The site updates about a minute later.

| To change | Edit this file |
|---|---|
| Home page text and the index of selected work | `index.qmd` |
| Research interests and talk list | `research.qmd` |
| Projects | `projects.qmd` |
| Talk abstracts | `talks.qmd` |
| CV | `cv.qmd` |
| Blog intro text | `blog.qmd` |
| Notes intro text | `notes.qmd` |
| The bar at the top: menu and the "Bonn · winter 2026/27" line | `_includes/header.html` |
| The closing block: email, links, colophon | `_includes/footer.html` |
| Site title and description | `_quarto.yml` |
| Colours and fonts | the first block of `styles/site.css` (and the matching lines in `styles/light.scss`, `styles/dark.scss`) |
| The plates (numbered figures with captions) | one file each in `figures/` |
| The Hopf fibration animation | `scripts/hopf.js` |
| The map of first-order theories (regions, texts, examples) | `scripts/theory-map.js` |
| The "page not found" page | `404.qmd` |

## Plates

Every figure on the site is a plate: a drawing with a number, a title and a caption, kept in its own file in `figures/` (for example `figures/_lens.md`). The number, title and caption are the three `<span>`s at the bottom of that file.

To show a plate beside some text, wrap the text in an entry and put the plate first:

```
::: {.entry}
{{< include figures/_lens.md >}}

### Title

Text.
:::
```

On wide screens the plate sits in the right-hand column; on a phone it follows the text.

The home page index is a plain list in `index.qmd`. Each line has the form

```
- [Pl. III](#plate-lens){.pl} [Title](link){.t} [Talk · winter 2026/27]{.m}
```

Pointing at a line shows its plate on the right. For a line without a plate, leave the first pair of brackets empty: `[]{.pl}`. A new plate also needs an `include` line in the list of plates at the bottom of `index.qmd`.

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
