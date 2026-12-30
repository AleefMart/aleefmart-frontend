# AleefShop Customer Frontend — Architecture & Integration Plan
**Document:** ACEUM Customer Frontend Master V1.0  
**Repository:** AleefMart/aleefmart-frontend  
**Working branch:** aleefshop-customer-frontend-work  
**Baseline:** Existing Next.js Pages Router application  
**Status:** Initial repository audit and target architecture; implementation must remain incremental.

## 1. Safety and delivery rules
- All work in this stream targets `aleefshop-customer-frontend-work` only.
- Never commit, update, merge, or deploy to `main` without separate explicit approval.
- Preserve existing working customer journeys. Do not replace checkout, cart, auth, store, product, or order flows before their API and regression contracts are understood.
- Laravel backend remains authoritative for identity, country/zone eligibility, prices, taxes, stock, order status, wallet balances, points, rank, rewards, commission, and campaign eligibility.
- Frontend must not manufacture monetary balances, point conversions, rank qualification, commissions, or reward releases.
- Any API route proposed in this document is a contract requirement, not a claim that the endpoint already exists.

## 2. Confirmed baseline from repository inspection
### Stack and app structure
- Next.js 13.0.6, React 18.2, Pages Router.
- MUI 5 and Emotion styling.
- Redux Toolkit + Redux Persist for shared client state.
- React Query v3 and Axios for server data.
- i18next/react-i18next localization.
- Existing Firebase, maps, Formik/Yup, media player and social-login dependencies.
- Current routes include home, checkout, product detail, profile, store listing/detail, campaign listing/detail, flash sales, order tracking, policies, support, registration and informational pages.
- Existing component areas include cart/checkout, product/store, orders, wallet, loyalty points, affiliate, referral, coupons, campaigns, chat, profile, parcel, delivery registration, module selection and location.
- Existing API integration is centralized in `src/api-manage` with `ApiRoutes.js`, `MainApi.js`, API call functions and React Query hooks.

### Confirmed integration observations
- Home page uses server-side configuration and landing-page data hooks.
- Checkout has separate item, parcel and prescription checkout components.
- Product detail is route-based at `/product/[id]`.
- Customer profile is guarded by an authentication component.
- Store listing uses the existing filtered-store component.
- Axios request interceptor reads zone, token, language, location and module from browser storage.
- Redux persistence is configured with a blacklist for selected state slices.
- Existing UI already has wallet, loyalty points, affiliate and referral areas; these must be audited and mapped before adding new equivalents.

### Initial technical risks to validate before changing runtime code
- `pages/_app.js` constructs app-level providers and persistence lifecycle; confirm stable instance lifecycle and hydration behavior.
- `next.config.js` currently sets `eslint.ignoreDuringBuilds: true`; production quality gates should not silently skip lint.
- Both Moment and Day.js are installed; identify actual imports before consolidating.
- Two Google Maps packages are installed; identify actual use before removing either.
- Existing API interceptor reads browser storage; harden parsing, SSR boundaries and token handling without breaking current auth.
- Verify all legacy routes and APIs in staging before any route migration.
- Confirm whether the currently exposed customer API supports each proposed AleefShop feature before enabling its navigation.

## 3. Target customer experience
### Global navigation
Desktop primary navigation:
1. Home
2. Shop
3. Stores
4. Social
5. Explore & Win
6. Deals
7. Services
8. My Account

Mobile bottom navigation:
1. Home
2. Discover
3. Social
4. Deals
5. Account

Navigation items must be feature-flagged by country, zone, business module, customer eligibility and published configuration. A hidden/disabled module must not leave broken routes or dead buttons.

### Homepage composition
Build a server-configurable section registry. Each section supports: enabled state, country/zone override, module eligibility, sort order, schedule window, audience rules, and API data source.
Suggested section sequence:
- Location, delivery area and active business module selector
- Search and quick category access
- Your Everyday
- Discover Feed
- Live Shopping
- Reels Video
- Stories
- Daily Coupon / Daily Deals / Weekend Deals
- Business module shortcuts
- Subscribe & Save
- Group Buy
- Explore & Win campaigns
- Nearby/recommended stores and products
- Recently viewed / buy again

