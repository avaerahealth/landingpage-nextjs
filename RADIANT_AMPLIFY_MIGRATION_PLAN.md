# Radiant → AWS Amplify Next.js migration proposal

## Goal

Update `landingpage-nextjs` so it keeps the existing AWS Amplify Gen 2 backend/deployment setup, while replacing the current starter Todo UI with the Tailwind Plus **Radiant** marketing site layout from `radienttemplate/radiant-ts`.

## Recommended approach

Use **`landingpage-nextjs` as the deployment project** and treat **`radienttemplate/radiant-ts` as the UI source of truth**.

Keep these pieces from `landingpage-nextjs`:

- `amplify/` backend resources
- `amplify.yml` build/deploy pipeline
- Amplify runtime packages and generated outputs

Bring in these pieces from `radienttemplate/radiant-ts`:

- App Router pages and layouts
- shared UI components
- Tailwind styling entrypoint
- optional Sanity blog/studio implementation

## Key findings from the current repo

### `landingpage-nextjs`

- It is an Amplify Gen 2 starter with `auth` and `data` configured under `amplify/`.
- `app/page.tsx` is still the starter Todo demo and calls `Amplify.configure(outputs)` directly in the page.
- `app/page.tsx` imports `./../app/app.css`, but `app/app.css` does not exist.
- `app/layout.tsx` and `app/globals.css` are still generic starter files.
- `public/` already contains the Radiant image and SVG assets, which reduces migration work.
- `package.json` already contains nearly all Radiant UI dependencies; the main additions vs Radiant are the Amplify packages.
- `sanity.config.ts` already exists, but it points to `./src/sanity/*` even though there is no root `src/` directory yet.

### `radienttemplate/radiant-ts`

- It is a Next.js 15 + React 19 + Tailwind CSS v4 App Router project.
- It uses `src/app`, `src/components`, `src/styles`, and `src/sanity`.
- The home page is composed from reusable components like `Navbar`, `Footer`, `Testimonials`, `BentoCard`, etc.
- It includes extra routes: `company`, `pricing`, `login`, `blog`, and `studio`.
- It expects Tailwind to load from `src/styles/tailwind.css`.

## Important compatibility observation

The two projects are already very close on dependencies and Next.js versioning. This is good news: the work is mostly **file structure and integration**, not package churn.

## Proposed target structure

For the cleanest merge, keep the current repo root as the Next.js app and flatten the Radiant `src/` structure into root-level folders:

- `app/` ← from `radienttemplate/radiant-ts/src/app/`
- `components/` ← from `radienttemplate/radiant-ts/src/components/`
- `styles/` ← from `radienttemplate/radiant-ts/src/styles/`
- `sanity/` ← from `radienttemplate/radiant-ts/src/sanity/`

This avoids changing the current alias in `tsconfig.json`, which is already:

- `@/* -> ./*`

That means Radiant imports like `@/components/...` and `@/sanity/...` will work if those folders live at the repo root.

## Proposed file changes

### 1. Replace the starter homepage with the Radiant landing page

Replace:

- `app/page.tsx`

With the Radiant home page adapted from:

- `radienttemplate/radiant-ts/src/app/page.tsx`

Result:

- removes the Todo demo UI
- removes the broken `app/app.css` import
- makes the homepage match the purchased template

### 2. Replace the root layout and global styling

Replace/update:

- `app/layout.tsx`
- `app/globals.css`

Recommended change:

- make `app/layout.tsx` follow the Radiant layout structure
- import Tailwind styling from a Radiant-derived stylesheet
- carry over metadata and external font stylesheet links from the template

Two reasonable implementation options:

1. Keep using `app/globals.css` and paste the Radiant Tailwind entry there.
2. Create `styles/tailwind.css` and import it from `app/layout.tsx`.

I recommend option 2 because it preserves a clear separation between app shell and shared styling.

### 3. Add the shared Radiant component library

Add a new root folder:

- `components/`

Copy the reusable UI files from:

- `radienttemplate/radiant-ts/src/components/*`

These components drive almost all of the landing page layout and interactions.

### 4. Add the Tailwind style entrypoint

Add:

- `styles/tailwind.css`

Based on:

- `radienttemplate/radiant-ts/src/styles/tailwind.css`

This should become the primary global styling entry for the marketing site.

### 5. Decide whether to migrate only the landing page or the full Radiant site

#### Option A — MVP landing page only

Migrate now:

- `/`
- shared layout/components/styles

Defer for later:

- `/company`
- `/pricing`
- `/login`
- `/blog`
- `/studio`

Best if the immediate goal is to deploy a branded marketing homepage on Amplify quickly.

#### Option B — Full Radiant parity

Also migrate:

- `app/company/page.tsx`
- `app/pricing/page.tsx`
- `app/login/page.tsx`
- `app/blog/...`
- `app/studio/...`

Best if you want the purchased template largely intact at launch.

### 6. Add the Sanity implementation only if blog/studio is required

