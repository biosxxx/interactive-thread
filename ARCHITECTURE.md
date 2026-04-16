# Architecture

## Overview

The application is split into a small frontend monolith with a single source of truth for compatibility rules.

```text
src/
├─ app/                 bootstrap and global styles
├─ pages/               page-level composition
├─ widgets/             major UI modules
├─ entities/
│  ├─ thread-config/    domain model, rules, selectors, store
│  └─ i18n/             locale dictionaries
└─ shared/              small reusable UI and helpers
```

## Domain Flow

1. Zustand store keeps user configuration.
2. Selectors derive compatibility result, preview model, and matrix data.
3. Widgets render the same derived data without embedding thread rules in UI components.

## Key Modules

- `evaluate-compatibility.ts`: standard and size rules
- `derive-thread-geometry.ts`: render-ready preview model
- `build-matrix.ts`: matrix source data
- `locales/*.ts`: UI and rule text for `en`, `ru`, `et`

## Testing

- `tests/unit`: compatibility and visual derivation
- `tests/components`: React interaction coverage
- `tests/e2e`: end-to-end smoke flow with Playwright
