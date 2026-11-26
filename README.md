# Devansh Avchat — Beyond the Code

A premium, spider-inspired developer portfolio for **Devansh Avchat**, a full-stack developer and AI enthusiast based in Nagpur, India.

The site pairs an editorial, high-contrast visual system with an interactive hero: custom upside-down Spider-Man artwork hangs from a procedural web that you can grab and swing. An elastic-pendulum simulation drives the figure with gravity, rope tension, momentum, and body rotation, and the web stays visible and attached to the hand on every frame. Everything below the fold is built for clarity: real projects, real links, honest copy, and no invented metrics.

![Portfolio social preview](./public/og.png)

## Design concept

- **Editorial dark theme.** Ink-black surfaces, off-white type, and a single red accent.
- **Web as a system.** Procedural web patterns, corner webs, and a physics-driven string connect the visual language to the character.
- **Motion with restraint.** GSAP handles entrance and scroll choreography; Lenis handles smooth scrolling; reduced-motion preferences disable the heavy movement.
- **Typography as hierarchy.** Space Grotesk for display, Inter for reading, JetBrains Mono for labels and metadata.

## Features

- Hanging Spider-Man hero artwork driven by an elastic pendulum: drag the web, release to preserve momentum, and watch the body rotate and the rope sag naturally
- Fixed-timestep hero simulation that stays consistent across refresh rates, with an always-visible web and a reduced-motion fallback
- Responsive hero with GSAP entrance timeline and parallax
- Scroll-spy navigation, animated mobile menu, and Lenis smooth scrolling
- About, selected projects, skills, journey timeline, and contact sections
- Expandable project cards with stack, highlights, repository, and live links
- Contact form with React Hook Form + Zod validation and an honest delivery state
- Next.js metadata, JSON-LD, Open Graph image, sitemap, robots, manifest, and custom 404
- Accessibility: skip link, semantic landmarks, focus styles, keyboard-friendly interactions, and `prefers-reduced-motion` support
- Generated project previews, favicon, Apple icon, OG cover, and resume PDF

## Hero physics

The hero is a small polar elastic-pendulum simulation, not a canned animation. It tracks the rope angle, angular velocity, rope length, and radial velocity, then integrates them with a fixed `1/240 s` timestep so the motion is frame-rate independent.

- **Gravity and tension.** Gravity pulls the figure down, while the rope acts as a spring above its natural length with damping. A taut rope renders straight; a slack rope sags along a quadratic curve controlled by `ropeBending`.
- **Momentum and damping.** Releasing a drag keeps the angular and radial velocity (clamped for safety), so the swing carries through and decays instead of snapping back.
- **Body rotation.** The figure rotates about the hand to follow the rope angle with angular-velocity lag and a smoothed response, so the body trails the swing with inertia. Rotation is converted from radians to degrees at render time because SVG `rotate()` expects degrees.
- **Limits.** A soft stop engages at `70 degrees`, a hard cap sits at `82 degrees`, and the rope length is clamped between `40%` and `114%` of its natural length. A soft radial limit protects the slack end.
- **Attachment.** The simulation owns one bob position; the character transform and the web path both read it, so the web always ends exactly at the hand.

| Derived value | Value |
| --- | --- |
| Reference rope length | `143` |
| Natural length | `219.27` (`117 x 268/143`) |
| Rest length | `220.58` |
| Spring stiffness | `996` |
| Spring damping | `72.59` |
| Air damping | `1.43` |
| Max / min length | `249.97` / `87.71` |
| Soft / hard angle | `70` / `82` degrees |
| Timestep | `1/240 s` |

`src/components/hero/physics-config.js` is the single source of truth. `PHYSICS_CONFIG` keeps the authored values unchanged; the file derives the working units (gravity, spring, air damping, pointer servo gains, limits, and the fixed step). `src/components/hero/spider-physics.js` applies that model, `use-spider-scene.js` owns the loop and pointer input, and `hero-scene-art.jsx` renders the always-visible web.

## Stack

| Layer | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19, JavaScript (JSX) |
| Styling | Tailwind CSS v4, custom design tokens and utilities |
| Motion | GSAP, `@gsap/react`, Lenis |
| UI utilities | `lucide-react`, `clsx`, `tailwind-merge`, `class-variance-authority` |
| Forms | React Hook Form, Zod, `@hookform/resolvers` |
| Email | Resend (optional, via API route) |
| Assets | Sharp, custom Node scripts |

## Project structure

```text
src/
  app/                 App Router pages, metadata routes, API route
  components/
    art/               Procedural webs and decorative SVGs
    hero/              Spider-Man artwork, elastic-pendulum scene, and helpers
    layout/            Navbar, footer, smooth scroll provider
    sections/          Hero, about, projects, skills, journey, contact
    ui/                Buttons, headings, cards, social icons, reveals
  lib/
    data/              Projects, skills, and journey content
    site.js            Identity, links, navigation, education
scripts/               Asset optimization and resume generation
public/
  assets/projects/     Optimized project previews
  og.png               Social share cover
  resume.pdf           Downloadable resume
```

All editable content lives in `src/lib/site.js`, `src/lib/data/projects.js`, `src/lib/data/skills.js`, and `src/lib/data/journey.js`.

## Getting started

Requirements: Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint        # ESLint
npm run build       # Production build
npm run start       # Serve the production build
npm run assets      # Re-optimize project preview images
npm run resume      # Regenerate public/resume.pdf
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in what you need.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL used by metadata, sitemap, robots, and JSON-LD. Defaults to `http://localhost:3000`. |
| `RESEND_API_KEY` | For email delivery | Resend API key used by `/api/contact`. |
| `CONTACT_TO_EMAIL` | For email delivery | Inbox that receives form submissions. |
| `CONTACT_FROM_EMAIL` | For email delivery | Verified sender address. The Resend test sender works only for test sends. |

Without `RESEND_API_KEY`, the API returns HTTP 503 with `EMAIL_NOT_CONFIGURED`, and the form tells visitors to email directly. It never claims a message was delivered when it was not.

## Contact form delivery

`src/app/api/contact/route.js` validates submissions with the shared Zod schema, applies basic length limits, and sends mail through Resend when configured. To use it in production:

1. Create a Resend account and API key.
2. Verify your sending domain, then set `CONTACT_FROM_EMAIL` to an address on that domain.
3. Set `CONTACT_TO_EMAIL` to the inbox you actually monitor.
4. Add all three variables to your deployment environment.

## Deployment

The project deploys to Vercel without configuration changes:

1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Add the environment variables above, with `NEXT_PUBLIC_SITE_URL` set to the production domain.
4. Deploy, then update `NEXT_PUBLIC_SITE_URL` if Vercel assigns a different primary domain.

Any Node.js host that supports Next.js 16 works as well. Run `npm run build` followed by `npm run start`.

## Replacing content and assets

- Update identity, links, availability, and education in `src/lib/site.js`.
- Update projects in `src/lib/data/projects.js`; keep repository and live URLs accurate.
- Replace source artwork in `public/assets/projects/src/` and run `npm run assets`.
- Replace the hero artwork at `src/image/download.png` with an image you have the rights to use.
- Edit the resume data in `scripts/generate-resume.mjs` and run `npm run resume`.
- Replace `public/og.png` when the visual identity changes.

Never publish placeholder metrics, testimonials, or links that do not exist.

## License

MIT © 2026 Devansh Avchat. See [LICENSE](./LICENSE).