The five named social streams above are the locked core feed set. Additional Following or Local & Nearby feeds are optional proposals and must not displace the five core streams.

## 4. Feature domains and route map
Keep the Pages Router during the first implementation wave. Add route families only after confirming backend endpoints and access rules.

| Domain | Proposed customer routes | Existing foundation to reuse |
|---|---|---|
| Shopping | `/shop`, `/product/[id]`, `/categories/[slug]` | product detail, categories, search, cart |
| Stores | `/stores`, `/store/[id]` | store listing, store detail, filters |
| Checkout & orders | `/cart`, `/checkout`, `/orders`, `/track-order/[id]` | cart, checkout, order tracking |
| Social | `/social`, `/social/reels`, `/social/stories`, `/social/live` | chat/media dependencies; new feed UI required |
| Creator | `/creator/[id]`, `/creator/studio` | new customer-facing surfaces; server permissions required |
| Engagement | `/deals`, `/coupons`, `/group-buy`, `/explore-win` | campaigns, flash sales, coupons |
| Rewards | `/account/rewards`, `/account/points`, `/account/rank` | wallet, loyalty points, affiliate, referral, Pro upgrade |
| Account | `/profile`, `/account/orders`, `/account/settings` | existing profile/auth/order components |
| Services | module-specific booking/service/parcel journeys | parcel and module-selection foundations |

Do not create duplicate route implementations where an existing route already provides the same customer journey. Use redirects or compatibility wrappers only after route usage is verified.

## 5. Multi-business customer experience
The customer shell should be shared, while catalogue, fulfilment and checkout behavior are module adapters.
- Grocery / supermarket
- Food / restaurant
- Pharmacy (prescription and eligibility controls)
- Fish & seafood / marination
- Meat & marination
- Vegetables & fruits
- Ecommerce shopping
- Parcel & courier
- Delivery / personal shopper / passenger rider
- Car rental
- Service provider
- B2B
- Buy & Sell
- Auction
- Appointment and booking
- Digital products
- Library / book shop
- Pre-order

Each adapter must declare catalogue type, fulfilment method, required customer inputs, checkout steps, payment constraints, refund rules and supported reward policies. The server's active module and country/zone configuration determine availability.

## 6. Wallet, points, rank and rewards UI boundaries
Present distinct account areas and ledgers. Do not combine these into a single spendable balance.
- Monetary wallet and its transaction history.
- Pending, held, released, failed and reversed monetary entries where supplied by backend.
- Loyalty Points.
- Action Rewards.
- Shopping Rewards.
- Grade Incentives.
- Referral Rewards.
- Promo Rewards.
- Prize Rewards.
- Pro Shopping / Upgrade Points (progression asset, not cash).
- Social Ranking / Reach points (scoring asset, not cash).
- Rank / ProFlow progress and eligibility explanation.

Display only backend-calculated balances, status, conversion rates, minimum redemption threshold, rank progress and eligibility. Existing business rule references such as 100 points per currency unit and minimum 2,000-point conversion must be delivered from country-aware backend configuration, not hardcoded in UI.

## 7. Proposed frontend structure (incremental target)
Do not move all existing files immediately. Introduce feature boundaries alongside legacy code:
```
src/
  app-shell/                 # shared shell and navigation adapters
  features/
    identity/
    homepage/
    catalogue/
    stores/
    cart/
    checkout/
    orders/
    social/
    creator/
    messenger/
    deals/
    engagement/
    wallet/
    rewards/
    rank/
    subscriptions/
  modules/
    grocery/
    food/
    pharmacy/
    seafood/
    meat/
    ecommerce/
    parcel/
    booking/
    services/
  services/
    api/
    auth/
    localization/
    country-zone/
    currency/
    analytics/
  components/
    ui/
    layout/
    navigation/
    shared/
  hooks/
  config/
  types/
  utils/
  tests/
    unit/
    integration/
    e2e/
```
Legacy `src/components`, `src/api-manage` and `src/redux` remain in place until each feature is migrated and tested.

