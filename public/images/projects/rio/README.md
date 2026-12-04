# RIO screenshots

The card currently reuses the existing preview at `public/assets/projects/rio.webp` through `src/lib/data/projects.js`.

## Add real screenshots

1. Place the images in this folder using a numbered sequence:
   - `01.webp`
   - `02.webp`
   - `03.webp`
2. Open `src/lib/data/projects.js`, find the `rio` entry, and replace its `images` array:

```js
images: [
  { src: "/images/projects/rio/01.webp", alt: "RIO home feed" },
  { src: "/images/projects/rio/02.webp", alt: "RIO user profile" },
  { src: "/images/projects/rio/03.webp", alt: "RIO messaging interface" },
],
```

The carousel works with any number of entries. One image hides the controls; zero images shows the branded fallback; a failed image shows the fallback for that slide.

## Suggested captures

- Home feed with posts and interaction controls
- User profile
- Threaded comments
- Messaging interface
- Admin or role-based view

## Guidelines

- Use real captures only. Do not invent screenshots or metrics.
- Prefer the card's 3:2 aspect ratio. Suggested size: 1600 x 1067, WebP or AVIF, under 400 KB each.
- Keep `links.github` and `links.live` accurate; do not add URLs that do not exist.
- Optional tuning: `carousel: { autoplay: true, interval: 4500, transitionDuration: 550 }`.
