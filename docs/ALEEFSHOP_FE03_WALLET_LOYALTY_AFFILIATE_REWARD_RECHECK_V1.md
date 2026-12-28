# AleefShop FE-03 — Customer Wallet, Loyalty, Affiliate & Reward Ledger Recheck

Date: 29 Dec 2026  
Repository: `AleefMart/aleefmart-frontend`  
Working branch: `aleefshop-customer-frontend-work`  
Scope: customer-facing wallet, loyalty-point conversion/history, affiliate link generation/list, and referral entry-point audit.

## 1. Branch and delivery safety
- All FE-03 writes were committed to `aleefshop-customer-frontend-work`.
- Do not merge or write to `main` without explicit owner approval.
- This work is an incremental change over the existing Pages Router application; no big-bang rewrite was attempted.

## 2. Existing frontend functionality found
- Wallet balance is read from the customer profile response field `wallet_balance`.
- Wallet history uses `GET /api/v1/customer/wallet/transactions?offset=&limit=&type=`.
- Loyalty balance is read from profile response field `loyalty_point`.
- Loyalty history uses `GET /api/v1/customer/loyalty-point/transactions?offset=&limit=`.
- Loyalty conversion posts to `/api/v1/customer/loyalty-point/point-transfer`.
- Wallet funding uses `/api/v1/customer/wallet/add-fund`; gateway redirect is handled by the existing wallet component.
- Affiliate routes already declared in `ApiRoutes.js`:
  - `POST /api/v1/customer/affiliate/generate-link`
  - `GET /api/v1/customer/affiliate/link/list`
  - `GET /api/v1/customer/affiliate/link/details`
  - `POST /api/v1/customer/affiliate/request`
- Pro upgrade routes already declared:
  - `POST /api/v1/customer/pro/upgrade-account`
  - `GET /api/v1/customer/pro/point/list`
  - `GET /api/v1/customer/pro/status`
- Referral code is already presented from `profileInfo.ref_code` with copy/share controls. The referral page itself does not gate the code display on Pro activation; preserve direct invitation/referral visibility for Bronze and higher users.

Important: the presence of a frontend route/hook is evidence of frontend integration only. It does not prove the Laravel route is deployed or that its financial semantics meet the new AleefShop ledger design.

## 3. FE-03 frontend changes committed
1. Wallet transaction React Query key now includes the full page/filter parameters. This prevents cached pages for different offsets or filters from colliding.
2. Loyalty transaction React Query key now includes pagination parameters. This prevents page-one data from being reused as page-two data.
3. Affiliate link list hook now has safe defaults for page and rows-per-page and retains previous page data while loading.
4. Affiliate link generation now:
   - accepts only HTTPS URLs on the current AleefShop website origin;
   - requires the expected `/product/{id}` route shape;
   - extracts the actual product ID from segment 2 (the previous code read segment 3 and could submit an empty ID);
   - handles empty/invalid URL and API errors without logging URL parse exceptions;
   - invalidates the affiliate-link list after successful generation.
5. Removed the affiliate Pause/Activate UI action that called an unregistered speculative endpoint `/api/v1/customer/affiliate/link/{id}/update`. The current declared API map does not establish that endpoint or its authorization contract. The existing status is displayed read-only until a real backend contract is supplied.
6. Loyalty conversion form now:
   - accepts whole positive points only;
   - checks minimum and available points in the UI;
   - uses configured `loyalty_point_minimum_point` when valid, with the AleefShop master fallback of 2,000 points;
   - routes successful conversion through the existing success handler, refreshes profile and transaction history, and closes the modal;
   - still treats backend response as authoritative and displays server errors.
7. Loyalty conversion modal wording was clarified.

## 4. AleefShop financial separation — frontend rules
The UI and API integration must preserve these independent domains:
- **Wallet:** monetary balance and monetary transactions only.
- **Points:** non-cash points; never silently combine with wallet balance.
- **Audit:** independent immutable audit history, not a wallet or points balance.
- Monetary wallet sub-ledgers must remain distinguishable by source/type and lifecycle: pending, hold, released/settled, failed, reversed/refunded, with audit references.
- Points categories must remain separate: Loyalty Points, Action Rewards, Shopping Rewards, Grade Incentives, Referral Rewards, Promo Rewards, Prize Rewards.
- Pro Shopping/Upgrade Points and Social Ranking/Reach Points are progression/scoring assets, not cash and not wallet funds.
- Master conversion policy: 100 points = 1 currency unit as an editable policy; minimum conversion 2,000 points; customer currency determined from login country/currency settings. The frontend must not calculate a final payable/redeemable cash value independently.
- Existing legacy field `loyalty_point_exchange_rate` is displayed as the server-provided conversion rate; do not assume it equals the master 100:1 policy unless backend confirms and configures it.
- No client-side balance, commission, payout eligibility, rank, hold/release, or conversion result is authoritative.

## 5. Critical Laravel backend actions for owner
These are true backend requirements; frontend cannot safely manufacture them.

