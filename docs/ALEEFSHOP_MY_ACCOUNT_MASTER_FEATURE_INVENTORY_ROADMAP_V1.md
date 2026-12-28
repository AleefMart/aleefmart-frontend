# AleefShop My Account — Master Feature Inventory & Build Roadmap V1

Updated: 29 December 2026  
Repository: `AleefMart/aleefmart-frontend`  
Working branch: `aleefshop-customer-frontend-work`

## Mission and preservation rules
Build My Account as the customer-facing operating center, not as a collection of disconnected legacy pages. Preserve existing functionality and add capabilities incrementally. Do not remove working legacy pages without an approved replacement and migration.
- Guest/Bronze/Verified retain customer My Account access according to authentication and feature rules.
- Silver and higher retain all customer My Account capabilities and gain cumulative, separately entitled workspaces.
- Rank, business role and portal entitlement are distinct dimensions.
- Ordinary referral/invitation is a normal My Account feature for Bronze and higher; it is not the same as Pro Affiliate.
- Wallet = monetary funds; Points = separate non-cash/reward ledgers; Audit = independent immutable record.
- Super Admin-controlled features must honor published enable/disable and country/zone/module overrides.
- Browser state is never authoritative for balance, conversion, commission, rank, eligibility, holds, release or settlement.

## Current legacy My Account inventory observed in source
The current Pages Router account is hosted at `/profile?page=...`, with AuthGuard on the profile route. Existing ProfileBody sections:
1. Profile settings + basic information.
2. Address book (address list/add/edit/delete).
3. My orders + order details.
4. Wallet + add-fund/transactions.
5. Loyalty points + conversion/transactions.
6. Referral code + copy/share/how-it-works.
7. Coupons.
8. Inbox/chat.
9. Settings (theme/language).
10. Affiliate program + link generation/list.
11. Pro/AleefMart transaction history.
12. Track order (separate public route).

Existing header/profile navigation had defects identified:
- duplicate menu IDs (wallet and coupons both used 4);
- inbox incorrectly linked to Settings in menu data;
- Settings appeared twice in the menu;
- affiliate transaction item name did not match ProfileBody's accepted page key;
- track-order used a magic ID and was omitted from desktop profile tabs;
- desktop and mobile navigation handled routes differently;
- wallet/loyalty/referral visibility depended on hard-coded IDs rather than feature metadata.

## FE-MA-01 — Navigation foundation committed
The canonical navigation registry now assigns unique IDs and explicit page/route metadata. Desktop tabs, mobile profile popover, and header account menu use the same route/page mapping. Feature visibility uses explicit config keys rather than duplicate numeric IDs. Track Order is treated as an external route. Pro transaction page accepts the canonical route key and legacy alias.
Changed files:
- `src/components/header/second-navbar/account-popover/menuData.js`
- `src/components/user-information/BodySection.js`
- `src/components/user-information/ProfileBody.js`
- `src/components/user-information/ProfileTab.js`
- `src/components/profile/ProfileTabPopover.js`
- `src/components/header/second-navbar/account-popover/Menu.js`

## Full My Account feature inventory — no intentional omissions

### A. Identity, profile and security
- Account overview/dashboard, profile photo, name, email, phone, date joined, verification status.
- Edit profile and contact details; OTP/email/phone verification states.
- KYC/document submission and review status (only where required).
- Account password/security controls, active sessions/device list, login history, notification preferences.
- Account deletion request, confirmation/re-authentication/OTP, deletion status and privacy export where backend supports.
- Global identity, current rank, membership/grade, country/zone context and entitlements summary.
- Profile completion checklist and Bronze verification requirements.

### B. Address and location book
- Add/edit/delete, default billing/delivery address, multiple addresses.
- Country, state/province, city, zone, area, landmark, geolocation and delivery instructions.
- Address validation, serviceability, map pin and delivery coverage.
- Separate local and delivery address requirements where policy requires.
- Address selection handoff to checkout and order flows.

### C. Orders, delivery and after-sales
- All orders, search/filter/date/status, order details and invoices/receipts.
- Order tracking, shipment/rider details and delivery updates.
- Cancel request and cancellation reason/status.
- Return/refund/replacement request, item-wise reason/evidence, status timeline.
- Refund destination and ledger linkage; disputes/support escalation.
- Reorder/Buy Again, rate/review, report issue.
- Parcel/courier order history and passenger/service/booking history where applicable.

### D. Wallet — monetary only
- Wallet summary in login country currency.
- Available, pending, held, processing, paid/released balances.
- Separate source/sub-wallet views: add-fund, order refund, cash reward, referral/affiliate commission, promotion, adjustment and other configured monetary sources.
- Add fund/payment gateway history; payment pending/fail/success.
- Wallet transaction filters, pagination, receipt/reference, status and reversal/refund trace.
- Wallet spend eligibility and checkout use; never treat pending/held as spendable.
- Payout/withdrawal only where the country/module and account entitlement enable it.

### E. Points and rewards — separate from wallet
- Loyalty Points balance/history/conversion.
- Action Rewards, Shopping Rewards, Grade Incentives, Referral Rewards, Promo Rewards, Prize Rewards as distinct categories.
- Pending/held/approved/released/expired/reversed states where applicable.
- Pro Shopping/Upgrade Points as non-monetary progression asset.
- Social Ranking/Reach Points as non-monetary scoring asset.
- Conversion policy, rate, minimum threshold, country currency, quote and final server receipt.
- Master baseline: 100 points = 1 currency unit (editable), minimum conversion 2,000 points; country override is controlled by published backend configuration.
- No client-side final conversion calculation or ledger mutation.

