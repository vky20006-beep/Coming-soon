# PLAYX Sports Club

PLAYX is a responsive multi-sport club site built with Next.js App Router, React, TypeScript, and Tailwind CSS. The landing page includes the frame-sequence hero, facility and pricing interactions, booking/contact feedback, gallery filtering, and keyboard-accessible image lightbox. Legal and policy pages are App Router routes.

## Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verify

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Project structure

`src/app` contains routes and global design tokens. Reusable interface pieces live in `src/components`, site content in `src/data`, shared types in `src/types`, and browser-focused behavior in `src/hooks`. Site images and the hero frame sequence are preserved in `public`.
