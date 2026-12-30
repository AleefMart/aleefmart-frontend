# AleefShop FE-01A — Browser Storage & Session Dependency Map

**Version:** 1.0  
**Review date:** 2026-12-29  
**Repository:** `AleefMart/aleefmart-frontend`  
**Target branch:** `aleefshop-customer-frontend-work`  
**Review type:** Static source inspection; no runtime changes.

## 1. Scope and files inspected

This pass inspected the following existing files on the working branch:

- `pages/_app.js`
- `src/api-manage/MainApi.js`
- `src/contexts/settings-context.js`
- `src/api-manage/hooks/react-query/auth/useSignIn.js`
- `src/api-manage/hooks/react-query/auth/useSignUp.js`
- `src/api-manage/hooks/react-query/auth/usePostRegisterInfo.js`
- `src/api-manage/hooks/react-query/auth/useUpdateUserInfo.js`
- `src/components/auth/sign-in/index.js`
- `src/components/auth/sign-in/SignInForm.js`
- `src/components/auth/sign-up/SignUpForm.js`
- `src/components/route-guard/AuthGuard.js`
- `src/components/route-guard/ZoneGuard.js`
- `src/components/header/top-navbar/language/CustomLanguage.js`
- `src/components/module-select/ModuleSelect.js`
- `src/components/Map/UseCurrentLocation.js`
- `src/components/GetLocationAlert.js`
- `src/api-manage/hooks/react-query/profile/useGetProfile.js`
- `src/api-manage/hooks/react-query/add-cart/useGetAllCartList.js`
- `src/api-manage/hooks/custom-hooks/useGetAllModules.js`
- `src/helper-functions/getToken.js`
- `src/helper-functions/getLanguage.js`
- `src/helper-functions/getModuleId.js`
- `src/helper-functions/getCurrentModuleType.js`
- `src/redux/slices/profileInfo.js`
- `src/redux/slices/languageChange.js`
- `src/redux/slices/cart.js`
- `src/redux/slices/utils.js`
- `src/redux/store/index.js`

This is a targeted dependency map, not a claim that every storage access in the full repository has been exhaustively enumerated.

## 2. Observed browser storage keys

| Key | Observed use | Risk / notes |
|---|---|---|
| `token` | MainApi Authorization header; AuthGuard; getToken; sign-in success writes token | Bearer credential is stored in localStorage and is accessible to JavaScript. Backend/session security review required. |
| `guest_id` | AuthGuard and guest cart request helper | Guest identity must be treated as an identifier, not proof of authorization. |
| `zoneid` | MainApi request header; ZoneGuard; zone-wise module filtering; current-location flow | Zone may be scalar or JSON depending on call site: MainApi reads raw string while ZoneGuard/module selector JSON.parse it. This format inconsistency needs verification before migration. |
| `language-setting` | MainApi localization header; language selector; sign-in direction/language read | JSON string is expected in several places; malformed values can throw. |
| `country` | Language selector and default-language utility | Stored as JSON string; country context should be validated against server configuration. |
| `currentLatLng` | MainApi latitude/longitude headers | JSON parsing has no fallback in MainApi. |
| `module` | MainApi moduleId; module helpers; sign-in cart variation handling; module selection | JSON object expected; selected module must be checked against enabled modules and zone. |
| `location` | ZoneGuard and sign-in context | Format and authoritative source not established in inspected files. |
| `settings` | SettingsProvider; language selector; sign-in direction | JSON object; includes direction, responsiveFontSizes, theme. |
| `appVersion` | _app version check | Current mismatch path clears all localStorage, not only app-owned keys. |
| `userDatafor` | SignIn reads saved password; Remember Me stores login form values | **Critical:** password is written in plaintext JSON to localStorage. |

## 3. Confirmed session and sign-in flow

1. Sign-in form submits through the existing React Query mutation using `MainApi`.
2. The response is checked for phone/email verification and personal-info completion.
3. Once the token is accepted, `handleTokenAfterSignIn` writes `response.token` to localStorage key `token`.
4. The sign-in flow then refetches wishlist, profile and cart data.
5. Profile response is stored in Redux profileInfo; cart response is mapped into the Redux cart slice.
6. `getToken()` reads the localStorage token for authenticated/guest cart request selection.
7. `AuthGuard` allows access when either token or guest_id exists. It does not itself verify the token with the backend.

**Important:** this is the observed frontend flow, not proof of the backend's complete authentication/session policy.

## 4. Critical security finding — plaintext password persistence

