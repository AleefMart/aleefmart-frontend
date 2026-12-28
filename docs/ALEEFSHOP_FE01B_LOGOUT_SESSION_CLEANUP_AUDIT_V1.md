# AleefShop FE-01B — Logout & Session Cleanup Audit

Date: 2026-12-29
Repository: AleefMart/aleefmart-frontend
Audited ref: aleefshop-customer-frontend-work
Status: Static source inspection only; no code changed in this audit.

## 1. Scope inspected
- `src/components/header/second-navbar/account-popover/Menu.js`
- `src/components/header/top-navbar/drawer-menu/DrawerMenu.js`
- `src/components/header/top-navbar/drawer-menu/MobileTopMenu.js`
- `src/components/profile/MenuBar.js` and `SideDrawer.js`
- `src/components/route-guard/AuthGuard.js`
- Redux store, root reducer, and profile/cart/wishlist/guest/stored-data/utils slices
- `src/api-manage/MainApi.js`

A repository code-search attempt for logout/token cleanup references returned no indexed matches, so findings below are limited to directly inspected files and are not an exhaustive repository-wide call-site inventory.

## 2. Confirmed logout implementations

### Desktop account popover
File: `src/components/header/second-navbar/account-popover/Menu.js`
- Shows a confirmation dialog.
- On confirmation, waits 500 ms, refetches cart, dispatches `setLogoutUser(null)`, removes localStorage `token`, closes the popover, shows success toast, and navigates to `/home`.
- It does not clear the Redux wishlist or cart.
- It does not clear other user-related Redux data visible in the inspected slices.
- `setTimeout` work is not awaited; the surrounding try/catch cannot catch errors thrown later inside the callback. Loading state is not visibly reset on completion.

### Mobile drawer
File: `src/components/header/top-navbar/drawer-menu/DrawerMenu.js`
- On confirmation, waits 500 ms, dispatches `setLogoutUser(null)`, removes localStorage `token`, closes drawer, shows success toast, clears wishlist, calls `setClearCart()`, and navigates.
- `setClearCart()` only filters items for the current module; it does not guarantee all module carts are cleared.
- It still does not reset every user-related cache/state slice.
- Same un-awaited timeout / try-catch limitation.

### Auth guard
File: `src/components/route-guard/AuthGuard.js`
- Allows access when either `token` or `guest_id` exists.
- The later `guest_checkout_status` condition is effectively redundant for the guest case because the preceding `token || guest` condition already accepts any guest ID.
- This is an authorization logic issue to review separately: guest checkout permission and authenticated-only pages should not be conflated.
- The effect reads localStorage after router readiness; no explicit storage exception handling.

## 3. Persistence and session findings
- Redux Persist uses key `sixam-mart` and persists the combined root reducer.
- Only `categoryIds`, `cashbackList`, `brands`, and `configData` are blacklisted. Therefore profile/cart/wishlist and other state are within the persisted reducer unless separately cleared.
- `profileInfo` has `setLogoutUser`, but that reducer only sets `profileInfo`; coupon data remains.
- `cart` has `setClearCart`, but it only clears the current module's cart entries. Campaign and Buy Now arrays are separate fields.
- `wishList` has `clearWishList`.
- `guestUserInfo` has `clearGuestUserInfo`, but the inspected logout handlers do not dispatch it.
- `storedData` has `setResetStoredData`, which resets the full slice including saved addresses and public catalog caches; it is not currently used by logout. Do not dispatch it blindly without deciding which public caches should remain.
- `utils` includes UI/session-adjacent state such as welcome modal and order information; logout handlers only close the welcome modal in the desktop path.
- `MainApi.js` attaches the bearer token from localStorage to requests when present. No response interceptor for 401/token expiry is active in the inspected file (the old implementation is commented out).
- No backend logout/revocation endpoint was established by the inspected frontend files. Removing a browser token is not proof that a server-side session/token has been revoked.

## 4. Prioritized remediation plan

### P0 — unify both logout entry points
Create one shared logout flow used by desktop and mobile. Keep the confirmation UX, then:
1. Remove the authentication token and legacy credential key `userDatafor` (defense-in-depth; the sign-in component already has a legacy cleanup).
2. Clear authenticated profile and user-private coupon/session state.
3. Clear wishlist.
4. Clear all cart module entries and campaign/Buy Now selections, without relying on the current selected module.
5. Clear user-specific guest/order/contact state only where the product's guest-session policy requires it; do not blindly delete `guest_id` if guest carts/orders must survive.
6. Reset private address/account caches while preserving safe public catalog, language, country, zone, and theme preferences.
7. Navigate only after cleanup completes; use awaited async flow rather than an un-awaited timeout.
8. Handle storage failures and display an error if cleanup/navigation fails; do not claim server-side revocation unless a backend endpoint is confirmed.

### P1 — AuthGuard policy
Separate authenticated-only routes from guest-allowed routes. Require `token` for authenticated profile/wallet/points/reward pages; allow `guest_id` only for explicitly guest-capable flows. Enforce the same policy server-side/API-side.

### P1 — token expiry
Confirm backend 401 semantics, then add a single-flight expiry handler that clears the same private client state and redirects safely. Avoid redirect loops and preserve a safe return URL.

### P2 — test coverage
- Desktop and mobile logout parity.
- Cart across multiple modules, wishlist, coupon/profile cache reset.
- Guest checkout preservation/clearing according to policy.
- Refresh after logout must not restore private data from Redux Persist.
- Expired token / 401 behavior.
- Storage disabled or malformed storage.
- API requests after logout must not send the old bearer token.

## 5. Acceptance criteria
- Both logout controls call the same cleanup implementation.
- No old authenticated token is sent after logout.
- No private profile, wallet, reward, order, or wishlist data is visible to the next user in the same browser.
- Safe public preferences and public catalog caches are preserved.
- Guest checkout behavior is explicit and regression-tested.
- Backend token revocation status is documented separately from client-side cleanup.

## 6. Limitations
This was a static source audit of the paths listed above. No dependency install, build, lint, unit/integration tests, browser QA, backend API inspection, live API test, or deployment was performed. No source code was modified in this audit.
