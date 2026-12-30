# AleefShop FE-MA-02 — Profile, Identity & Verification Recheck

Date: 2026-12-29
Repository: AleefMart/aleefmart-frontend
Working branch: aleefshop-customer-frontend-work

## Scope
Review and improve the existing My Account profile/dashboard using only profile and configuration fields already returned to the frontend. Preserve the existing Pages Router, profile edit flow, Firebase OTP flow, and legacy profile components.

## Source audit
- `pages/profile/index.js` protects the profile route with AuthGuard and renders UserInformation.
- `src/components/user-information/UserInformation.js` loads customer information through the existing `useGetUserInfo` hook.
- `src/api-manage/hooks/react-query/user/useGetUserInfo.js` calls the existing `GET /api/v1/customer/info` route and exposes the returned payload; no new endpoint was assumed.
- `src/components/profile/basic-information/index.js` already displays customer name, email and phone, and shows configured email/phone verification indicators.
- `src/components/profile/basic-information/BasicInformationForm.js` already supports profile image/name/email/phone edits and OTP-related flows. These existing flows were preserved.
- `src/components/user-information/UserDashBoard.js` already displayed join duration, wallet amount, order count and loyalty points. Those legacy statistics remain intact.
- The inspected customer-info route and current UI do not establish a backend KYC document workflow, identity review state, profile-completion score, or AleefShop rank/entitlement response contract.

## FE-MA-02 implementation
1. Added a compact Account Verification panel to the existing dashboard.
2. Email and phone statuses are displayed only when the corresponding verification requirement is enabled in the current config.
3. Verified state is based only on existing `is_email_verified` and `is_phone_verified` fields. The UI does not infer verification from the presence of an email/phone.
4. Passed the existing `configData` into UserDashBoard in both responsive render branches.
5. Preserved existing wallet/order/loyalty dashboard tiles and profile edit/OTP controls.

## Files changed
- `src/components/user-information/UserDashBoard.js`
- `src/components/user-information/UserInformation.js`

## Backend-only action items
- Define a canonical, authenticated customer identity/KYC summary contract (document types, submission status, review status, rejection reason, resubmission rules, timestamps).
- Define server-authoritative profile completion requirements and return the required/missing fields; do not let the browser decide eligibility.
- Define the canonical global rank and membership status fields plus effective country/zone entitlements. Rank, role and portal entitlement must remain separate.
- Confirm that email/phone verification status and verification-required config are sourced from the active country configuration and are enforced server-side on protected actions.
- Confirm that customer-info responses never expose sensitive KYC document data or internal review notes to unauthorized clients.

## Not claimed / not verified
- No backend Laravel code was available in this frontend repository review.
- No new backend route was created or assumed live.
- No build, lint, automated test, browser QA, API integration test or deployment was run in this phase.
- The UI does not display fabricated KYC, rank, membership, or completion scores.

## Recheck gate
- [x] Existing customer-info hook and route inspected.
- [x] Existing profile edit and verification UI inspected and preserved.
- [x] Dashboard summary uses only existing config and customer-info fields.
- [x] Responsive dashboard render branches receive configData.
- [ ] Build/lint/test/browser QA — pending execution in a runnable project environment.
- [ ] Laravel contract and country-specific verification behavior — backend owner action required.