### B1 — Canonical customer wallet summary
Provide an authenticated, country-aware wallet summary response with:
- currency code and currency symbol/precision;
- total available, pending, held, and processing monetary balances;
- per-sub-wallet/source totals (order refunds, add-fund, referral/affiliate commissions, rewards, promotions, adjustments, etc.);
- response timestamp and ledger/version reference.
Do not expose one ambiguous aggregate if it mixes pending/held and available funds.

### B2 — Wallet transaction contract
For each transaction return stable ID, source/type, signed amount, currency, status, created/posted/released timestamps, reference/order ID where safe, human-readable description, and reversal/refund linkage. Keep pagination/filter semantics consistent with the existing endpoint or version the contract.

### B3 — Points account and category ledgers
Provide a separate points summary and transaction API with category, points delta, status, event/source, expiry if applicable, and audit reference. Keep monetary wallet amounts out of this response. Support the seven reward categories separately and non-monetary Pro/Social scoring assets separately.

### B4 — Conversion rules and settlement
Backend must enforce:
- current published conversion policy and country/currency rate;
- minimum 2,000-point threshold (or explicitly published country override);
- integer/precision rules, sufficient available points, account eligibility and holds;
- atomic debit of points and credit to the correct wallet sub-ledger;
- idempotency against duplicate requests;
- ledger entries and independent audit event;
- reversal/refund path if settlement fails.
Return the exact server-calculated amount, currency, rate/policy version, transaction IDs and final status. The frontend must display the returned result, not calculate it.

### B5 — Affiliate / referral / Pro eligibility
- Authenticate and authorize affiliate generation, link ownership, list/details and commission records.
- Validate product ownership/availability and create opaque, non-guessable attribution codes.
- Define the affiliate list/details response schema and pagination consistently.
- If link Pause/Activate is required, publish its real route, method, allowed state transitions, policy and audit behavior before reintroducing the UI control.
- Keep ordinary invitation/referral code and sharing available to Bronze/Verified users; do not incorrectly couple it to Pro affiliate link generation.
- Pro upgrade eligibility, points/cost, payment, approval, effective date and status must be computed and persisted server-side.

### B6 — Authorization, privacy and audit
- Enforce customer ownership on every wallet, points, referral, affiliate and Pro endpoint.
- Never trust customer_id, balance, points, commission, rate, rank or status supplied by browser.
- Apply idempotency and concurrency protection for conversion, upgrade, referral credit and commission payout.
- Record actor, event, before/after reference, source, timestamp, request correlation ID and reason in independent audit records.
- Keep financial audit and ledger history available to authorized finance/admin roles without exposing other customers' private records.

## 6. Required API contract for next frontend iteration
Prefer stable documented response shapes (illustrative only; not implemented as real endpoints):
- wallet summary: available/pending/held totals + currency + sub-wallet summary;
- wallet transactions: paginated ledger entries and lifecycle state;
- points summary: category balances and non-monetary scoring balances;
- points transactions: category-specific point ledger;
- conversion quote/execute: server quote and idempotent execute result;
- affiliate list/details: owned links, attribution performance and commission status;
- referral summary: invitation code, joined status, eligible reward lifecycle;
- Pro status: current rank/grade, eligibility requirements, progress and upgrade state.

Do not add guessed endpoint URLs or fake demo balances to production UI. Once Laravel publishes response schemas, wire them through existing `MainApi`/React Query patterns.

## 7. Recheck checklist
- [x] Confirmed working branch and inspected existing API constants.
- [x] Inspected wallet and loyalty pages, profile balance source, transaction hooks, conversion form, affiliate generation/list and referral code display.
- [x] Fixed wallet and points pagination cache-key collision.
- [x] Fixed affiliate product URL parsing and restricted generation to current HTTPS origin.
- [x] Removed speculative affiliate link status mutation control.
- [x] Corrected client minimum conversion validation to configured minimum or 2,000-point fallback.
- [x] Preserved existing legacy endpoints and referral code share UI.
- [ ] Laravel endpoint authorization, DB ledger behavior, currency policy and payout/reversal not available for review in this frontend repository.
- [ ] Build, lint, unit/integration tests and browser QA not executed in this session.
- [ ] No production API call or deployment performed.

## 8. Changed source files
- `src/api-manage/hooks/react-query/useGetWalletTransactionsList.js`
- `src/api-manage/hooks/react-query/loyalty-points/useGetLoyaltyPointTransactionList.js`
- `src/api-manage/hooks/react-query/affiliate-program/useGetAffiliateLinkList.js`
- `src/components/affiliate-program/GenerateLink.js`
- `src/components/affiliate-program/AffiliateLinkLists.js`
- `src/components/loyalty-points/loyalty-modal/Form.js`
- `src/components/loyalty-points/loyalty-modal/index.js`

## 9. Completion status
FE-03 frontend safe fixes and audit documentation are committed to the working branch. This is not a claim that the new AleefShop financial/reward backend is implemented. The backend actions in Section 5 are the specific owner handoff list; the next frontend step can proceed against those published contracts without reworking the existing customer experience.
