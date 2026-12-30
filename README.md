# B-MAKAM Welfare Foundation

## Technology
- React and Vite with TypeScript
- Bun package manager
- Tailwind CSS v4
- Redux Toolkit and React Redux
- React Router
- i18next and react-i18next
- React Hook Form and Zod
- Sonner, Lucide React and react-country-flag

## Setup
```bash
bun install
bun run dev
```

## Build
```bash
bun run typecheck
bun run build:css
bun run build
bun run preview
```

bun dev -- --host 0.0.0.0

## Data architecture
Static JSON datasets are in `public/data`. Redux feature slices load them once with `createAsyncThunk`. Add a dataset with `createDataSlice("name", "file.json")`, register its reducer in `src/app/store.ts`, and read it with a selector.

## Media API
The media browser reads categories, albums, album photographs and videos from the Laravel read-only API configured by the required `VITE_API_BASE_URL` environment variable (for example, `http://localhost:8000/api`). The frontend does not choose a backend URL in code. Lists use server-side pagination and support search, category, event-date range, year, sort and featured filters. Set `VITE_MEDIA_BASE_URL` to the backend origin without `/api` (for example, `http://localhost:8000`) to generate public `/storage/...` URLs. If omitted, the frontend derives the media origin by removing a trailing `/api` from `VITE_API_BASE_URL`.

Donation fund selectors and homepage campaign cards currently reuse the public category records from `/v1/media/categories`. The selected fund is identified by its category slug, and names and descriptions use the API's localized fields where available.

## Public treatment cases
The public treatment-case directory and detail page are available at `/:lang/treatment-cases` and `/:lang/treatment-cases/:slug`. They use `VITE_API_BASE_URL` with the Laravel `/v1/treatment-cases` list and detail endpoints. Case doctors are rendered from the public nested doctor fields; patient data is limited in the frontend to the case's anonymous display name, age and gender. There is no public patient directory or doctor-ID filter.

The backend must enforce case publication approval, active status, current patient consent and publication date on the list, detail, PDF, image and document endpoints. The frontend does not grant or infer consent. The old `public/data/patients.json` and `public/images/patient/` files are retained but are no longer used by the application; because they are inside `public/`, their static URLs remain accessible until those files are removed from the deployment.

The homepage shows up to three recent published treatment cases. Filament rich-text fields are rendered through the sanitized `RichText` component, which supports HTML plus Markdown heading lines. Detail back buttons return to the prior in-app page and restore the previous section/scroll position where available.

## Languages
Language definitions are in `src/i18n/languages.ts`. English and Bangla currently have complete translation resources and are selectable. Other languages appear as "Coming soon" and are intentionally disabled; adding a language requires reviewed `common.json` and `home.json` files under `src/i18n/locales/<code>/` before setting `available: true`.

Representative flags use ISO country codes from the language configuration. Change a flag by changing `country`.

### Language loading screen
The full-screen language transition is controlled at build time:

```env
VITE_LANGUAGE_LOADING_ENABLED=true
VITE_LANGUAGE_LOADING_DURATION_MS=4000
```

Set `VITE_LANGUAGE_LOADING_ENABLED=false` to disable it. The duration must be between 3000 and 5000 milliseconds. Copy `.env.example` to `.env.local` to configure these values locally; production deployments should set them before building.

## SEO
English page titles, descriptions, target phrases and organization details are maintained in `src/i18n/locales/en/seo.json`. The production build generates route-specific metadata for English and Bangla pages, including canonical URLs, language alternates, social sharing tags and JSON-LD structured data. Keep `public/sitemap.xml` in sync when adding or removing public routes, and submit it to Google Search Console after deployment.

## Installability and feeds
The web app manifest is served from `/manifest.webmanifest`. Production builds bundle the TypeScript service worker to `/service-worker.js`; it caches the app shell and static assets for repeat visits and offline fallback. The RSS feed is available at `/feed.xml`. The feed currently lists foundation program information; add verified items as new updates become available. Lightweight AMP pages are generated under `/amp/<language>/<route>/`; interactive forms link back to the full site.

## Theme
Central brand and shadcn-style semantic tokens are in `src/assets/css/theme.css`, with Tailwind mappings and base styles in `src/assets/css/input.css`. Prefer semantic Tailwind utilities such as `bg-primary`, `text-primary-foreground`, `bg-card`, and `text-muted-foreground` for component styling.

## Routing
Application routes are registered with React Router's `createBrowserRouter` in `src/app/router.ts`; `src/App.tsx` mounts the router provider and initializes shared data.

## Forms
Contact, volunteer, partnership and donation inquiries are stored only in browser localStorage. They are not delivered to the foundation. Storage keys are implemented in `src/services/storage/localStorage.ts`. Do not store financial or payment secrets in browser storage.

## Future payments
Laravel integration belongs in `src/services/api`. Laravel must validate the amount and details, create a pending record, start the gateway and verify callback status. Never trust client success or store gateway secrets in React.

## Static deployment
Build with `bun run build` and upload the **contents** of `dist/` to the cPanel domain's document root (usually `public_html/`), not the `dist` folder itself. The build copies `public/.htaccess` to that root; keep it so Apache serves real files and applies SPA fallback only to app routes. Verify `/sitemap.xml` and `/service-worker.js` over HTTPS after upload. Bun is not needed on the production server.
# bmakam-welfare-foundation-react-redux
