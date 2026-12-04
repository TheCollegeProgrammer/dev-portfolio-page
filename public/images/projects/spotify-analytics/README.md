# Spotify Analytics screenshots

The card currently reuses the existing preview at `public/assets/projects/spotify.webp` through `src/lib/data/projects.js`.

## Add real screenshots

1. Place the images in this folder using a numbered sequence:
   - `01.webp`
   - `02.webp`
   - `03.webp`
2. Open `src/lib/data/projects.js`, find the `spotify-analytics` entry, and replace its `images` array:

```js
images: [
  { src: "/images/projects/spotify-analytics/01.webp", alt: "Spotify Analytics overview dashboard" },
  { src: "/images/projects/spotify-analytics/02.webp", alt: "Spotify Analytics rankings view" },
  { src: "/images/projects/spotify-analytics/03.webp", alt: "Spotify Analytics filters and export" },
],
```

The carousel works with any number of entries. One image hides the controls; zero images shows the branded fallback; a failed image shows the fallback for that slide.

## Suggested captures

- Overview dashboard
- Searchable rankings
- Global filters
- CSV export state
- Comparative market view

## Guidelines

- Use real captures only. Do not invent screenshots or metrics.
- Prefer the card's 3:2 aspect ratio. Suggested size: 1600 x 1067, WebP or AVIF, under 400 KB each.
- Keep `links.github` accurate. There is no live deployment URL, so leave `links.live` as `null`.
- Optional tuning: `carousel: { autoplay: true, interval: 4500, transitionDuration: 550 }`.