If you want the Radiant blog and Studio features, also add:

- `sanity/` from `radienttemplate/radiant-ts/src/sanity/`

And update these existing root files to point to the new root-level folder:

- `sanity.config.ts`
- `sanity.cli.ts`

For example, references like `./src/sanity/...` should become `./sanity/...`.

If blog/studio is **not** needed for launch, this can be postponed.

### 7. Keep Amplify backend files, but remove starter UI coupling

Keep as-is:

- `amplify/backend.ts`
- `amplify/auth/resource.ts`
- `amplify/data/resource.ts`
- `amplify.yml`

Recommended frontend change:

- do **not** keep Amplify configuration inside the homepage component
- move Amplify client setup into a small dedicated client-only provider if the site still needs auth/data on the frontend

If the initial launch is just a marketing site, the Amplify backend can remain deployed without being surfaced on the homepage.

### 8. Remove leftover starter files that no longer fit

Likely removable after migration:

- `app/page.module.css`
- starter-specific content in `app/globals.css`
- the broken `app/app.css` import in `app/page.tsx`

## Dependency changes

Most Radiant dependencies already exist in `landingpage-nextjs/package.json`.

### Likely no new dependency install is needed for the main layout

Already present:

- `next`, `react`, `react-dom`
- `tailwindcss`, `@tailwindcss/postcss`
- `@headlessui/react`
- `@heroicons/react`
- `clsx`
- `framer-motion`
- `react-use-measure`
- Sanity-related packages

Additional dependencies unique to `landingpage-nextjs` that should remain:

- `aws-amplify`
- `@aws-amplify/ui-react`
- Amplify backend/dev packages

## Amplify hosting notes

### What should stay unchanged

- `amplify.yml` already looks appropriate for Amplify Gen 2
- `npm run build` outputs to `.next`, which matches the current config

### What to watch for

- If Sanity blog/studio is migrated, Amplify environment variables will be needed for the Sanity project configuration.
- If login is wired to Amplify Auth later, the placeholder Radiant login page should be replaced with real Cognito/Amplify UI flows.
- Any client-only components from Radiant must keep their `'use client'` directives when copied.

## Proposed migration phases

### Phase 1 — launchable branded homepage

1. Replace `app/layout.tsx`
2. Replace `app/page.tsx`
3. Add `components/`
4. Add `styles/tailwind.css`
5. Update layout imports and metadata
6. Remove starter CSS leftovers
7. Build and fix any import/path issues

### How to test Phase 1

#### Run locally

From the `landingpage-nextjs` project root:

1. Run `npm run dev`
2. Open `http://localhost:3000`

#### What you should see on `/`

- the Radiant-style marketing homepage instead of the Todo starter
- a top navigation/header area
- the hero section with the large “Close every deal.” headline
- screenshot/image sections and bento-style feature cards
- the testimonials section
- the Radiant footer/call-to-action area

#### What you should NOT see

- `My todos`
- the `+ new` Todo button
- the Amplify starter success message
- missing-style rendering caused by the broken `app/app.css` import

#### Basic checks in the browser

- the page should load without a Next.js error overlay
- images from `public/` should render correctly
- the layout should look styled, not plain unformatted HTML
- mobile menu interactions and animated sections should work without console errors

#### Basic checks in the terminal

- `npm run dev` should start successfully
- there should be no `Module not found` errors
- there should be no CSS import errors

#### Build verification

After the local page looks correct, run:

1. Stop the dev server
2. Run `npm run build`

Expected result:

- the production build completes successfully
- no unresolved import/path errors remain

#### Expected limitation after Phase 1

If we only migrate the homepage in Phase 1, links such as `/pricing`, `/company`, `/blog`, `/login`, or `/studio` may still be incomplete until Phase 2/3 unless we also add temporary placeholder pages.

#### Optional Amplify smoke test after deployment

Once deployed to AWS Amplify, the hosted URL should show the same branded homepage you saw locally, with the same styles, images, and layout sections.

### Phase 2 — add remaining Radiant pages

1. Add `company`, `pricing`, and `login`
2. Update internal navigation links
3. Verify all public assets resolve correctly

### Phase 3 — optional CMS and auth integration

1. Add `sanity/` and blog/studio routes
2. Set Amplify env vars for Sanity
3. Replace placeholder login with Amplify Auth experience

## Recommended final direction

I recommend **Phase 1 first**:

- keep the existing Amplify backend/deploy setup
- replace the starter UI with the Radiant homepage and shared components
- defer blog/studio/login integration until the branded site is live

This gives you the fastest path to an AWS Amplify deployment that looks like the purchased Tailwind Plus template, without taking on unnecessary CMS/auth work in the same step.

## Concrete next implementation step

If you want, the next coding pass should:

1. migrate the Radiant homepage + layout into `landingpage-nextjs`
2. preserve the Amplify backend files untouched
3. get the app building locally before touching blog/studio/auth