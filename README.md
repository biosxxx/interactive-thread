# Interactive Thread Compatibility Configurator 2.0

Standalone `Vite + React + TypeScript` application for evaluating pipe thread compatibility between `G`, `Rp`, `R`, `Rc`, `NPT`, and `NPTF`.

The app keeps the original BSP/BSPT/NPT/NPTF logic, but rebuilds the product as a modular frontend with:

- CAD-style live preview
- domain-driven compatibility engine
- EN / RU / ET localization
- matrix mode with click-to-apply pairs
- unit, component, and Playwright coverage
- static build output in `dist/app.html`

## Scripts

- `npm install`
- `npm run dev`
- `npm run lint`
- `npm run typecheck`
- `npm run test`
- `npm run build`

## E2E Environment

`Playwright` now starts the app through `npm run dev` by default, so local development and e2e use the same path resolution behavior.

In local dev, the app is available on both `/` and `/app.html`. The default e2e target is now `/`, because that is the route most local shells and iframe-based wrappers expect.

Optional environment overrides:

- `PLAYWRIGHT_HOST`
- `PLAYWRIGHT_PORT`
- `PLAYWRIGHT_APP_PATH`
- `PLAYWRIGHT_WEB_SERVER_COMMAND`

Example: point tests to another local route or a different launch command from the local repository environment.

## Build Contract

Production output matches the existing website shell contract:

```text
dist/
├─ app.html
├─ favicon.svg
└─ assets/
```

Assets are emitted with relative paths so the app can run both standalone and under `/utility-apps/interactive-thread/app.html`.

## Repository Notes

- Current legacy prototype is preserved at `legacy/app-prototype.html`.
- Main architecture notes are in `ARCHITECTURE.md`.

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Zustand
- Zod
- Vitest + React Testing Library
- Playwright
