# Tripzy screenshots

The card currently reuses the existing preview at `public/assets/projects/tripzy.webp` through `src/lib/data/projects.js`.

## Add real screenshots

1. Place the images in this folder using a numbered sequence:
   - `01.webp`
   - `02.webp`
   - `03.webp`
2. Open `src/lib/data/projects.js`, find the `tripzy` entry, and replace its `images` array:

```js
images: [
  { src: "/images/projects/tripzy/01.webp", alt: "Tripzy planner dashboard" },
  { src: "/images/projects/tripzy/02.webp", alt: "Tripzy fare prediction view", caption: "Fare prediction" },
  { src: "/images/projects/tripzy/03.webp", alt: "Tripzy itinerary and budget view" },
],
```

The carousel works with any number of entries. One image hides the controls; zero images shows the branded fallback; a failed image shows the fallback for that slide.

## Suggested captures

- Planner / trip setup
- Fare prediction and historical fare chart
- Gemini itinerary view
- Budget distribution or itinerary export

## Guidelines

- Use real captures only. Do not invent screenshots or metrics.
- Prefer the card's 3:2 aspect ratio. Suggested size: 1600 x 1067, WebP or AVIF, under 400 KB each.
- Keep `links.github` and `links.live` accurate; do not add URLs that do not exist.
- Optional tuning: `carousel: { autoplay: true, interval: 4500, transitionDuration: 550 }`.
