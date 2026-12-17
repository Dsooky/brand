# Brand hub

A simple website that holds all our brand assets: logo, typeface, colors, icons, imagery, voice and downloads.

- Fixed sidebar with logo, search (⌘K / Ctrl+K) and page list
- The open page shows its section titles in the sidebar
- Light and dark mode toggle (remembers your choice)
- Click a color to copy its HEX code, click an icon to copy its SVG
- Font: Google Sans Flex
- No build step: plain HTML, CSS and JavaScript

## Files

```
index.html       page layout (sidebar + main area)
css/style.css    all styles, light and dark colors at the top
js/icons.js      icon set
js/data.js       brand content: name, colors, pages, download files
js/app.js        sidebar, search, routing, copy, dark mode
assets/          put logo files, fonts and downloads here
```

## Edit content

Most changes happen in `js/data.js`:

- **Brand name and colors:** `BRAND` and `COLORS`
- **Pages and sections:** `PAGES`. Each section title shows up in the sidebar.
- **Downloads:** put files in `assets/`, then add the path in `FILES` (for example `assets/logo-pack.zip`) and set `KIT_LINK`.
- **Icons:** add a new key in `js/icons.js`.

## Run locally

Open `index.html` in a browser. Or run a small server:

```bash
npx serve .
```

## Live site

https://dsooky.github.io/brand/

GitHub Pages serves the `gh-pages` branch. You don't need to touch it: every push to `main` copies `main` to `gh-pages` (see `.github/workflows/update-site.yml`), and the site updates in about a minute.
