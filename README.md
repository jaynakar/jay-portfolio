# Jay Nakar — portfolio

A bespoke Next.js portfolio for Jay Nakar, combining full-stack engineering, applied AI, and a live procedural signal sculpture.

## Run locally

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. The dev server binds to `0.0.0.0` when started with `npm run dev -- --hostname 0.0.0.0`, and allows the Arena preview host as well as localhost.

## Production

```bash
npm run build
npm start
```

All routes are statically prerendered. The project is deployable to Vercel or any Next.js-compatible Node host; no environment variables, external font requests, or backend services are required. Fonts are self-hosted through Fontsource. The original PDF and screenshot assets are retained in `public/`.

## Architecture

- `app/`: App Router pages, metadata, icon, and global styling.
- `components/portfolio.tsx`: home page composition and section structure.
- `components/case-study.tsx`: shared case-study layout for all four projects.
- `components/signal-sculpture.tsx`: dependency-free WebGL trefoil sculpture, pointer response, visibility-aware animation, reduced-motion handling, and an SVG fallback.
- `components/interactive.tsx`: accessible skill tabs, timeline accordion, screenshot galleries, threshold explorer, and email copy.
- `components/site-shell.tsx`: navigation, mobile focus handling, contextual cursor, scroll progress, and footer.
- `lib/portfolio-data.ts`: factual portfolio content and project metadata.
- `public/projects/`: original screenshots plus optimized WebP derivatives. Fraud figures are extracted from the supplied research paper; the duplicate legacy fraud PNGs are not displayed.

## Checks

```bash
npm run lint
npm run build
npm test
```

The Playwright suite covers navigation, keyboard interactions, all case-study routes, gallery assets, reported research values, email copying, mobile layout, reduced motion, and automated WCAG accessibility checks. Install Chromium with `npx playwright install chromium` if it is not already available. `PLAYWRIGHT_CHROMIUM_EXECUTABLE` can point to an existing Chromium binary.

## Content integrity

The portfolio preserves the supplied project descriptions, technical stack, achievements, GitHub and LinkedIn links, email addresses, and the research PDF. No employment history, clients, testimonials, or project metrics have been invented. The Watson page explains its workflow without pretending to call a live API. Education details come from the supplied research paper.
