# AleefShop Customer Frontend — FE-01 Foundation Review

**Version:** 1.0  
**Review date:** 2026-12-29  
**Repository:** `AleefMart/aleefmart-frontend`  
**Target branch:** `aleefshop-customer-frontend-work`  
**Scope:** Static source review only; no runtime code changed in this review.

## 1. Files inspected

- `pages/_app.js`
- `src/api-manage/MainApi.js`
- `src/api-manage/ApiRoutes.js`
- `src/redux/store/index.js`
- `src/redux/store/root-reducer.js`
- `src/contexts/settings-context.js`
- `package.json`

## 2. Confirmed findings

### F01 — QueryClient is constructed inside the App render

`pages/_app.js` creates a new React Query `QueryClient` during every `MyApp` render. A stable client instance should be provided for the browser application lifecycle. Recreating it can discard or fragment cached query state across renders.

**Recommended action:** introduce a stable client lifecycle using a ref or a module/client factory that is safe for Next.js server rendering. Preserve the current React Query v3 API and existing cache defaults.

### F02 — Redux Persist store persistor is created during render, but PersistGate is disabled

`pages/_app.js` calls `persistStore(store)` in the component body. The `PersistGate` wrapper is commented out. This means persistence rehydration is not explicitly gating the UI, while a persistor is repeatedly requested during render.

**Recommended action:** create the persistor once alongside the singleton store, then decide on rehydration behavior after checking SSR-sensitive components and initial-render assumptions. Do not enable PersistGate blindly; first test cart, auth, language, zone and module selection hydration.

### F03 — Version migration clears all localStorage

The current effect calls `localStorage.clear()` when `appVersion` changes. This removes every origin-scoped localStorage entry, including keys not owned by this app.

**Recommended action:** replace broad clearing with a versioned, app-owned key migration/cleanup allowlist. Preserve unrelated keys. Before implementation, inventory all localStorage keys read/written by the frontend, including auth, cart, zone, module, language, location and settings.

### F04 — MainApi parses persisted JSON without error handling

The request interceptor parses `language-setting`, `currentLatLng` and `module` directly with `JSON.parse`. Malformed or partially-written browser storage can throw and prevent the request from being sent.

**Recommended action:** add a small defensive storage parser with safe fallbacks; retain current header names and values. Verify expected location shape and module shape before setting headers.

### F05 — API client environment configuration needs verification

`MainApi.js` reads `NEXT_PUBLIC_BASE_URL` for Axios baseURL, but reads `NEXT_CLIENT_HOST_URL` without the `NEXT_PUBLIC_` prefix. In Next.js browser bundles, non-public environment variables are not exposed to client-side code.

**Recommended action:** confirm deployment environment configuration and whether the origin header is still required. Do not rename environment variables or change request headers until backend/CORS expectations are confirmed.

### F06 — Redux store exports two configured store instances

`src/redux/store/index.js` exports a named singleton `store`, and also default-exports another result of `configureStore` using the same persisted reducer. This creates a second store instance if any consumer imports the default export.

**Recommended action:** search all imports of this module. If the default export is unused, remove it in a separate, tested change; if used, migrate consumers to the named singleton with a controlled compatibility patch.

### F07 — Redux Persist blacklist is limited to four slices

The persisted reducer blacklists `categoryIds`, `cashbackList`, `brands` and `configData`. Other state slices are persisted, including cart, profile-related data, guest user info, location-adjacent state and store/module data.

**Recommended action:** perform a data classification review before changing persistence. Authentication tokens and authoritative monetary/order state must not become trusted merely because they are cached client-side. Server remains authoritative for prices, wallet, points, inventory, orders, rank and eligibility.

### F08 — Settings restore is browser-only and tolerant of malformed JSON

`restoreSettings()` reads `window.localStorage` and catches JSON parsing errors; it is called inside a client-side effect. This is safer than invoking it during SSR. However, the app-version `localStorage.clear()` currently also removes the saved `settings` preference.

**Recommended action:** preserve this client-only hydration pattern unless a broader SSR design is implemented. Include settings in the localStorage migration inventory.

## 3. Required compatibility checks before code changes

1. Search all imports of `store` and confirm whether both named and default exports are consumed.
2. Search all uses of `persistStore`, `PersistGate`, `localStorage` and `sessionStorage`.
3. Map sign-in, sign-out, token refresh/expiry, guest checkout and profile hydration.
4. Map zone, selected module, language and location initialization order.
5. Confirm whether any pages depend on persisted Redux state being available before first render.
6. Confirm deployed values and intended semantics for `NEXT_PUBLIC_BASE_URL` and `NEXT_CLIENT_HOST_URL`.
7. Establish baseline install/build/lint/test results in a real checkout before accepting runtime changes.

## 4. Safe implementation sequence

| Step | Change | Gate |
|---|---|---|
| FE-01A | Inventory storage keys and store imports | No behavior change |
| FE-01B | Stabilize QueryClient and persistor lifecycle | SSR + hydration regression |
| FE-01C | Add safe JSON storage parsing in MainApi | Request-header regression |
| FE-01D | Replace global localStorage clearing with app-owned migration | Auth/cart/settings regression |
| FE-01E | Consolidate Redux store export if safe | Import/build regression |
| FE-01F | Add customer shell/navigation after foundation passes | Route and responsive regression |

## 5. AleefShop integration guardrails

- Keep existing Pages Router routes working during incremental migration.
- Preserve existing customer auth, cart, checkout, order, wallet, loyalty and affiliate flows.
- Add new Social, Creator, Live Shopping, Reels, Stories, Group Buy, Prize Draw, Lucky Draw, Scratch Card, Spin & Win, Rank and ProFlow features as additive modules.
- Keep Wallet (money), Points (separate reward/progression ledgers) and Audit (independent records) distinct.
- Never calculate or authorize price, tax, stock, wallet settlement, reward release, rank or commission solely in the browser.
- Resolve country, currency, language, zone and enabled business modules from trusted configuration/API context; do not hardcode country behavior.

## 6. Review status

**Completed:** static review of the seven files listed above and identification of the findings in this document.  
**Not performed:** local install, build, lint, automated tests, browser QA, API calls against a live backend, or deployment.  
**Runtime source changes:** none in this commit.  
**Branch safety:** this documentation change is committed only to `aleefshop-customer-frontend-work`; no write was directed to `main`.
