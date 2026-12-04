# Skill icons

These SVGs are vendored from [Devicon](https://github.com/devicons/devicon) at `v2.17.0`. They keep the upstream directory layout so the toolkit can load them with `iconBase="/images/skills/"`.

The Devicon license is included in [`LICENSE`](./LICENSE). Brand logos remain trademarks of their respective owners and are used only to identify the technologies.

## Local assets

- `react/`
- `nextjs/`
- `tailwindcss/`
- `threejs/`
- `typescript/`
- `javascript/`
- `nodejs/`
- `express/`
- `fastapi/`
- `python/`
- `java/`
- `cplusplus/`
- `mysql/`
- `mongodb/`
- `postgresql/`
- `scikitlearn/`
- `numpy/`
- `pandas/`
- `matplotlib/`
- `plotly/`
- `git/`
- `github/`
- `docker/`
- `postman/`
- `playwright/`
- `jupyter/`

## Text fallbacks

Devicon v2.17.0 does not provide the referenced GSAP or Cloudinary paths. Those tags use the component's honest text fallback until verified local brand assets are added. Power BI, Gemini AI, Chart.js, Seaborn, JWT, ESP32, REST APIs, and SQL also remain text-only because no verified local assets are present.

To add a verified asset later, place it under `verified/` and pass it through `logoOverrides`; do not point a tag at a missing file.
