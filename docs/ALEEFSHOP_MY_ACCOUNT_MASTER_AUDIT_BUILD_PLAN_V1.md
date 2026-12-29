# AleefShop My Account — Master Feature Audit & Build Plan

Date: 2026-12-29
Scope: Customer My Account only
Frontend repo: AleefMart/aleefmart-frontend
Frontend branch: aleefshop-customer-frontend-work
Backend repos/branches reviewed:
- AleefMart/admin — feature/aleefshop-master-admin-api
- AleefMart/admin — feature/aleefshop-reward-engine-foundation-v1

## 1. Architecture decisions

The supplied customer website specifications describe Next.js App Router + TypeScript + Tailwind + TanStack Query, but the actual customer frontend repository is Next.js 13.0.6 using the Pages Router, JavaScript, MUI 5, Redux Toolkit, React Query v3 and Axios. Do not perform a wholesale App Router migration as part of My Account work. Preserve the existing working stack and implement additive, reusable pages/components. A future framework migration must be a separately planned project.

My Account is the customer operating center. Menu visibility and actions must be driven by server-provided permissions, entitlements, country/module configuration and account status. Rank is descriptive/progression context; rank alone must never grant vendor/business portal access. Silver affiliate workspace requires approved affiliate entitlement. Gold through Global Director business workspace opens only through an explicitly authorized portal entitlement.

Financial boundaries:
- Wallet contains monetary balances only.
- Points remain separate from money.
- Loyalty, Action, Shopping, Referral, Promo and Prize reward records remain distinguishable.
- Pro upgrade/progression points and social reach/ranking scores are non-cash assets.
- Pending, held, released, paid, failed, reversed and refunded states must remain visible and auditable.
- No frontend-generated balances, rewards, commission, rank promotion, payment confirmation or draw result.

## 2. Existing frontend implementation found

Existing pages/components/hooks in the inspected branch:
- Profile/account details and profile update
- Address list/add/edit/delete
- My Orders, order details, tracking, cancellation and refund request flows
- Wallet transaction view and wallet bonuses
- Loyalty point transactions and point transfer
- Coupons
- Normal referral code and referral invitation presentation
- Affiliate program: Pro gate, link generation and link list
- Pro upgrade transaction/status UI inside affiliate/pro flow
- Inbox/customer messaging
- Settings and account deletion
- Track Order route
- Canonical account menu registry with 11 entries

Existing source anchors:
- pages/profile/index.js
- src/components/user-information/UserInformation.js
- src/components/user-information/BodySection.js
- src/components/user-information/ProfileBody.js
- src/components/user-information/ProfileTab.js
- src/components/header/second-navbar/account-popover/menuData.js
- src/api-manage/ApiRoutes.js
- Existing feature hooks under src/api-manage/hooks/react-query/

Do not recreate these as duplicate pages. Reuse and improve them.

## 3. Gaps / features to add

### A. Account Overview
- Account summary and verification status
- Current rank, next rank and backend-reported progression
- Orders, saved addresses, wallet and points summaries
- Notifications and pending customer actions
- Quick links to account modules, filtered by effective entitlements

### B. Profile, Identity & KYC
- Profile completeness
- KYC/document submission and upload
- Per-document verification state, reviewer feedback and resubmission
- Privacy/consent and identity audit history where exposed
- No KYC approval logic in frontend

### C. Wallets & Full Ledger
- Separate monetary sub-wallet views and transaction history
- Pending / hold / released / paid / failed / reversed / refunded status
- Currency-aware amounts and statement export
- Never combine monetary wallet with point assets

### D. Rewards & Coupons
- Separate Loyalty, Action, Shopping, Referral, Promo and Prize reward tabs/filters
- Pro progression points and social reach points shown as non-cash assets
- Reward source, event reference, eligibility, status, expiry and history
- Coupons: available, used, expired and eligibility details

