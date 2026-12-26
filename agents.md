# Project Rules & Guidelines (`agents.md`)

## Stack & Runtime

- **Framework:** Latest stable **Astro 7** (`astro`, `@astrojs/react`, `@astrojs/check`) with React 19 islands.
- **Runtime & Package Manager:** Node.js `>=26.0.0`, managed exclusively with **Bun** (`bun install`, `bun run`).
- **Styling & UI:** Tailwind CSS v4 (`@tailwindcss/vite`, `@import "tailwindcss"`, `@theme inline`) with **Base UI** (`@base-ui/react`) and `devl.dev` / `coss ui` (`components.json`).
- **State Management:** Lightweight `nanostores` + `@nanostores/react` inside reactive island Presenters.
- **Environment Validation:** Validate environment variables via **Varlock** (`.env.schema`).

## MVP Architecture with Separated Data Layer

Keep `src/` strictly organized into **6 focused directories**:

```text
src/
├── models/        # Pure TypeScript domain interfaces & repository/service ports (*.model.ts)
├── data/          # Concrete static datasets, StaticStorefrontRepository, & LocalNewsletterService
├── presenters/    # Presenter classes, factories, & Nano Stores island Presenters (*.presenter.ts)
├── views/
│   ├── layouts/      # Base HTML document shell & SEO metadata
│   ├── components/   # Reusable Base UI primitives (ui/), Astro cards, & interactive React islands
│   └── sections/     # Page sections composed from components
├── styles/        # Tailwind CSS v4 design tokens (tokens.css) & utilities/base rules (index.css)
└── pages/         # Thin composition root binding StorefrontPresenter to Astro views
```

### Path Aliases (`tsconfig.json` & `astro.config.mjs`)

- `@data/*` -> `./src/data/*`
- `@models/*` -> `./src/models/*`
- `@presenters/*` -> `./src/presenters/*`
- `@views/*` -> `./src/views/*`
- `@styles/*` -> `./src/styles/*`
- `@/*` -> `./src/*`

## SOLID & Code Quality Standards

1. **SRP:** Separate domain models (`models/`), concrete datasets/adapters (`data/`), presentation logic (`presenters/`), and passive UI (`views/`). Keep every source file `<= 100` lines (`< 120` ceiling).
2. **OCP:** Extend UI primitives (`Button`, `Badge`) via `cva` variants; extend data sources by implementing `IStorefrontRepository` or `INewsletterService`.
3. **LSP:** Any concrete repository or newsletter service must remain substitutable without breaking Presenter invariants.
4. **ISP:** Pass only narrow typed slices (`presenter.navbar`, `presenter.hero`, etc.) to each section.
5. **DIP:** Presenters depend on `IStorefrontRepository` and `INewsletterService` abstractions injected via constructors/factories.
6. **Naming & JSDoc:** Zero single-character or abbreviated variable/parameter names. Document all exported interfaces, classes, methods, functions, components, and Astro frontmatter with `/** ... */`.

## Performance & Security

- Use `client:idle` for above-the-fold islands (`NavbarIsland`, `HeroShowcaseIsland`) and `client:visible` for below-the-fold islands (`SubscribeFormIsland`).
- Apply `loading="eager" fetchpriority="high"` on Hero LCP images and `loading="lazy" decoding="async"` on below-the-fold images with explicit `width`/`height`.
- Apply `@utility section-defer` (`content-visibility: auto`) to below-the-fold sections.
- Maintain OWASP HTTP security headers in `vercel.json` and AI crawler disallow rules in `public/robots.txt`.

## Verification Commands

```bash
bun run format:check
bun run check
bun run build
bun run security:audit
```
