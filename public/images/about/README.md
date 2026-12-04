# About media asset

The About portrait is driven by `src/lib/data/about-media.js`. It is intentionally empty (`src: null`) until the real animated character is supplied, so the branded placeholder renders instead of a broken image.

## Add the asset

1. Place the file in this folder. Recommended names:
   - `profile-animation.webp` (animated WebP, GIF, PNG, or static WebP)
   - `profile-animation.mp4` or `profile-animation.webm` (video)
   - `profile-animation-static.webp` (optional reduced-motion still)
2. Open `src/lib/data/about-media.js` and set:

```js
export const aboutMedia = {
  src: "/images/about/profile-animation.webp",
  type: "image", // or "video"
  alt: "Animated illustration of Devansh working",
  objectFit: "contain",
  objectPosition: "center",
  autoplay: true,
  loop: true,
  muted: true,
  poster: null,
  reducedMotionSrc: null,
};
```

## Field notes

| Field | Purpose |
| --- | --- |
| `src` | Public path. Set to `null` to restore the branded placeholder. |
| `type` | `"image"` or `"video"`. Video is also inferred from `.mp4`, `.webm`, `.ogg`, or `.mov`. |
| `alt` | Accessible description. |
| `objectFit` | `"contain"` preserves the full character; `"cover"` fills the frame and may crop. |
| `objectPosition` | CSS `object-position`, e.g. `"center"`, `"50% 30%"`. |
| `autoplay` / `loop` / `muted` | Video playback behavior. Videos only play when visible and never when reduced motion is requested. |
| `poster` | Optional video poster shown before playback and used as the reduced-motion still. |
| `reducedMotionSrc` | Optional still image used when `prefers-reduced-motion: reduce` is active. |

## Guidelines

- Do not use a stock photograph or a fabricated personal portrait.
- Keep the character transparent or on a background that suits the existing dark portrait frame.
- Suggested limits: images under 2 MB, videos under 5 MB, 1080p maximum. Short seamless loops work best.
- The portrait frame, ambient red lighting, and surrounding cards live in `src/components/sections/about.jsx`; do not change their dimensions.
- If the asset fails to load, the component falls back to the branded placeholder. It never shows a broken image.
