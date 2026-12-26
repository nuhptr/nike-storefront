# Nike Storefront

Modern Nike footwear storefront built with **Astro 7**, **Tailwind CSS v4**, **Base UI**, and **Model–View–Presenter (MVP)** architecture following all five **SOLID** principles. Static sections compile to pure HTML with **0 KB** of client JavaScript, while interactive islands hydrate selectively with Nano Stores Presenters.

![Nike Storefront Hero Preview](./public/images/preview/preview-hero.png)

## Architecture (MVP + Separated Data Layer)

```text
src/
├── models/             # Pure TypeScript domain interfaces & port contracts (IStorefrontRepository, INewsletterService)
├── data/               # Concrete static datasets, StaticStorefrontRepository, & LocalNewsletterService
├── presenters/         # StorefrontPresenter & Nano Stores reactive island Presenters (*.presenter.ts)
├── views/
│   ├── layouts/        # Base HTML document shell & SEO metadata
│   ├── components/     # Base UI + Tailwind v4 primitives (ui/), Astro cards, & interactive React islands
│   └── sections/       # Static page sections with content-visibility deferral
├── styles/             # Tailwind CSS v4 @theme design tokens (tokens.css) & utilities (index.css)
└── pages/              # Thin composition root wiring StorefrontPresenter to Views
```

| Layer                            | Key Modules                                                                                                  | Responsibility                                                                                            |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| **Models** (`@models/*`)         | `navigation.model.ts`, `catalog.model.ts`, `newsletter.model.ts`, `storefront.model.ts`                      | Immutable domain types and repository/service port contracts (ISP, DIP).                                  |
| **Data** (`@data/*`)             | `navigation.data.ts`, `catalog.data.ts`, `engagement.data.ts`, `storefront.data.ts`, `newsletter.service.ts` | Concrete static datasets and `StaticStorefrontRepository` / `LocalNewsletterService` adapters (SRP, LSP). |
| **Presenters** (`@presenters/*`) | `storefront.presenter.ts`, `hero-showcase.presenter.ts`, `navbar.presenter.ts`, `newsletter.presenter.ts`    | View-ready presentation slices and framework-agnostic Nano Stores state/actions (OCP, DIP).               |
| **Views** (`@views/*`)           | `BaseLayout.astro`, `NavbarIsland.tsx`, `HeroShowcaseIsland.tsx`, `SubscribeFormIsland.tsx`, sections        | Passive Astro views and React 19 interactive islands consuming typed Presenter slices.                    |

## Performance & Security Strategy

| Optimization / Control     | Implementation                                                                                                      | Purpose                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| **Selective Hydration**    | `client:idle` (`NavbarIsland`, `HeroShowcaseIsland`), `client:visible` (`SubscribeFormIsland`)                      | Prevents blocking initial paint and defers off-screen island JS until viewport entry. |
| **Image Prioritization**   | `loading="eager" fetchpriority="high"` on Hero LCP; `loading="lazy" decoding="async"` below the fold                | Maximizes Largest Contentful Paint while deferring off-screen decoding.               |
| **Off-Screen Rendering**   | `@utility section-defer` (`content-visibility: auto; contain-intrinsic-size: auto 600px`)                           | Skips layout and paint work for below-the-fold sections until needed.                 |
| **OWASP Security Headers** | `vercel.json` (`CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) | Enforces defense-in-depth HTTP hardening at the edge.                                 |
| **AI Crawler Protection**  | `public/robots.txt` + Varlock `.env.schema`                                                                         | Blocks automated AI training scrapers and validates environment configuration.        |

## Prerequisites & Commands

- **Node.js** `>=26.0.0` and **[Bun](https://bun.sh)**

```bash
bun install             # Install dependencies
bun run dev             # Start local Astro dev server
bun run check           # Run Astro diagnostics and TypeScript strict check
bun run format          # Format codebase with Prettier (Astro + Tailwind plugins)
bun run build           # Type-check and build production static bundle
bun run preview         # Preview production build locally
bun run security:audit  # Run Bun dependency security audit
```

## License

MIT
