# MUMMY'S BOYS

Showroom-style streetwear storefront built with React, TypeScript, Vite, and Tailwind.

## Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS

## Scripts

- `npm run dev` starts the local dev server
- `npm run build` runs TypeScript project builds and creates the production bundle
- `npm run lint` runs ESLint across the project
- `npm run preview` serves the production build locally

## Project Notes

- All assets and source files live inside this directory.
- The experience is intentionally frontend-only: cart, login, and membership flows are showroom interactions rather than live commerce.
- Product imagery is served from `public/`.

## Handoff

- Status: final last-mile QA pass completed.
- Verified locally: `npm run lint` and `npm run build`.
- Preview command: `npm run preview`
- Note: in this sandbox, opening a local preview port is blocked with `listen EPERM`, so the production preview server could not be exercised here even though the production build completed cleanly.
