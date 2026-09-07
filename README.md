# ITK Digital — component rebuild

This is a clean Next.js/React rebuild of ITK Digital. The previous Framer-derived implementation is preserved in `legacy-framer/` as the visual/reference baseline.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm start
```

## Architecture

- `src/ui/` — reusable design-system components and Motion effects
- `src/sections/` — page-level compositions
- `src/data/` — content/data for case studies
- `app/` — Next.js routes
- `public/assets/` — existing optimized assets
- `legacy-framer/` — original implementation retained for visual comparison

## Add a case study

1. Add the required image(s) to `public/assets/img/`.
2. Add one object to `src/data/case-studies.ts`.
3. Use a unique `slug`.
4. The existing `app/case-studies/[slug]/page.tsx` route and `CaseStudyTemplate` handle the page automatically.

## Add a page or section

Compose existing components from `src/ui/` and existing sections. Brand values belong in `src/ui/tokens/tokens.css`; avoid introducing one-off brand colors or spacing values.

## Build note

The repository is intentionally free of generated `node_modules`. Run `npm install` before building. The build should be verified in an environment with access to the npm registry.
