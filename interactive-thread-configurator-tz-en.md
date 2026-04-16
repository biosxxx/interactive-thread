# Technical Specification  
## Project: Interactive Thread Compatibility Configurator 2.0  
### Delivery format: standalone repository, Node.js + React + TypeScript + Vite

---

## 1. Purpose of this document

This document defines the requirements for rebuilding the current `interactive-thread` utility from a single HTML file into a full-scale, maintainable, and extensible frontend application with its own architecture, standalone repository, independent build pipeline, and improved UX/UI.

The new version must not only preserve the current functionality, but also significantly improve the interface:

- make the UX more convenient and engineering-oriented;
- visually move the product closer to the style of **CAD configurators**;
- make thread compatibility readable **not only through text status and specification**, but also through a **realistic preview**;
- visually show:
  - thread profile;
  - profile angle;
  - parallel vs tapered geometry;
  - male / female mating;
  - sealing location;
  - allowed / not allowed assembly;
  - need for an adapter or sealant.

---

## 2. Current state: audit of the existing implementation

The current `static/utility-apps/interactive-thread/app.html` is a standalone HTML file with:

- Tailwind connected through script usage;
- global `lucide.js`;
- inline CSS;
- inline JavaScript;
- embedded translation object;
- standard and size selection logic;
- compatibility matrix;
- textual recommendations;
- simple SVG visualizations of male/female thread types;
- result states with three levels: `ok / caution / no` fileciteturn14file0

### 2.1 Actual current functionality
The real current utility works as an interactive configurator for **pipe thread** compatibility:

- BSPP / BSPT / NPT / NPTF;
- male thread selection;
- female thread selection;
- size selection;
- compatibility evaluation;
- sealing hints;
- adapter hints;
- compatibility matrix;
- multilingual UI: EN / ET / RU fileciteturn14file0

### 2.2 Important issue found
The current documentation page `docs/utilities/interactive-thread.mdx` describes a **different tool**: an ISO / UNC / UNF thread cheat sheet with drill lookup and copy-ready callouts, and explicitly states that pipe threads are not included fileciteturn16file0

This means the migration must explicitly fix the product mismatch between:

- the real application;
- utility page metadata and positioning;
- documentation;
- screenshot and SEO description.

---

## 3. Main problems in the current version

### 3.1 Architectural problems
1. All application code is located in a single HTML file.
2. UI, translations, data, business rules, and rendering are mixed in one responsibility area.
3. There is no type safety.
4. There is no dedicated domain layer for thread compatibility rules.
5. There are no reusable visual modules.
6. There is no proper testability.
7. There is no scalability for new thread families or future product flows.

### 3.2 UX/UI problems
1. The interface is too close to a reference page, not a CAD-style configurator.
2. The preview is too schematic and conditional.
3. The visualization does not show actual male/female thread interaction.
4. The user mostly sees the final status, not the mechanics of why the pair matches or fails.
5. Thread size does not visually influence preview geometry.
6. The UI does not clearly show:
   - thread angle mismatch;
   - taper vs parallel mismatch;
   - sealing location;
   - adapter necessity;
   - engagement zone.

### 3.3 Technical problems
1. Runtime dependencies are connected globally through script tags.
2. There is no package-manager-based dependency control.
3. There is no CI/CD.
4. There are no unit/component/e2e tests.
5. There is no proper build pipeline.
6. There is no proper i18n layer — all translations are hardcoded into one JS object.

---

## 4. Target vision

A new application called **Interactive Thread Compatibility Configurator 2.0** must be created as a separate frontend project that:

- is implemented with **Node.js + React + TypeScript + Vite**;
- preserves the current core logic;
- introduces a **new CAD-like UX/UI**;
- shows thread pair compatibility through a **realistic technical preview**;
- allows the user to quickly understand:
  - whether the threads fit each other;
  - why they fit or fail;
  - where sealing occurs;
  - whether sealant is required;
  - whether an adapter is required;
  - what happens geometrically during mating;
- remains a standalone static app suitable for embedding into the current website through the existing iframe/shell approach.

---

## 5. Product goal

The tool must evolve from a “thread compatibility helper” into an **engineering visual configurator** that helps users make decisions faster and with more confidence.

The resulting product value should be:
- not just “Compatible / Incompatible”;
- but an engineering explanation through geometry, visualization, and recommendations.

---

## 6. Scope

