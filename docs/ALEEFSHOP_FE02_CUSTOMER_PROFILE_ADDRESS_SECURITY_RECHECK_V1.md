# AleefShop FE-02 — Customer Profile, Account & Address Security Recheck

**Working branch:** `aleefshop-customer-frontend-work`  
**Scope:** Existing customer profile route, customer data fetching, address book, profile cache, account deletion and logout cleanup.

## Source paths inspected

- `pages/profile/index.js`, `src/components/route-guard/AuthGuard.js`
- `src/components/user-information/UserInformation.js`
- `src/components/user-information/BodySection.js`, `ProfileBody.js`, `ProfileTab.js`, `DeleteAccount.jsx`
- `src/components/profile/basic-information/BasicInformationForm.js`, `AccountInformation.js`, `index.js`
- `src/components/address/index.js`, `address-card/index.js`, `add-new-address/AddAddressComponent.js`
- Address hooks: `useGetAddressList.js`, `usePostAddress.js`, `useUpdatedAddress.js`, `useDeleteAddress.js`
- Profile/customer hooks: `useGetProfile.js`, `useUpdateProfile.js`, `useGetUserInfo.js`, `useDeleteProfile.js`
- `src/redux/slices/profileInfo.js`, `storedData.js`, `cart.js`
- `src/utils/clearCustomerSession.js`, `pages/_app.js`

## Existing behavior confirmed

1. The profile page is wrapped by AuthGuard without guest access. Its profile page data uses the authenticated customer experience.
2. Customer profile data is loaded by `useGetUserInfo` from `/api/v1/customer/info`; the query checks for a local token before calling the API.
3. Address CRUD hooks use the shared `MainApi` and existing customer address routes:
   - `/api/v1/customer/address/list`
   - `/api/v1/customer/address/add`
   - `/api/v1/customer/address/update/{id}`
   - `/api/v1/customer/address/delete?address_id={id}`
4. Address list results are also copied into Redux `storedData.AllSaveAddress`.
5. Customer wallet balance is copied into Redux cart state and localStorage key `wallet_amount`.
6. Profile Redux state, address list Redux state and React Query caches are separate state stores; clearing only the profile object is insufficient to guarantee customer isolation.
7. Account deletion calls the existing `/api/v1/customer/remove-account` mutation.
8. Profile page query parameter `token` is Base64-decoded only to extract `attribute_id` for the existing order-details handoff. It is not used as the local Bearer credential in the inspected code. Its upstream issuer and trust contract were not established here.

## Changes implemented

1. `clearCustomerSession` now also removes the cached `wallet_amount` key and resets `storedData.AllSaveAddress` to an empty array, in addition to the existing customer profile, wishlist, cart and welcome-modal cleanup.
2. The shared cleanup emits `aleefshop:customer-session-cleared`. This lets the application shell clear private React Query data for explicit logout, expired session and account deletion without coupling Axios to Redux or React Query internals.
3. `pages/_app.js` now keeps one stable QueryClient instance for the app lifetime instead of constructing a new QueryClient on each render. It listens for the customer-session-cleared event and calls `queryClient.clear()`.
4. Successful account deletion now calls the shared `clearCustomerSession(dispatch)` helper instead of only removing the token and setting the profile slice to null. Existing success toast and navigation behavior remain.

## Customer-data isolation behavior after changes

- Customer profile/wallet Redux data is reset by the existing session helper.
- Saved address Redux data is reset.
- React Query private cache is cleared on shared customer session cleanup.
- The persisted Redux reducer still persists the broader application state. This change intentionally resets known customer-private slices rather than wiping all public preferences, guest checkout identity or catalog/module configuration.
- Address endpoints remain backend-authoritative. Frontend token checks and route guards do not replace server authorization, ownership checks or validation.

## Findings intentionally not changed without backend/source contract

- The profile route accepts an encoded `token` query parameter and extracts `attribute_id`. Do not treat it as authentication; confirm its issuer, signature/expiry and order ownership validation in the backend.
- Customer API endpoint authorization, address ownership, country/zone validation and account deletion policy must be confirmed in Laravel; backend source was not part of this frontend repository inspection.
- The address update hook uses PUT with an ID path while add uses POST; backend route/method compatibility must be verified against the deployed API.
- Some profile forms include OTP/phone/email verification and password update behavior. Their full server-side verification contract was not established, so no endpoint or verification semantics were invented.
- The address components also include guest checkout forms; this work does not remove or change guest address entry.

## Acceptance checks still required

- Build, lint, unit/integration tests and browser QA were not run.
- Test customer A logout followed by customer B login: no prior profile, wallet balance, wishlist, cart, address or query result may appear.
- Test account deletion success and failure; confirm private cache cleared only after server success.
- Test address add/edit/delete/list and default-address behavior across multiple customer accounts.
- Test guest checkout address entry remains available and is not cleared by customer-only cleanup unless separately required by product policy.
- Test direct profile URL, refresh, missing/expired token, 401 and 403.
- Backend must verify address ownership on update/delete and customer identity on all private profile/address endpoints.
- Confirm account deletion requires any required re-authentication/OTP and server-side token revocation.
- Confirm profile query-token handoff validation and prevent order-ID enumeration or unauthorized order details.

## Verification and limitations

- Source edits were committed only to `aleefshop-customer-frontend-work`.
- Main branch was not targeted by write operations.
- No build, lint, automated tests, browser QA, deployed API test, Laravel/backend review or deployment was performed.