In `src/components/auth/sign-in/index.js`, when Remember Me is enabled, the submitted `values` object is saved as JSON under `userDatafor`. The same component later reads `userDatafor.password` into the password field's initial value.

This stores the password in plaintext in browser localStorage. Any script executing in the page origin, including injected script in an XSS scenario, can read it.

**Required remediation:**
- Stop persisting the password immediately in a dedicated, reviewed code change.
- Do not replace it with reversible encryption or another browser-stored secret.
- If Remember Me is retained, use a safe session/token persistence design agreed with backend authentication; remember the account identifier only if product policy permits.
- Remove the legacy `userDatafor` password value from this application's storage during a controlled migration.
- Test sign-in, OTP, social login, guest cart merge and logout after remediation.

## 5. Confirmed storage-format inconsistencies

### 5.1 zoneid

- `MainApi.js` reads `localStorage.getItem("zoneid")` as a raw string.
- `ZoneGuard.js` and `ModuleSelect.js` call `JSON.parse` on the same key.
- `UseCurrentLocation.js` writes `zoneid` directly using `localStorage.setItem("zoneid", zoneId)`.

This indicates that at least one consumer may receive a different representation than it expects. Confirm actual runtime values before changing the format.

### 5.2 language-setting, country, currentLatLng, module

These keys are written as JSON strings in some flows and parsed as JSON in consumers. MainApi currently parses language-setting, currentLatLng and module without try/catch. A malformed value can reject the request interceptor.

**Remediation rule:** do not change existing storage serialization until all readers/writers are inventoried. Introduce one shared safe read/write helper and migrate consumers in a controlled sequence.

## 6. Cart and Redux persistence observations

- Redux Persist uses key `sixam-mart`.
- Its blacklist contains `categoryIds`, `cashbackList`, `brands` and `configData`.
- Cart is not blacklisted, so cart Redux state is included in persisted Redux state.
- Sign-in separately refetches the server cart and maps the response into Redux cart state.
- The cart slice also stores UI totals and walletAmount fields. These values must never be treated as authoritative for checkout or settlement; backend must calculate and validate final totals, discounts, taxes, wallet usage and inventory.

## 7. Locale, country, zone and module initialization

- SettingsProvider restores `settings` client-side after mount.
- Language selector reads language-setting and country, dispatches language/country state, changes i18next language, and reloads the page after a selection.
- Default-language utility writes language-setting `en` and country `US`.
- Module selection dispatches selected module to Redux and filters modules by the locally stored zone IDs.
- Current-location flow can write zoneid and refetch location data.
- MainApi sends zoneid, moduleId, language and coordinates as request headers when values are available.

**AleefShop target:** country, currency, language, zone and enabled business module must be resolved and validated through trusted server configuration. Browser storage may cache user selection, but must not authorize access or determine financial rules.

## 8. Logout gap / incomplete evidence

The inspected files did not establish a complete logout implementation or token-revocation flow. The current AuthGuard checks token/guest_id presence only. A full logout review requires locating all logout UI handlers and checking whether they:
- revoke/invalidate the server session where supported;
- clear token and user-specific cache;
- reset profile, wishlist and private query cache;
- preserve guest cart where intended;
- avoid deleting unrelated origin storage;
- handle another user's sign-in on the same browser.

No claim is made here that logout is missing from the full repository; it was not established by this targeted pass.

## 9. FE-01A priority actions

| Priority | Action | Acceptance condition |
|---|---|---|
| P0 | Remove plaintext password persistence from `userDatafor` | No password written to localStorage; legacy value cleared safely; remember-me behavior documented |
| P0 | Inventory all logout handlers and token cleanup | Auth state and private cache are cleared/revoked correctly |
| P1 | Establish canonical storage schemas for zoneid/module/language/location | One format, safe parsing, backward-compatible migration |
| P1 | Replace global localStorage.clear() with app-owned migration | Unrelated origin keys remain untouched |
| P1 | Stabilize QueryClient and Redux Persist lifecycle | No hydration regressions; one client and one persistor lifecycle |
| P2 | Centralize storage access helpers | Components no longer parse critical keys independently |
| P2 | Add automated tests for storage migration and request headers | malformed storage never crashes requests; headers match approved context |

## 10. Status and limitations

**Completed:** targeted static inspection and storage/session dependency mapping for the files listed in Section 1.  
**Not performed:** exhaustive whole-repository storage grep, local install/build/lint, automated tests, browser QA, backend authentication review, live API testing or deployment.  
**Runtime code changes:** none.  
**Branch safety:** this report is committed only to `aleefshop-customer-frontend-work`; no write was directed to `main`.
