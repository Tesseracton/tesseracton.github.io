# Tesseracton website

Next.js 16 App Router, React, TypeScript, and Tailwind CSS 4. Requires Node.js 20.9 or newer.

## Development

```sh
npm ci
npm run dev
```

Open http://localhost:3003. Routes: `/`, `/tag`, `/aegis-os`, `/services`, `/company`, `/contact`, `/infrastructure-intelligence`, and `/ai-trust-fabric`. Legacy links such as `/#tag` are upgraded to their corresponding routes in the browser.

## GitHub Pages production

The production origin defaults to `https://tesseracton.com`. The workflow sets `SITE_URL` explicitly. Preserve `public/CNAME` and `public/.nojekyll`.

```sh
npm run typecheck
npm run build
python -m http.server 3004 --directory out
```

Deploy the generated `out/` folder to GitHub Pages. Directory index pages support direct route visits. Images are served as static local assets; no Next.js image server is required. Metadata routes and the social image are generated at build time.

Pull requests build without deploying. Pushes to `main` build and publish through the existing Pages workflow. Merge `pages-integration`, which preserves both repositories' histories, instead of the unrelated `website-update` branch.

### Analytics

GA4 uses measurement ID `G-PHM2NY375K`. The tag loads after visitors accept analytics cookies on the configured production origin. Visitors can withdraw consent through **Cookie settings** in the footer. Page views count pathname changes and omit query strings and fragments.

In the GA4 web stream for this ID, turn off **Enhanced measurement** so that page views come from the site's explicit tracking and optional interaction tracking stays off. At minimum, disable **Page changes based on browser history events** in the stream's Page views settings to prevent duplicate page views.

Microsoft Clarity project `znen3s3nof` uses the same production-only cookie controls. The expanded consent prompt asks visitors who previously accepted GA4 alone to make a new choice. Previous rejections still apply. The contact and pilot form areas, including their confirmation messages, are explicitly masked. Withdrawing consent reloads the current page so Clarity cannot continue in cookieless mode.

In the Clarity project's **Settings → Setup**, turn off default cookie placement so cookies require the site's Consent V2 signal. The site grants analytics storage after acceptance and keeps advertising storage denied.

## Structure and images

- `src/app`: static route pages, per-route metadata, shared layout, sitemap, robots, and generated social image.
- `src/views` and `src/components`: existing design and interactions, with route-specific client entry points and shared modal state.
- `src/index.css`: shared graphite/amber tokens and responsive component styles, processed by the Tailwind PostCSS plugin.
- `src/lib/seo.ts`: metadata descriptions and the public site origin.

The homepage uses a locally generated illustrative compute-rack image at `public/images/compute-rack.webp`, served through Next.js Image with responsive sizes and priority loading. Product architecture illustrations use accessible HTML and SVG; the TAG hardware-layer selector remains interactive. No new runtime dependencies were added.

## Design system

The visual direction is an engineering ledger: graphite surfaces, warm white text, an amber signal accent, IBM Plex Sans and IBM Plex Mono. Shared roles live in `src/index.css`; use `control`, `control-primary`, `field`, `type-display`, `type-section`, and the responsive page/section classes rather than introducing local palette values. Buttons have a 44px minimum height, keyboard focus is visible, and reduced-motion preferences disable transitions. Product status labels distinguish specifications, illustrative demos, and concepts.

The homepage combines an editorial product index with a four-layer architecture rail. `ProductMasthead`, `ProductDiagram`, and `BrandMark` provide shared product framing. Keep the demo boundaries and the existing APIs and state transitions intact when extending these components.

Hero image prompt: an unbranded enterprise GPU rack on the right of a wide dark graphite composition, brushed-metal vent fins, warm white architectural lighting and restrained amber indicators; empty space on the left for live HTML text; no text, logos, holograms or neon. The asset is illustrative, not a photograph of a deployed Tesseracton installation.

Design workflow: [Unslop by Damir Sokolovsky](https://heydamir.design/unslop), CC BY 4.0.

The contact form and the pilot request dialog post to [Web3Forms](https://web3forms.com) from the browser through `src/lib/web3forms.ts`. The access key there is a public alias for the receiving inbox, not a secret; to change the recipient, create a new key for that inbox. Tests mock the Web3Forms endpoint and never send real submissions.

## Verification

```sh
npx playwright install chromium
npm run build
npm test
```

Tests cover server-rendered content and metadata, desktop/mobile hydration, navigation and legacy links, interactive controls, sitemap, robots, social-image optimization, and 404 responses. Tests start the production server if port 3003 is free, or reuse the existing server.

`node scripts/capture-design.mjs after` captures all eight routes at desktop and mobile widths to ignored `.design-checks/` files. The migration was compared against the original Vite site's `before` captures. With both sets of captures present, `node scripts/compare-design.mjs` checks page text, content heights, heading positions, and typography.