## 8. API integration contract
Create a typed API facade over the existing Axios client; do not create parallel clients per feature.
Every request that depends on customer context must consistently handle:
- authenticated customer/session
- country, zone and active module
- language and currency context
- store/branch/fulfilment context where applicable
- pagination, filtering and cache invalidation

Backend must validate:
- current item price, tax, discount, stock and fulfilment at checkout
- coupon, campaign, group-buy and subscription eligibility
- wallet/points redemption and conversion
- reward release, rank progression and affiliate attribution
- access to customer orders, profile and private messages

Use idempotency keys for payment/order submission where supported. Do not expose secret keys in browser bundles. Do not trust client-supplied totals or reward values.

## 9. Work packages and acceptance gates
### FE-00 — Audit and baseline
- Complete route, component, API-hook and state inventory.
- Map existing features to target domains.
- Record current behavior and known regressions.
- Establish branch-only development and baseline CI commands.
**Gate:** No feature is removed; route and API map reviewed.

### FE-01 — Frontend foundation
- Stabilize provider lifecycle and persistence hydration.
- Harden API client error, auth expiry and SSR behavior.
- Add environment validation and safe configuration handling.
- Add lint/type/test/build quality gates; remove lint bypass only after baseline errors are resolved.
- Add shared design tokens and responsive shell primitives.
**Gate:** Existing home, login, product, cart, checkout, profile and store flows pass regression tests.

### FE-02 — Commerce continuity
- Revalidate catalogue, store, cart, checkout, order history and tracking.
- Add country/zone/module-aware selection and server-side validation display.
**Gate:** End-to-end purchase and cancellation/refund display verified against staging backend.

### FE-03 — Account and financial transparency
- Reuse wallet/loyalty/affiliate/referral foundations.
- Add separated reward ledgers and Rank/ProFlow views after API confirmation.
**Gate:** No client-calculated balance; ledger states reconcile with backend.

### FE-04 — Multi-business experience
- Shared module selector and module-specific customer journeys.
**Gate:** Feature visibility and checkout rules match country/zone/module settings.

### FE-05 — Social and creator
- Five core social feeds, stories, reels, live shopping, creator profile/storefront, creator tools and moderation states.
**Gate:** Privacy, reporting, blocking and content eligibility enforced by backend.

### FE-06 — Engagement and subscriptions
- Daily/Weekend Deals, coupons, Group Buy, Prize Draw, Lucky Draw, Scratch Card, Spin & Win and Subscribe & Save.
**Gate:** Eligibility, entries, outcomes and reward issuance come from backend; campaign schedule is respected.

### FE-07 — Optimization
- Accessibility, SEO, performance, analytics, experimentation and customer-support/AI entry points.
**Gate:** Core Web Vitals and accessibility checks pass on supported devices.

## 10. Quality and security checklist
- No client-side authority for price, stock, order status, wallet, points, rank or reward settlement.
- Authenticated endpoints are customer-scoped; users cannot read another customer's private data.
- Country/zone/module changes invalidate dependent catalogue/cart data.
- Checkout revalidates stock and price on the server.
- Social content has privacy, report, block and moderation states.
- Loading, empty, error, offline and retry states exist for each feature.
- Keyboard access, screen-reader labels, contrast and RTL layouts are supported.
- No secrets or privileged API credentials in public environment variables.
- Regression coverage for legacy journeys before migrations.
- Rollback path exists for every production release.

## 11. Immediate next implementation sequence
1. Finish the route/API/state inventory and inspect the exact existing account, wallet, points and affiliate flows.
2. Record the verified backend API contracts and gaps.
3. Implement FE-01 foundation changes in small, reviewable commits.
4. Build one vertical slice at a time, beginning with the configurable customer shell and then the next highest-value customer journey.
5. Keep every commit on `aleefshop-customer-frontend-work`; do not merge to `main` without approval.
