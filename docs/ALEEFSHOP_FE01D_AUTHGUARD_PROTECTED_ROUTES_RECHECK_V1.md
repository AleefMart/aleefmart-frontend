# AleefShop FE-01D — AuthGuard & Protected Route Security

Date: 2026-12-29
Repository: AleefMart/aleefmart-frontend
Branch: aleefshop-customer-frontend-work

## 1. Recheck scope and findings
Directly inspected:
- `src/components/route-guard/AuthGuard.js`
- `pages/profile/index.js`
- `pages/checkout/index.js`
- `src/api-manage/hooks/useGetConfigData.js`
- `src/helper-functions/getToken.js`
- `src/components/checkout/item-checkout/index.js`
- `src/components/checkout/parcel/index.js`
- `src/components/checkout/Prescription/index.js`
- `src/components/cards/GuestCheckoutModal.js`
- `src/components/route-guard/ZoneGuard.js`
- `src/components/layout/MainLayout.js`

Repository tree review found only two direct page-level AuthGuard usages: profile and checkout. A code-search request did not return indexed results, so this is a targeted inventory, not proof that no indirect or dynamically imported use exists.

### Confirmed route policy
- `/profile` wraps customer account content with AuthGuard and now requires a token; a guest ID alone is not sufficient.
- `/checkout` wraps parcel, prescription, campaign, cart and buy-now checkout with AuthGuard and explicitly opts into guest access.
- Guest checkout requires both a non-empty `guest_id` and server-provided `guest_checkout_status === 1`.
- `/track-order` has no AuthGuard in the inspected page files; it is intentionally a public tracking entry point in the current frontend. Order ownership/verification must be enforced by its API.
- Guest checkout UI and order components pass guest ID/contact data into order flows; the guard must not erase guest identity during ordinary logout.

## 2. Code changes committed
### AuthGuard
- Token is the only credential accepted for authenticated-only pages.
- Guest access is disabled by default.
- Guest access requires the calling page to pass `allowGuest`, a stored guest ID, and config status equal to numeric 1 (string "1" is also accepted).
- When guest config is not yet in Redux, AuthGuard refetches the existing config query before deciding. If config cannot be established, it fails closed.
- localStorage access is wrapped; storage failures do not grant access.
- Unauthorized users are redirected with `router.replace`, not a history-pushing navigation.
- Effect cleanup prevents a stale async config response from changing state after unmount.

### Checkout
- `pages/checkout/index.js` now explicitly passes `allowGuest` to AuthGuard.
- This keeps guest access scoped to checkout, rather than implicitly enabling it on every guarded page.

## 3. Important security boundary
AuthGuard is a client-side navigation control, not an authorization boundary. It cannot validate token authenticity, expiry, account status, order ownership, or prevent direct API calls. Laravel/backend middleware and every private API endpoint must independently validate authentication and resource ownership. Public tracking APIs must require sufficient order reference/verification data and avoid leaking another customer's order details.

## 4. Remaining checks / no-missing checklist
- [ ] Confirm backend guest checkout flag semantics and ensure the same flag is enforced at order-placement APIs.
- [ ] Confirm wallet, loyalty, affiliate, referral, account, order history and reward endpoints reject missing/invalid/expired bearer tokens.
- [ ] Confirm public tracking endpoint validates order reference/phone/OTP as designed and does not expose personal data by predictable order ID.
- [ ] Confirm guest ID cannot be forged to access another guest's order or personal data.
- [ ] Test config API failure and slow response on checkout.
- [ ] Test guest checkout enabled/disabled, guest ID present/absent, token present/absent, expired token and malformed storage.
- [ ] Test all checkout modes: cart, campaign, buy-now, parcel and prescription.
- [ ] Test profile routes with guest-only session and with authenticated session.
- [ ] Browser-refresh and direct-URL tests; verify private API responses are protected independently.

## 5. Limitations
This pass inspected the frontend files listed above and updated the client guard. Backend source was not available in this repository audit. No dependency install, build, lint, automated test, browser QA, live API test, or deployment was run. The checklist above remains open until backend and runtime evidence is available.