### E. Invitation & Referral
- Normal invitation/referral separate from Affiliate Program
- Referral code/link, share actions, invited-user status and eligible reward history
- No team tree or commission promises unless backend provides them

### F. Rank Journey
- Nine progression levels: Bronze, Silver, Gold, Platinum, City Manager, State Manager, Country Manager, Regional Director, Global Director
- Current/next rank, requirements, progress, benefits, opportunities and journey status
- Apply/request action only when backend says eligible
- Show verification and approval stages separately
- Never promote rank or calculate authoritative qualification in browser

### G. Pro Portfolio & Affiliate
- Pro membership state, upgrade history and eligibility
- Affiliate approval state, links, performance and commission lifecycle
- Silver Affiliate workspace only after approved entitlement
- Keep affiliate commission separate from normal referral rewards

### H. Collaboration Team
- Authorized team hierarchy, member status, performance summary and collaboration links
- Team access must be entitlement-scoped, not granted by rank alone
- Avoid exposing private member data beyond the caller's permitted scope

### I. Vendor Subscriptions
- Multiple vendor subscriptions per customer
- Vendor, plan, status, start/expiry, renewal, cancellation, due and payment history
- Failed renewal and refund status

### J. Digital Ledger / Khatabook
- Vendor-wise credit summary, limit, outstanding due, due date
- Partial/full payment, payment link, statement and reminder history
- Display-only until a customer-owned, authorized API contract exists
- Credit sale eligibility is backend-authoritative

### K. Returns, Refunds & Support
- Return/exchange request and status timeline
- Refund status and linked financial ledger reference
- Order-linked support tickets, attachments, replies and case timeline

### L. Settings & Security
- Login devices/sessions, OTP/security settings, privacy and consent
- Account deletion safeguards and session cleanup
- Notification preferences and channel consent

## 4. Backend contract gaps to resolve before wiring UI

The inspected Laravel reward-engine route file currently exposes authenticated customer routes for profile, address, affiliate, Pro account status/upgrade, wallet transactions/bonuses, loyalty balance/transactions/transfer and messaging. It does not expose a dedicated customer Rank Journey, KYC lifecycle, customer vendor-subscription list, customer Khatabook ledger, collaboration-team, unified rewards, or support-case API in the inspected route section.

The Master Admin API contract on feature/aleefshop-master-admin-api explicitly says it is proposed/not yet implemented and primarily describes admin control-plane endpoints. It is not a substitute for customer My Account APIs.

Important route/authorization risks to verify and fix in Laravel:
- Customer order details route/controller must enforce order ownership; the inspected CustomerController::get_order_details query selects by order_id without a visible user_id condition. Verify the active OrderController path and enforce ownership before customer-facing use.
- Address update must scope the address to the authenticated customer.
- Existing Pro/Affiliate endpoints must return clear approval/entitlement states, not infer access solely from rank.
- All customer endpoints must scope records to auth:api user and country/module context.
- Financial writes require idempotency, ledger entries, audit, authorization and reversal semantics.

Do not invent frontend endpoint URLs. Define and implement backend routes/controllers/resources/tests first, then bind the frontend adapter to the exact registered route and response schema.

## 5. Step-by-step build plan

### Phase MA-05 — Account Overview & capability model
Frontend:
- Add a single account overview experience reusing existing profile and menu components.
- Add a typed capability/entitlement adapter around the actual profile response.
- Add safe loading, error, empty and unavailable states.
- Keep old routes and navigation compatible.
Backend:
- Define canonical customer account summary/capabilities response.
- Return current rank, progression state, KYC state, feature flags and entitlements.
- Do not return private team or financial detail without permission.
Acceptance:
- No duplicate navigation.
- Guests cannot see authenticated data.
- Rank does not imply portal access.
- No fixture data presented as live.

