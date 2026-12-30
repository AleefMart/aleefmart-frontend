# AleefShop Customer Frontend — Existing Feature & API Inventory
**Document:** FE-00 Audit Supplement V1.0  
**Branch:** `aleefshop-customer-frontend-work`  
**Repository snapshot inspected:** branch tree SHA `63b5bfd7eeabf72f1a1b0a78325e06d6ff6a5c99`  
**Scope:** Static source inspection only. No runtime, staging API, or end-to-end test was executed.

## 1. Existing route inventory (Pages Router)
| Route/file | Existing purpose inferred from page/component wiring | Migration treatment |
|---|---|---|
| `pages/index.js` | Root landing page, config + landing-page hooks | Preserve as primary entry; later connect configurable homepage registry |
| `pages/home/index.js` | Home page route | Inspect usage/redirect behavior before consolidation |
| `pages/product/[id].js` | Product detail, tracking link attribution | Preserve; add structured product/social attribution only with backend contract |
| `pages/store/index.js` | Store listing/filter | Preserve and extend country/zone/module filters |
| `pages/store/[id]/index.js` | Store detail | Preserve; add store storefront modules incrementally |
| `pages/store/latest/index.js` | Latest stores | Reuse as discovery collection |
| `pages/store/popular/index.js` | Popular stores | Reuse as discovery collection |
| `pages/store/top-offer-nearby/index.js` | Nearby offer stores | Reuse as Deals discovery |
| `pages/checkout/index.js` | Item, parcel, prescription checkout branches | Critical path; do not replace until regression-tested |
| `pages/profile/index.js` | Authenticated customer profile/account shell | Extend with account navigation and separated ledger screens |
| `pages/track-order/index.js`, `[id].js` | Order tracking | Preserve |
| `pages/campaigns/index.js`, `[id]/index.js` | Campaign list/details | Reuse for campaign detail where business rules match |
| `pages/flash-sales/index.js` | Flash sale listing | Reuse as one Deals campaign type |
| `pages/all-brands/index.js` | Brand discovery | Preserve |
| `pages/interest/index.js` | Interest selection | Potential personalization onboarding; verify backend use |
| `pages/store-registration/index.js` | Store registration | Customer site boundary must be reviewed; likely seller onboarding |
| `pages/deliveryman-registration/index.js` | Delivery partner registration | Preserve but separate from customer navigation |
| `pages/parcel-delivery-info/index.js` | Parcel information | Preserve |
| `pages/forgot-password/index.js` | Account recovery | Preserve |
| `pages/about-us/index.js`, policy pages, support | Static/informational | Preserve and rebrand/configure |
| `pages/404.js`, `500.js`, `maintainance.js` | Error/maintenance | Preserve and rebrand |

Other route files present in snapshot: `pages/api/hello.js`, `pages/custom-no-ssr/index.js`. Keep framework/internal routes out of customer navigation.

## 2. Existing feature/component inventory
| Existing source area | Evidence in repository | AleefShop target mapping |
|---|---|---|
| `src/components/home`, `landing-page` | Banners, module-wise components, categories, stores, nearby/popular items, visit-again, campaigns, coupons | Configurable customer homepage sections |
| `src/components/checkout` | Billing, delivery, payment, prescription, parcel, success/failure | Shared checkout shell + module adapters |
| `src/components/wallet` | Wallet UI and transaction history components | Monetary wallet only; separate status/ledger panels |
| `src/components/loyalty-points` | Loyalty points UI and transaction hook | Loyalty points ledger; never merge with wallet |
| `src/components/affiliate-program` | Affiliate link generation/list and Pro transaction views | Affiliate area and Pro progression history; verify backend meanings |
| `src/components/referral-code` | Referral code, share, how-it-works | Referral rewards and invite attribution |
| `src/components/chat` | Contact lists, conversations, messages, admin chat | AleefMate integration assessment; do not assume full messenger parity |
| `src/components/coupons` | Coupon UI | Daily coupon and eligible coupon wallet |
| `src/components/flash-sales`, `Campaigns` | Flash sale and campaign UI | Daily/Weekend Deals and campaign surfaces |
| `src/components/my-orders`, `track-order` | Order list/detail/tracking | Account order center |
| `src/components/parcel` | Parcel-related customer components | Parcel/courier journey |
| `src/components/module-select`, `module-wise-layout` | Module selection/layout | Country/zone/module-aware customer experience |
| `src/components/route-guard`, `auth` | Auth protection and auth UI | Identity and permission boundary |
| `src/components/loyalty-points`, `wallet` | Separate UI areas already exist | Keep financial and non-financial ledgers distinct |

## 3. API hooks currently present (folder inventory)
### Customer and identity
- `auth/`: register, sign-in, sign-up, update user info.
- `profile/`: get, update, delete profile.
- `forgot-password/`, `social-login/`, `guest/`: further auth-related hooks.
### Commerce
- `add-cart/`: get cart, add, update, delete one/all.
- `order-place/`, `order/`: order placement, order list/details, cancel reason/cancel, tracking.
- `product-details/`, `search/`, `categories-details/`, `all-category/`: catalogue/search.
- `store/`, `typewise-store/`, `stores-categories/`: store listing/details/recommendation.
- `payment-method/`, `offlinePayment/`, `refund-request/`: payment/refund.
### Account and rewards
- `loyalty-points/`: loyalty transaction list and conversion action.
- `useGetWalletTransactionsList.js`, `useWalletBonus.js`: wallet transactions/bonus.
- `affiliate-program/`: affiliate link list, generate link, affiliate request, Pro transaction list.
- `account-upgrade/`: Pro account upgrade.
- `useGetCoupons.js`, `cashback/`: coupons/cashback.
### Other
- `chat/`: channel list, conversation, search, store message.
- `push-notifications/`, `google-api/`, `zone-list/`, `vehicle-list/`, `percel/`, `deliveryman-registration/`, `newsletter/`, `review/`, `brands/`, `testimonial/`, `common-conditions/`.