### 6.1 What must be included in MVP
1. Migration into a separate repository.
2. Migration to React + TypeScript + Vite.
3. Modular architecture.
4. Preservation of the current BSP/BSPT/NPT/NPTF compatibility logic.
5. Preservation of multilingual support: EN / RU / ET.
6. New improved interface.
7. New preview in CAD configurator style.
8. Visual demonstration of male/female thread pairing.
9. Compatibility matrix.
10. Notes / sealing / adapter recommendations.
11. Fix for the documentation mismatch.
12. Support for standalone deployment replacing the current `app.html`.

### 6.2 What is not required in MVP but should remain possible
- STEP-like 3D viewer;
- backend;
- user-saved presets;
- PDF export;
- shareable links;
- plugin system for additional thread standards;
- tolerance calculators;
- tap drill / callout generator;
- BIM/CAD export integration.

---

## 7. Functional requirements

### 7.1 Core configurator
The user must be able to select:

#### Left side
- male standard
- male size

#### Right side
- female standard
- female size

Supported thread families in MVP:

- `G`
- `Rp`
- `R`
- `Rc`
- `NPT`
- `NPTF`

Supported sizes:
- `1/8`
- `1/4`
- `3/8`
- `1/2`
- `3/4`
- `1`
- `1-1/4`
- `1-1/2`
- `2`

The current size mismatch rule must be preserved: if the male and female sizes do not match, the result must be `incompatible` fileciteturn14file0

### 7.2 Compatibility evaluation
The system must calculate:

- compatibility level:
  - compatible
  - compatible with caution
  - incompatible
- notes
- sealing recommendations
- adapter recommendations
- standards / references

This logic must be extracted into a dedicated domain layer.
It must not remain as a set of chaotic inline `if` statements inside the UI.

### 7.3 Compatibility matrix
A dedicated matrix mode showing standard-to-standard compatibility combinations must be preserved.

However, the matrix must be improved:

- clearer legend;
- hover states;
- click-to-apply pair;
- tooltips explaining why a given combination has its status;
- visual highlighting of thread families;
- ability to filter by thread family.

### 7.4 Help / explanation section
The explanatory section must be preserved but improved:

- structured knowledge blocks;
- diagrams;
- clearer engineering language;
- separation into:
  - Thread family basics
  - Sealing principles
  - Taper vs parallel
  - Angle mismatch
  - Adapter use cases
  - Real-world installation cautions

---

## 8. New UX/UI: mandatory improvements

### 8.1 Overall style
The interface must be redesigned in the style of:

- industrial UI;
- CAD configurator shell;
- technical dark/light contrast;
- panel-based layout;
- prominent preview workspace;
- configuration sidebar;
- compact engineering controls.

Recommended visual direction:
- dark shell + bright technical preview canvas;
- muted metal-like colors;
- accent colors only for status / warnings / selection;
- dense but clean engineering UI.

### 8.2 New layout
Recommended layout:

#### Desktop
- **left column** — configuration / compatibility panel
- **large central area** — live technical preview
- **right column** — diagnostics / compatibility explanation / sealing / adapter / standards

#### Tablet
- preview on top, panels below

#### Mobile
- stacked sections with collapsible panels

### 8.3 New engineering preview
The preview must stop being a symbolic icon and become the main part of the UX.

It must show:

1. male thread geometry
2. female thread geometry
3. assembly direction
4. overlap / engagement zone
5. thread profile angle
6. parallel vs taper body shape
7. sealing point
8. warning markers for incompatibility
9. recommendation markers for adapter / sealant use

---

## 9. Preview: what must be visible visually

### 9.1 Mandatory visual characteristics
The following must be visually distinguishable for each side:

- male vs female
- BSP vs NPT family
- 55° vs 60° profile
- parallel vs tapered form
- nominal size variation
- sealing by thread vs sealing by face

### 9.2 Preview states
The preview must support:

#### Compatible
- correct mating;
- green fit indication;
- engagement zone highlighted;
- sealing zone shown.

#### Compatible with caution
- assembly possible;
- yellow caution markers;
- explanation why additional sealing or a specific sealing face condition is required.

#### Incompatible
- red mismatch indication;
- visible geometric mismatch;
- explanatory overlay for:
  - angle mismatch;
  - taper mismatch;
  - sealing mismatch;
  - size mismatch.