### Phase MA-06 — Rank Journey
Backend first:
- Customer-owned rank journey read endpoint.
- Rank definitions, requirements, progress snapshots and eligibility.
- Apply/request endpoint with idempotency and approval history.
- Tests for ownership, country overrides, maker-checker and anti-self-approval.
Frontend:
- Rank journey timeline, progress and requirement list.
- Request/apply only when server says eligible.
- Clear pending verification / approved / rejected / hold states.

### Phase MA-07 — KYC & Profile Identity
Backend:
- Customer KYC submission, document metadata, status and reviewer feedback APIs.
- Secure upload/storage and audit.
Frontend:
- KYC checklist, document upload, status timeline and resubmission.

### Phase MA-08 — Wallet & Reward Ledger
Backend:
- Customer-readable separate asset/ledger APIs.
- Cursor/page pagination, currency, status and source references.
- Immutable reversal model and reconciliation.
Frontend:
- Ledger filters, transaction detail, statement download and explicit asset separation.

### Phase MA-09 — Referral, Affiliate & Pro Portfolio
Backend:
- Separate normal referral from affiliate program.
- Expose approval, link, click/conversion and commission statuses.
- Validate FRONT_URL configuration for aleefshop.com.
Frontend:
- Referral activity/history, affiliate portfolio, Pro upgrade history and entitlement-aware navigation.

### Phase MA-10 — Collaboration Team
Backend:
- Permission-scoped team tree, performance and collaboration APIs.
- Privacy, data minimization and audit.
Frontend:
- Team summary/tree with pagination and access-denied states.

### Phase MA-11 — Vendor Subscription & Khatabook
Backend:
- Customer-owned vendor subscription and credit ledger APIs.
- Payment/renewal lifecycle, limits, due dates, reconciliation and reminders.
Frontend:
- Vendor-wise subscription cards, payment history, due summary and statements.

### Phase MA-12 — Returns, Support & Security
Backend:
- Return/exchange, refund timeline, support ticket and session/security APIs.
Frontend:
- Unified after-sales center, case timeline, device/session controls and consent.

### Phase MA-13 — Integration QA
- Run frontend build, lint and available automated tests.
- Run Laravel tests and route:list checks on each target branch.
- Contract tests for frontend adapters vs Laravel response shapes.
- Browser QA at mobile/tablet/desktop breakpoints.
- Authenticated staging verification with safe test accounts.
- No production deployment without separate approval.

## 6. Branch safety and integration

Target branches are separate working lines. Do not blindly merge feature/aleefshop-master-admin-api and feature/aleefshop-reward-engine-foundation-v1 into mostofa-Adnan: the existing branch-merge review records substantial controller/model/route conflicts. Implement in isolated feature branches, compare commits, resolve conflicts deliberately, and run regression tests before integration. Never write to main or deploy production without separate approval.

## 7. Current QA status

This is a source audit only. Local Next.js build, ESLint, automated tests, browser QA and live Laravel API verification have not been executed as part of this document commit. Do not mark them passed until actually run.

## Implementation log — MA-05 foundation / security fix

- Backend branch: `feature/aleefshop-reward-engine-foundation-v1`
- Commit: `1462b0793ccab7b6787b0b23ae2ca12c339fc6b4`
- File: `app/Http/Controllers/Api/V1/CustomerController.php`
- Fixed customer address update ownership: the target address is now queried by both address ID and authenticated user ID. A customer cannot update another customer's address.
- Fixed zone lookup validation to check the actual single result and return a controlled 403 when the coordinates are outside serviceable zones.
- Preserved the original address creation timestamp by updating the existing Eloquent record rather than writing a new `created_at`.
- Existing customer order-details route was inspected in `OrderController`: it already scopes authenticated requests to the authenticated user and excludes guest orders. No redundant rewrite was made.
- Existing My Account dashboard already displays member age, wallet balance, order count, loyalty points and verification status from the existing customer-info response. Rank journey and capability permissions are not yet supplied by an authoritative backend contract, so they must not be displayed as guessed or fixture data.
- Validation status: source-level review completed. Automated PHP tests, frontend lint/build and runtime API tests have not yet been executed.
