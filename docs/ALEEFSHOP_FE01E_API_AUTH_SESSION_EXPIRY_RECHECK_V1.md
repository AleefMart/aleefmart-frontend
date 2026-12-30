# AleefShop FE-01E — API Authentication, 401 & Session Expiry Recheck

**Branch:** `aleefshop-customer-frontend-work`  
**Scope:** Customer frontend API authentication and browser-side expired-session handling.

## Findings before implementation

- `src/api-manage/MainApi.js` is the shared Axios instance used by the inspected customer order/profile/coupon API wrappers.
- It read the customer token from localStorage and attached a Bearer header when present. It had no active response interceptor; an older 401 handler was commented out.
- The request interceptor parsed optional localStorage JSON without a protective try/catch and did not remove a stale Authorization header when no token was available.
- `src/api-manage/api-error-response/ErrorResponses.js` had a legacy 401 handler that navigated and removed the token but did not clear the shared customer Redux state. Its `onErrorResponse` called `handleTokenExpire(item)` without passing the response status, so that path could not reliably identify 401.
- The inspected `orderApi.js`, `profileApi.js`, and `couponApi.js` wrappers use `MainApi`; no separate Axios client was found in these wrappers.
- The auth hook `useSignIn.js` uses `MainApi`. No refresh-token endpoint or refresh-token hook was identified in the inspected route constants/auth tree. This is not proof that no backend refresh capability exists.
- `pages/_app.js` already owns the Redux store provider and app-level effects, so it can safely handle an event without importing the Redux store into Axios modules.

## Implemented on the working branch

1. Added `src/utils/dispatchCustomerSessionExpired.js`, a small browser event bridge. Axios does not import the Redux store, avoiding a store/Axios dependency cycle.
2. Hardened `MainApi.js`:
   - optional browser preference reads are guarded;
   - Bearer token is attached when present;
   - stale Authorization headers are removed when no token is present;
   - authenticated-request 401 responses emit `aleefshop:session-expired`;
   - 403 responses are not treated as expired sessions.
3. Updated `pages/_app.js` to listen for the expiry event, run the existing `clearCustomerSession(store.dispatch)`, show one toast, and navigate with `Router.replace('/home')`.
4. Added a session-restored event after successful customer sign-in, resetting the app-level duplicate-event guard for future sessions.
5. Updated legacy `ErrorResponses.js` so 401 paths use the same event bridge; non-401 errors retain user-facing error messages. Browser storage access is guarded.

## Session behavior and boundaries

- The shared cleanup removes customer token and legacy plaintext credential storage, and resets customer profile, wishlist, cart and welcome-modal state through the previously introduced helper.
- Guest checkout identity and public preferences/catalog caches remain preserved by that helper.
- This is client-side cleanup only. It does not revoke a token server-side.
- A 401 only triggers automatic cleanup in the Axios response interceptor when the failed request carried a Bearer header. Public/guest requests without a Bearer header are not automatically logged out.
- 403 remains an authorization/permission response and does not automatically clear the session.
- No automatic refresh/retry flow was added because a refresh endpoint, refresh-token storage contract, rotation policy and replay safety were not established from the inspected frontend source.
- The app shell's duplicate-event guard resets on the successful sign-in path handled by `handleTokenAfterSignIn`.

## Required follow-up verification

- Run install/build/lint and automated tests in the project environment.
- Browser-test a valid token, expired token, revoked token, concurrent authenticated 401 responses, public endpoint 401, guest checkout, 403 permission denial, sign-in after expiry, logout, hard refresh and storage-blocked mode.
- Verify every API client/legacy request path across the full repository; the audit inspected the shared client and representative wrappers, but is not a proof that no independently constructed client exists.
- Confirm backend token expiry/revocation semantics and whether any refresh mechanism is supported.
- Confirm private Laravel endpoints enforce authentication and resource ownership independently of frontend guards.
- Verify server-side logout/revocation if required by the backend security policy.

## Verification status

- GitHub source edits were committed to `aleefshop-customer-frontend-work` only.
- No local dependency install, Next.js build, lint, unit/integration test, browser QA, live API test, backend review or deployment was run as part of this change.
- Main branch was not targeted by any write operation.
