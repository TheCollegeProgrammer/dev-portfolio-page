# TheGridExperience screenshots

The card is active in Selected Work but has no screenshots yet, so it shows the branded fallback. The project links are also intentionally empty until real URLs are available.

## Add real screenshots

1. Place the images in this folder using a numbered sequence:
   - `01.webp`
   - `02.webp`
   - `03.webp`
2. Open `src/lib/data/projects.js`, find the `the-grid-experience` entry, and replace its `images` array:

```js
images: [
  { src: "/images/projects/the-grid-experience/01.webp", alt: "TheGridExperience hero section" },
  { src: "/images/projects/the-grid-experience/02.webp", alt: "TheGridExperience 3D visual section" },
  { src: "/images/projects/the-grid-experience/03.webp", alt: "TheGridExperience scroll story" },
],
```

The carousel works with any number of entries. One image hides the controls; zero images shows the branded fallback; a failed image shows the fallback for that slide.

## Links and year

Update the same entry when the real URLs are known:

```js
links: {
  github: "https://github.com/...",
  live: "https://...",
},
year: null, // set the real year when known; null hides it
```

Do not invent repository or deployment URLs. A `null` link hides its button.

## Suggested captures

- Hero / landing view
- Interactive 3D or visual moment
- Scroll-triggered story section
- Content or detail section

## Guidelines

- Use real captures only. Do not invent screenshots or metrics.
- Prefer the card's 3:2 aspect ratio. Suggested size: 1600 x 1067, WebP or AVIF, under 400 KB each.
- Optional tuning: `carousel: { autoplay: true, interval: 4500, transitionDuration: 550 }`.
