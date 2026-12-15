# Welcome graphic builder (v1.0 · 2026-12-14)

Rebuilds `public/welcome/welcome-email.png`, `welcome-email-2x.png` and `welcome-print.pdf`.

1. `npm install` here (fonts), and copy `lance-headshot-portrait.jpg` (tm-market-update/assets) next to `build.py`.
2. `python3 build.py` (needs Playwright + Chrome).
3. Copy the outputs into `public/welcome/` and `src/app/welcome/opengraph-image.png`.

To swap in a real Traverse Mountain photo later, replace the `mountains(...)` background in `build.py` with the photo.
