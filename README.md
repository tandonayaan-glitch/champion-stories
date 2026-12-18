# Champion Stories

Website for **Champion Stories**, a film series by filmmaker and photographer Avantika Meattle on India's national athletes (Olympics and World Championships). Built as a link-in-bio destination for the Instagram page: fast, mobile-first, no build step, no dependencies.

## Run locally

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Update the content

Everything you are likely to change lives in **`config.js`**:

| What | Where |
| --- | --- |
| Instagram, YouTube and founder links | `instagram`, `youtube`, `founderInstagram` |
| Email that receives nominations | `contactEmail` |
| The films (title, athlete, link, embedded player) | `films` |
| Sports offered in the nomination form | `sports` |
| Photo gallery (file, category, alt text) | `gallery` |

Add a film by filling in `title`, `athlete` and `url`. Add an `embed` URL (for example `https://www.youtube.com/embed/VIDEO_ID`) to play it on the site instead of opening Instagram.

Text sections (mission, founder bio, history timeline) are in `index.html`.

## Photos

Gallery images live in `assets/img/` as `name.webp` (full size, up to 1800px) and `name-t.webp` (640px thumbnail). To add one, drop both files in, then add a line to `gallery` in `config.js`.

## Deploy (GitHub Pages + custom domain)

It is a static site, so GitHub Pages works as is: repository **Settings > Pages > Deploy from branch > `main` / root**.

## Files

- `index.html`: page structure and copy
- `styles.css`: design (fonts are self-hosted from `assets/fonts/`)
- `script.js`: interactions (menu, reel, light lamp, gallery filter, lightbox, form)
- `config.js`: editable data