The existence of a hook or component proves only that code exists; it does not prove that the backend endpoint is enabled, secure, production-ready, or semantically compatible with the AleefShop master rules.

## 4. Redux state inventory and treatment
Current slice files include:
- `cart`: cart item/list, campaign items, buy-now list, type, total and wallet amount. Keep transient cart UX state; server must validate all amounts and wallet use.
- `configData`: configuration and landing page data. Treat as server-sourced, cache carefully, country-aware.
- `profileInfo`: profile and coupon data. Do not use as authority for financial/eligibility values.
- `storedData`: cached categories, stores, campaigns, banners, nearby products and saved addresses. Add invalidation when country/zone/module changes.
- `utils`: selected module, order type, current tab and modal state.
- `wishList`, `searchFilter`, `addAddress`, `parcelCategoryData`, `parcelDeliveryInfo`, `offlinePaymentData`, `languageChange`, `themeSettings`, `guestUserInfo`, `fbCredentials`, `brands`, `cashbackList`, `categoryIds`, `storeRegistrationData`.
Redux persistence currently uses a blacklist for some server-derived slices. Review persistence and logout cleanup; avoid persisting sensitive tokens or stale financial values in general application state.

## 5. Existing API contract evidence and caveats
Observed route constants include customer affiliate link generation/list/details/request, Pro account upgrade/status/point list, config, newsletter, location/zone, modules, banners, categories, campaigns, popular items, wallet transactions, loyalty points, coupons and flash sales. The exact route list must be checked against the complete `ApiRoutes.js` and the authoritative Laravel branch before any new hook is written.
- The wallet transactions hook accepts pagination and a transaction type.
- The loyalty-points hooks include transaction listing and a convert-value action.
- Affiliate hooks include link generation/list and affiliate request.
- Cart hooks expose server reads and add/update/delete operations.
- Order hooks expose customer order list/detail/cancel/tracking.
- Coupon and flash-sale hooks exist.
- Chat hooks expose channel list, conversation, search and message storage.
Do not infer support for social feeds, reels, stories, live shopping, Group Buy, prize/lucky draw, scratch card, spin & win, subscriptions, multi-ledger rewards, ProFlow rank requirements, or creator studio from these existing files. These are new integration domains until Laravel API contracts are verified.

## 6. Gaps to resolve with backend owners
| Domain | Current frontend evidence | Required backend confirmation |
|---|---|---|
| Social feed / reels / stories / live | Chat and media dependencies only; no verified social route family in inspected pages | Feed APIs, post CRUD, media upload, visibility, moderation, reporting, blocking, live sessions, product tagging |
| Creator Studio | No verified creator route family | Creator role/permissions, analytics, publishing, monetization and moderation |
| Group Buy | No verified dedicated UI/API in inspected inventory | Group creation, participant rules, price tiers, expiry, refunds and fulfilment |
| Prize Draw / Lucky Draw / Scratch / Spin | No verified dedicated UI/API | Entry eligibility, draw proof, odds disclosure where applicable, result issuance, fraud controls |
| Subscribe & Save | No verified subscription customer route/API | Plan catalogue, recurring payment consent, pause/cancel, delivery schedule, failed payment and refund |
| Daily Coupon / Daily & Weekend Deals | Coupon/flash sale/campaign foundations exist | Scheduled campaigns, country/zone audience, coupon eligibility and stacking rules |
| Master wallet sub-ledgers | Wallet and loyalty UI exist separately | Distinct monetary sub-wallets, pending/hold/release/reversal, audit history, customer-safe statement APIs |
| Reward ledgers | Affiliate/referral/loyalty hooks exist | Separate ledger types and idempotent event-to-ledger APIs |
| Rank / ProFlow | Pro upgrade and Pro transaction UI exists | Rank requirements, progression snapshot, country overrides, qualification history and appeal states |
| Multi-country currency | Localization, zone and module context exists | Authoritative country/currency mapping, FX timestamp, rounding and login-location conversion policy |

## 7. FE-01 foundation change plan (do not batch into one risky commit)
1. Baseline install/build/lint/test in a controlled local environment and capture current failures.
2. Review `pages/_app.js` provider construction, QueryClient lifetime, Redux persist lifecycle, hydration and logout behavior.
3. Harden `MainApi.js`: safe JSON parsing, SSR-safe context, consistent headers, timeout, cancellation, error normalization and 401 handling; preserve API compatibility.
4. Add runtime environment validation and ensure no privileged secrets are exposed.
5. Fix quality gates deliberately; `next.config.js` currently ignores ESLint failures during builds. First measure and resolve baseline lint issues, then remove bypass.
6. Add tests for API context, auth expiration, persisted-state cleanup and module/country context changes.
7. Only then introduce new shared customer shell/navigation.

## 8. Audit completion status
- Repository tree inventory: completed for the inspected branch snapshot (1,296 tracked blob entries; 36 files under `pages/`).
- Route and component mapping: initial static mapping completed.
- Hook and Redux slice inventory: folder-level inventory completed; not every individual hook implementation reviewed.
- Backend API parity: not yet verified against Laravel source.
- Runtime/build/test: not run in this environment.
- No existing runtime source files changed by this audit.