### 9.3 CAD-like visualization modes
At least 2 preview modes are recommended in MVP:

#### A. Section View
2D section-style schematic with realistic thread pairing

#### B. Technical Simplified View
clean simplified CAD-like depiction for quick reading

After MVP, the architecture may support:
- exploded view;
- zoomed thread detail;
- overlay compare mode;
- pseudo-3D isometric view.

---

## 10. Additional UX features for the new preview

### 10.1 Compatibility diagnostics overlay
Small diagnostic callouts must appear on top of the preview, such as:

- `ANGLE MISMATCH`
- `TAPER / PARALLEL`
- `THREAD SEAL REQUIRED`
- `FACE SEAL REQUIRED`
- `ADAPTER REQUIRED`
- `SIZE MISMATCH`

### 10.2 Hover detail
On hover over visual elements, the user should see tooltips explaining:
- profile angle;
- sealing mechanism;
- standard family;
- why the selected pair works or fails.

### 10.3 Visual guide rails
The preview should include:
- centerline;
- assembly direction arrow;
- sealing seat highlight;
- callouts with leader lines;
- optional dimension labels.

This will bring the tool closer to engineering configurator interaction patterns.

---

## 11. Localization

### 11.1 MVP languages
The new version must preserve support for:
- English
- Russian
- Estonian

Texts must be moved to a proper i18n layer.

### 11.2 i18n requirements
- no giant translation object inside the page component;
- separate locale files;
- message keys;
- ability to expand localization without rewriting the UI.

---

## 12. Application architecture

### 12.1 Architectural style
A modular frontend monolith with feature-oriented structure is recommended:

- `app`
- `pages`
- `widgets`
- `features`
- `entities`
- `shared`

### 12.2 Architectural principles
1. Domain rules must be separated from UI.
2. Preview receives a prepared visual model, not raw business logic.
3. Translations are separated from components.
4. Compatibility engine is independently testable.
5. Matrix, diagnostics, and preview all use the same domain source of truth.
6. UI must not contain ISO/ASME compatibility rules directly.

---

## 13. Proposed repository structure

```text
interactive-thread-configurator/
├─ public/
│  ├─ favicon.svg
│  └─ preview-assets/
├─ src/
│  ├─ app/
│  │  ├─ providers/
│  │  ├─ store/
│  │  ├─ styles/
│  │  ├─ router/
│  │  └─ index.tsx
│  ├─ pages/
│  │  └─ configurator/
│  │     ├─ ui/
│  │     └─ model/
│  ├─ widgets/
│  │  ├─ app-shell/
│  │  ├─ configurator-layout/
│  │  ├─ thread-preview-stage/
│  │  ├─ compatibility-panel/
│  │  ├─ matrix-panel/
│  │  ├─ diagnostics-panel/
│  │  └─ help-panel/
│  ├─ features/
│  │  ├─ select-male-thread/
│  │  ├─ select-female-thread/
│  │  ├─ select-thread-size/
│  │  ├─ switch-language/
│  │  ├─ switch-preview-mode/
│  │  ├─ apply-matrix-pair/
│  │  └─ filter-matrix/
│  ├─ entities/
│  │  ├─ thread-config/
│  │  │  ├─ model/
│  │  │  │  ├─ types.ts
│  │  │  │  ├─ schema.ts
│  │  │  │  ├─ defaults.ts
│  │  │  │  ├─ catalogs.ts
│  │  │  │  ├─ selectors.ts
│  │  │  │  └─ store.ts
│  │  │  └─ lib/
│  │  │     ├─ evaluate-compatibility.ts
│  │  │     ├─ derive-thread-geometry.ts
│  │  │     ├─ derive-visual-diagnostics.ts
│  │  │     ├─ build-matrix.ts
│  │  │     └─ classify-sealing.ts
│  │  ├─ thread-preview/
│  │  │  ├─ ui/
│  │  │  └─ lib/
│  │  ├─ compatibility-result/
│  │  │  ├─ ui/
│  │  │  └─ model/
│  │  └─ i18n/
│  │     ├─ locales/
│  │     └─ lib/
│  ├─ shared/
│  │  ├─ ui/
│  │  ├─ constants/
│  │  ├─ lib/
│  │  ├─ assets/
│  │  └─ types/
│  └─ main.tsx
├─ tests/
│  ├─ unit/
│  ├─ integration/
│  └─ e2e/
├─ .github/
│  └─ workflows/
├─ package.json
├─ tsconfig.json
├─ vite.config.ts
├─ tailwind.config.ts
└─ README.md
```