### F. Invitation, referral and affiliate
- Personal referral code/link; copy, native share, WhatsApp/social share.
- Invitation/join status, invitee status privacy-safe summary, reward history and qualification progress.
- Direct invitation available to Bronze/Verified and above independent of team collaboration, Pro permissions and 10-grade bonus.
- Separate affiliate application/request, terms acceptance, approval status, product affiliate link creation, link performance, attributed orders and commission status.
- Referral and affiliate ledgers must not be merged.
- Affiliate/Pro access gated by the approved rank/entitlement/policy; invitation remains normal customer feature.

### G. Rank, membership and ProFlow
- Current global rank, grade, rank history, progress meter and next-rank requirements.
- Requirement checklist, verified profile/KYC/address, activity, eligible purchase/team criteria.
- Pro application, Terms/Privacy acceptance, KYC, admin approval, activation/effective dates.
- ProFlow progression, shopping/upgrade points, 10-grade bonus points and qualification detail.
- Rank ladder: Guest → Registered → Verified/Bronze → Silver/Affiliate/First Pro → Gold/Reseller → Platinum/Stock Partner → City Manager → State Manager → Country Manager → Regional Director → Global Director.
- One current global rank across countries; country/zone rules and access scopes can vary.
- Rank ≠ Role ≠ Portal entitlement. Higher ranks inherit lower-level workspaces cumulatively; Silver+ keeps customer My Account.
- Leadership commission and 10-grade Pro Points are separate. 10-grade points are non-cash, non-redeemable and used for rank increment/ProFlow only.

### H. Business workspaces (entitlement-gated, not mixed into customer My Account)
- Silver/Affiliate/First Pro: affiliate workspace and approved member tools.
- Gold/Reseller: reseller catalogue, pricing, inventory, orders, POS/fulfillment/returns, with Silver inheritance.
- Platinum/Stock Partner: stock partner inventory, stock posting, collaboration, buy/hold, transfers/logistics/settlement, with lower-rank inheritance.
- City/State/Country/Regional/Global leadership: scoped network, training, team performance, leadership commission and management tools.
- Access by server-provided entitlement and Super Admin trust/business-interest approval, not rank label alone.

### I. Social, communication and community
- AleefShop Social profile, Your Everyday, Discover Feed, Live Shopping, Reels, Stories.
- Follow/subscription, saved content, creator profile, creator studio entry where eligible.
- AleefMate Messenger, customer/vendor/rider support conversations, unread indicators.
- Notifications, preferences, notification history, push permission state.
- Reviews, Q&A, feedback and support tickets.

### J. Shopping, subscriptions and engagement
- Saved wishlist/favorites and recently viewed.
- Subscribe & Save subscriptions, renewal, skip/pause/cancel, payment status.
- Group Buy participation and status.
- Prize Draw, Lucky Draw, Scratch Card, Spin & Win history, eligibility, rewards and claim state.
- Campaign/deal/coupon wallet and redemption history.
- Pre-orders and back-in-stock notifications.

### K. Service, parcel and booking
- Parcel/courier bookings and shipment tracking.
- Personal shopper and passenger rider requests.
- Car rental, appointments, service-provider bookings, digital products and library/book purchases.
- Booking history, schedule, cancellation/reschedule, payment and refund status.
- Render only relevant services enabled in the customer's country/zone and selected module.

### L. Preferences, help and legal
- Language, theme, country/currency context, zone/location and module preferences.
- Privacy, Terms, consent records, marketing preferences and communication opt-outs.
- Help center, FAQs, support tickets, contact support, emergency/contact details where relevant.
- Logout and session/device security.

## Locked build sequence
- FE-MA-01 Navigation foundation — committed.
- FE-MA-02 Account overview/profile identity, profile completion and verification UI.
- FE-MA-03 Address book and location/serviceability UX.
- FE-MA-04 Orders, details, tracking and after-sales.
- FE-MA-05 Wallet and monetary sub-ledger experience (builds on FE-03 work).
- FE-MA-06 Points/reward categories and conversion experience (builds on FE-03 work).
- FE-MA-07 Invitation/referral + affiliate separation and history.
- FE-MA-08 Rank/ProFlow progress, applications, eligibility and grade bonus points.
- FE-MA-09 Notifications, inbox, social account and creator entry.
- FE-MA-10 Subscriptions, Group Buy, prize/lucky draw/scratch/spin and saved shopping.
- FE-MA-11 Parcel, booking and service histories.
- FE-MA-12 Settings, privacy, help/support, logout/session and accessibility.
- FE-MA-13 Cross-module country/zone/feature-flag/entitlement integration and full regression.

## Completion gate for every step
For every screen and button: correct route; role/rank/entitlement and country/module visibility; server-authoritative data; loading/empty/error/success states; disabled/retry behavior; pagination/filter; mobile and desktop; accessibility/keyboard; i18n; no stale private cache after logout; no duplicate ledger mutation; test coverage and QA notes. Backend-only work is written to a separate dated Word Backend Action Note for owner implementation. Do not hold safe frontend work waiting for backend, but do not fake balances, eligibility or settlement.
