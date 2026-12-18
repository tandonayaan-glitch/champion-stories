# Champion Stories

A static website that showcases stories from champions. No build step and no dependencies.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Add or edit stories

Stories live in `stories.js`. Each entry has an `id`, `title`, `name`, `tag`, `date` (YYYY-MM-DD), `summary` and a `body` (list of paragraphs). The sample entries are placeholders, so replace them with real ones.

A story can be linked directly with `index.html#story-<id>`.

## Files

- `index.html`: page structure
- `styles.css`: styling (light and dark mode)
- `script.js`: rendering, search, theme filters and the story reader
- `stories.js`: the story data