---

## 14. Domain model

### 14.1 Core state
A single configurator state model must be used:

```ts
type ThreadStandard = 'G' | 'Rp' | 'R' | 'Rc' | 'NPT' | 'NPTF';
type ThreadGender = 'male' | 'female';
type ThreadSize =
  | '1/8'
  | '1/4'
  | '3/8'
  | '1/2'
  | '3/4'
  | '1'
  | '1-1/4'
  | '1-1/2'
  | '2';

type ThreadSelection = {
  standard: ThreadStandard;
  gender: ThreadGender;
  size: ThreadSize;
};

type CompatibilityLevel = 'ok' | 'caution' | 'no';

type CompatibilityResult = {
  level: CompatibilityLevel;
  notes: string[];
  seal: string[];
  adapters: string[];
  standards: string[];
  diagnostics: string[];
};

type ThreadConfiguratorState = {
  language: 'en' | 'ru' | 'et';
  male: ThreadSelection;
  female: ThreadSelection;
  previewMode: 'section' | 'technical';
};
```

### 14.2 Derived selectors
Required selectors/functions:

- `selectCompatibilityResult`
- `selectPreviewModel`
- `selectDiagnostics`
- `selectMatrixData`
- `selectLocalizedThreadLabels`
- `selectAssemblySummary`

---

## 15. Compatibility engine

### 15.1 Requirement
All thread compatibility logic must be moved into a dedicated domain engine.

It must not remain only as a block of inline `if` statements inside the page.

### 15.2 The engine must consider
- standard family
- gender pairing
- nominal size match
- angle compatibility
- taper / parallel compatibility
- sealing mode
- need for adapter
- standards references

### 15.3 Engine output
The engine must return not only the result level, but also a UI-ready structure containing:

- status label
- notes
- diagnostics tags
- sealing mode
- visual mismatch reasons
- adapter recommendations
- standards references

---

## 16. New visual engine

### 16.1 Approach
The preview must be built through a dedicated visual engine pipeline:

1. domain state  
2. derived geometry model  
3. render-ready visual model  
4. React SVG/Canvas renderer

### 16.2 The visual engine must calculate
- thread angle
- taper ratio
- profile type
- major / minor diameter proportions
- assembly overlap
- sealing seat location
- diagnostic markers
- mismatch overlays
- visual scale by nominal size

### 16.3 Thread realism
A full CAD geometry solver is not required in MVP, but the preview must be:
- engineering-recognizable;
- visually believable;
- consistent across thread families.

---

## 17. New diagnostics UI module

A dedicated diagnostics panel must be added, where the user sees:

- compatibility status
- plain-language engineering explanation
- sealing type
- whether thread sealing or face sealing is required
- adapter requirement
- standards references
- installation caution

Example section structure:
- `Compatibility`
- `Why`
- `Sealing`
- `Adapter`
- `Standards`
- `Field notes`

---

## 18. Matrix redesign

The existing matrix must be preserved but redesigned.

### 18.1 Mandatory improvements
- sticky headers
- responsive overflow handling
- click-to-select
- tooltips per cell
- stronger visual hierarchy
- clear color system
- optional legend panel

### 18.2 Limitation
The matrix must not become the main mode of use.
The primary workflow is configurator + preview.
The matrix remains a supporting reference tool.

---

## 19. Documentation and product consistency

### 19.1 Mandatory task
The mismatch between the following must be fixed:
- current interactive-thread app;
- utility documentation;
- metadata;
- SEO description.

At the moment, docs describe an ISO / UNC / UNF drill lookup tool, while the application actually works as a BSP/BSPT/NPT compatibility checker fileciteturn16file0 fileciteturn14file0

### 19.2 Requirement
When the new version is released, the following must be updated:
- utility description
- screenshot
- feature list
- docs page
- keywords
- FAQ
- shell summary

---

## 20. Technology stack

### 20.1 Mandatory stack
- Node.js 22 LTS
- pnpm preferred
- React 18+
- TypeScript
- Vite
- Tailwind CSS
- Zustand
- Zod
- Vitest
- React Testing Library
- Playwright
- ESLint
- Prettier

