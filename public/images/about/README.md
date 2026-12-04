# About portrait asset

The About portrait is driven by `src/lib/data/about-media.js` and currently uses `neon-spider-coder-avatar.png`. The branded placeholder has been removed; the configured image renders inside the existing portrait frame.

## Replace the image

1. Place the new file in this folder.
2. Update `src/lib/data/about-media.js`:

```js
export const aboutMedia = {
  src: "/images/about/neon-spider-coder-avatar.png",
  alt: "Neon Spider Coder avatar of Devansh wearing headphones and a red spider hoodie, surrounded by coding doodles",
  objectFit: "contain",
  objectPosition: "center",
};
```

## Field notes

| Field | Purpose |
| --- | --- |
| `src` | Public path to the portrait image. |
| `alt` | Accessible description. |
| `objectFit` | `"contain"` preserves the full character; `"cover"` fills the frame and may crop. |
| `objectPosition` | CSS `object-position`, e.g. `"center"`, `"50% 30%"`. |

## Guidelines

- Do not use a stock photograph or a fabricated personal portrait.
- Keep the character on a background that suits the existing dark portrait frame.
- Suggested limit: images under 2 MB, 1080p maximum.
- The portrait frame, ambient red lighting, and surrounding cards live in `src/components/sections/about.jsx`; do not change their dimensions.
- `objectFit: "contain"` keeps the full character and surrounding doodles visible inside the 4:5 portrait frame.
