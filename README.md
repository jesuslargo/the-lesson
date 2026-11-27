# The Lesson

A clickable prototype of a golf-improvement app: tell us your handicap and typical misses, and get a curated plan of coaches’ videos (linked, never re-hosted) and books.

Working name and domain: The Lesson, lesson.golf (Jesse is registering the domain separately). This repo is a public demo with seeded data only — no accounts, keys, or personal information.

**Live demo:** https://jesuslargo.github.io/the-lesson/

Photo on the welcome and plan screens: Jesse Long, Sonoma Golf Club, hole 6, looking back up the fairway at golden hour.

## Local

```
npm install
npm run dev    # http://127.0.0.1:5174  (base path /)
npm run build  # production build with base /the-lesson/ for GitHub Pages
npm run preview  # http://127.0.0.1:4173/the-lesson/
```

Override the production base with `VITE_BASE` if you need a different path (include the trailing slash).

## GitHub Pages

The production build uses the base path `/the-lesson/`. `dist/404.html` is a copy of `index.html` so deep links such as `/the-lesson/plan` fall back to the app. The site is published from the `gh-pages` branch.