### 20.2 Additional note
For the preview, the following is acceptable:
- SVG as the primary approach
- optional Canvas layer only if justified

SVG is recommended for MVP because it:
- keeps the preview readable;
- simplifies testing;
- makes labels and callouts easier;
- improves responsive scaling.

---

## 21. Publishing and integration

### 21.1 Publishing format
The final build must be a drop-in replacement for the current runtime contract:

```text
dist/
├─ app.html
├─ assets/
│  ├─ index-xxxxx.js
│  ├─ index-xxxxx.css
│  └─ ...
```

Important:
- entry file = `app.html`
- relative asset paths
- correct operation at:
  `/utility-apps/interactive-thread/app.html`

### 21.2 Supported modes
#### A. Embedded mode
opened through the current utility shell / iframe

#### B. Standalone mode
opened directly as an independent page

---

## 22. Testing

### 22.1 Unit tests
Mandatory unit tests:
- size mismatch
- R → Rc compatibility
- R → Rp compatibility
- G → G caution
- NPT ↔ BSP incompatibility
- NPTF ↔ NPT caution
- diagnostics derivation
- visual model derivation

### 22.2 Component tests
Mandatory:
- standard selection updates the result
- size selection updates the result
- language switch works
- diagnostics panel updates
- matrix cell click applies the pair
- preview mode switch works

### 22.3 E2E tests
Mandatory scenarios:
1. open the application;
2. choose R male + Rc female;
3. verify compatible state;
4. choose G male + G female;
5. verify caution state;
6. choose NPT male + G female;
7. verify incompatible state;
8. change language;
9. open matrix;
10. choose a pair from the matrix;
11. verify preview update.

### 22.4 Visual regression
Recommended baseline screenshots:
- R → Rc
- R → Rp
- G → G
- G → Rp
- NPT → NPT
- NPTF → NPTF
- NPT → BSP mismatch
- size mismatch state

---

## 23. Acceptance criteria

The task is considered complete if:

1. the application is moved into a separate repository;
2. the project builds with Vite;
3. React + TypeScript are used;
4. the current thread compatibility logic is preserved;
5. multilingual support is preserved;
6. the interface becomes noticeably more usable and modern;
7. the preview actually shows thread pairing, not just symbolic icons;
8. the visual layer makes compatibility understandable without reading every note;
9. matrix mode is supported;
10. the documentation mismatch is fixed;
11. the build is published as a standalone artifact with `app.html`;
12. a lint/typecheck/tests pipeline exists;
13. the code is split into modules by responsibility.

---

## 24. Implementation phases

### Phase 1. Foundation
- create a separate repository;
- set up Vite + React + TS;
- configure Tailwind, linting, and tests;
- set up application shell and i18n foundation.

### Phase 2. Domain extraction
- define types / schema / catalogs;
- extract compatibility engine;
- implement selectors;
- cover the rules with unit tests.

### Phase 3. UX/UI redesign
- create the new layout;
- build configurator panels;
- build diagnostics panel;
- redesign the matrix.

### Phase 4. Visual engine
- implement thread geometry model;
- build section preview;
- build technical preview;
- add diagnostics overlays.

### Phase 5. Product consistency
- update docs;
- synchronize metadata and utility description;
- update screenshot / SEO blocks.

### Phase 6. Release
- configure `app.html` build output;
- verify embedded + standalone modes;
- configure CI/CD;
- prepare README / ARCHITECTURE.md.

---

## 25. Recommended improvements after MVP

1. Detailed tolerance-aware mode
2. Real tap/callout data integration
3. Export to PDF / PNG
4. Shareable configuration URLs
5. Adapter catalog with examples
6. Multi-standard extension:
   - ISO metric
   - UNC
   - UNF
   - BSP parallel face-seal variants
7. 3D pseudo-isometric preview
8. Manufacturer-specific port presets
9. Installation notes for instrumentation fittings
10. White-label mode

---

## 26. Final task statement

Develop a new standalone frontend application called **Interactive Thread Compatibility Configurator 2.0** in a separate repository using **Node.js + React + TypeScript + Vite**, preserving the existing BSP/BSPT/NPT/NPTF compatibility logic, but fully redesigning the architecture and interface toward a modern engineering **CAD-style configurator UX**, where thread compatibility is understandable not only through status and text recommendations, but also through a high-quality technical preview with visual representation of geometry, mating, sealing, and the reasons for incompatibility.
