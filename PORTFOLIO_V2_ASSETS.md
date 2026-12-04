# Portfolio V2 asset replacement guide

This guide lists the exact files to replace and the configuration fields to edit. No component changes are needed for normal asset swaps.

## 1. About character

| Item | Path |
| --- | --- |
| Config | `src/lib/data/about-media.js` |
| Asset folder | `public/images/about/` |
| Suggested image | `public/images/about/profile-animation.webp` |
| Suggested video | `public/images/about/profile-animation.mp4` or `.webm` |
| Optional still | `public/images/about/profile-animation-static.webp` |

```js
// src/lib/data/about-media.js
export const aboutMedia = {
  src: "/images/about/profile-animation.webp",
  type: "image", // "video" for MP4/WebM
  alt: "Animated illustration of Devansh working",
  objectFit: "contain",
  objectPosition: "center",
  autoplay: true,
  loop: true,
  muted: true,
  poster: null, // optional video poster
  reducedMotionSrc: null, // optional reduced-motion still
};
```

- Set `src: null` to restore the branded placeholder.
- Videos autoplay muted, loop, play only while visible, and pause for reduced motion.
- Images/GIF/WebP preserve aspect ratio; use `objectFit: "contain"` to avoid cropping.
- Do not use stock photos or fabricated portraits.

## 2. Project screenshots

Current fallback previews live at `public/assets/projects/*.webp`. Real screenshots go in these folders:

| Project | Folder | Config entry |
| --- | --- | --- |
| Tripzy | `public/images/projects/tripzy/` | `tripzy` |
| RIO | `public/images/projects/rio/` | `rio` |
| TheGridExperience | `public/images/projects/the-grid-experience/` | `the-grid-experience` |
| Spotify Analytics | `public/images/projects/spotify-analytics/` | `spotify-analytics` |

Use numbered files: `01.webp`, `02.webp`, `03.webp`. Then update the matching `images` array in `src/lib/data/projects.js`:

```js
images: [
  { src: "/images/projects/rio/01.webp", alt: "RIO home feed" },
  { src: "/images/projects/rio/02.webp", alt: "RIO user profile" },
  { src: "/images/projects/rio/03.webp", alt: "RIO messaging interface" },
],
carousel: { interval: 4500 },
```

- RIO's shared preview accepts any number of images. One image shows no gallery controls; zero images uses its motion renderer; failed images are removed, and if none remain the motion renderer takes over. Gallery controls and autoplay appear only after the hover/focus sequence completes and only when more than one image remains. `carousel.interval` controls that gallery timing.
- Tripzy uses its first screenshot plus the supplied `TripzyTravelAnimation` SVG through `TripzyTravelPreview`; it does not render gallery controls.
- TheGridExperience uses the supplied `F1RacingTelemetry` component directly. It is canvas-only and does not display a screenshot.
- Spotify Analytics uses the supplied `SpotifyDataReconstruction` component directly. Its first screenshot is the cover, which stays hidden while reconstruction runs and returns only after the reverse collapse finishes. It does not render gallery controls.
- Use real captures only. Do not invent screenshots, metrics, or links.
- Prefer the card's 3:2 aspect ratio (e.g. 1600 x 1067), WebP/AVIF, under 400 KB each.
- `links.github` and `links.live` hide their buttons when `null`. TheGridExperience currently has both set to `null`; add real URLs only when available.
- `year` hides when `null`. TheGridExperience currently uses `null`; set the real year when known.

## 3. Skill icons

| Item | Path |
| --- | --- |
| Component | `src/components/skills/ToolkitLivingCards.jsx` (supplied) |
| Reference | `reff/ToolkitLivingCards.jsx` |
| Config | `TOOLKIT` at the top of the component |
| Icons | `public/images/skills/` |
| License | `public/images/skills/LICENSE` |

Icons are vendored from Devicon `v2.17.0` with the upstream directory layout. The Skills section passes `iconBase="/images/skills/"`, so keep replacement files on the same paths.

Devicon does not provide the referenced GSAP or Cloudinary files. Those tags use the component's text fallback, as do Power BI, Gemini AI, Chart.js, Seaborn, JWT, ESP32, REST APIs, and SQL. Add verified local assets under `public/images/skills/verified/` and pass them through `logoOverrides` only after confirming their usage terms.

## 4. Spider particle emblem

| Item | Path |
| --- | --- |
| Component | `src/components/contact/spider-particle-canvas.jsx` (exact copy) |
| Reference | `reff/SpiderParticleCanvasV2.jsx` |
| Shapes | Inline `Path2D` geometry (Spider, Mask, Web) |
| Tuning | `CONFIG` at the top of the component; colors and shape arrays below |

The active component is the exact reference implementation and uses inline vector geometry, so there is no external silhouette asset to replace. Each formation cycles Spider → Mask → Web. Tune the `CONFIG` object and inline shape arrays directly in the component.

| Setting | Effect |
| --- | --- |
| `CONFIG.count` | Particle density (`1400`). |
| `CONFIG.staggerMs` | Maximum per-particle assembly delay. |
| `CONFIG.attraction` / `CONFIG.damping` | Formation spring and settling. |
| `CONFIG.lockFlash` | Brief flash when a particle locks into place. |
| `CONFIG.motionTrails` | Short motion streaks during assembly. |
| `CONFIG.shapeSpecificTiming` | Top-to-bottom mask scan and radial web construction. |
| `colors` | Primary red, dim red, off-white particles. |
| `shapes` | Inline Spider/Mask/Web target arrays. |

The effect respects `prefers-reduced-motion` with a static emblem, pauses offscreen and in hidden tabs, and exposes a keyboard/tap toggle.

## 5. Journey Memory Protocol

| Item | Path |
| --- | --- |
| Component | `src/components/journey/JourneyMemoryProtocol.jsx` |
| Reference | `reff/JourneyMemoryProtocol.jsx` |
| Content | `JOURNEY_MILESTONES` at the top of the component |
| Tuning | `JOURNEY_CONFIG` at the top of the component |

There are no external Journey assets. The six supplied milestones reconstruct one visible card at a time through inline Canvas 2D border particles, terminal typing, staggered tags, and subtle completed-card magnetic hover. Completed milestones stay readable and do not replay. Reduced motion renders the full timeline as a static list with canvases hidden. The activation scheduler chooses the visible milestone nearest the viewport center; this keeps rapid jumps targeting the intended card instead of queuing intermediates.

## 6. Verify

```bash
npm run lint
npm run build
```

After adding assets, reload the site and check the About portrait, each project card, the Skills toolkit, the Journey timeline, the contact emblem, and the existing contact form. Do not push without approval.
