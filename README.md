# The Champion Stories

Website for **The Champion Stories**, a documentary series by Avantika Meattle on India's national athletes. Static HTML, CSS and JS: no build step, no dependencies. Live at https://thechampionstories.com (GitHub Pages).

## Pages

- `index.html`: home (films, about, founder, photography teaser, nomination form)
- `photography.html`: all photographs, filterable, with lightbox

Both pages are generated from one template so they stay in sync. The generator is not part of the site; to change the text of a page, edit the HTML directly.

## Update the content

Most changes happen in **`config.js`**:

| What | Where |
| --- | --- |
| Films | `films`. `id` is the YouTube video ID; save its thumbnail as `assets/films/<id>.webp` (960x540) |
| Photographs | `gallery` (needs `NAME.webp` and `NAME-t.webp` in `assets/img/`) |
| Cinema posters and stills | `cinema` (files in `assets/cinema/`; producers' images, not watermarked) |
| Instagram, YouTube, contact email | `instagram`, `youtube`, `contactEmail` |
| Sports in the nomination form | `sports` |

### Adding photographs

Photographs are **watermarked into the image files** ("Avantika Meattle", bottom right), at up to 1600px (full) and 600px (thumbnail). Never commit the unwatermarked originals to this repository. The site also blocks right-click save, dragging, long-press save and printing of photos; these are deterrents, not a guarantee (screenshots can't be stopped).

## Domain

`CNAME` holds `thechampionstories.com`. DNS: four `A` records on `@` pointing at GitHub Pages (`185.199.108.153`, `.109.153`, `.110.153`, `.111.153`) and a `CNAME` for `www` pointing at `tandonayaan-glitch.github.io`.

## Run locally

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```
