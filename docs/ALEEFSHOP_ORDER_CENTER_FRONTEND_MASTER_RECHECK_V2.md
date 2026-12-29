# AleefShop Order Center — Frontend Master Recheck V2

Date: 2026-12-29
Repository: AleefMart/aleefmart-frontend
Branch: aleefshop-customer-frontend-work

## Implemented in this pass

- Added `src/api-manage/adapters/customerOrderApi.js` as the Order Center API adapter/connector.
- Routed React Query hooks for order list, order details, tracking, cancellation reasons, cancellation, refund reasons, refund submission and payment method update through the adapter.
- Added query cache invalidation after cancellation, refund submission and payment method update.
- Added cancellation-reason loading/error/retry state and disabled submission until reasons are available.
- Kept refund-reason loading/error/retry state and disabled submission until reasons are available.
- Routed COD/payment method switch through the same adapter-backed mutation hook.
- Retained existing order list, pagination, details, tracking, seller, delivery person, parcel, bill summary, offline payment, review, cancel and refund experiences.
- Existing order list/detail/tracking error recovery and post-refund refresh are retained from previous FE-MA-04 Completion work.

## Existing route references

- GET /api/v1/customer/order/running-orders
- GET /api/v1/customer/order/list
- GET /api/v1/customer/order/details
- GET /api/v1/customer/order/track
- GET api/v1/customer/order/cancellation-reasons
- POST /api/v1/customer/order/cancel
- GET /api/v1/customer/order/refund-reasons
- POST /api/v1/customer/order/refund-request
- POST /api/v1/customer/order/payment-method

All route references are from frontend source. No Laravel implementation or production API behavior is asserted.

## Features requiring backend contracts before functional wiring

- Payment transaction ledger/history and statement export.
- Refund case ledger/history, partial settlement and reconciliation report.
- Return, exchange and replacement lifecycle.
- Invoice/receipt/credit-note document metadata and secure download.
- Order-linked after-sales support case timeline.
- Server-provided eligibility, country/module feature configuration and canonical financial totals.

Do not add fake or inert controls for these. Backend contracts and customer-safe response schemas must be agreed before wiring.

## Financial/security rules

Wallet is monetary funds only; Points are separate; Audit is independent and immutable. Frontend does not calculate final refund/payment amounts, eligibility, currency conversion or settlement. All ownership, status transitions, idempotency, country rules and financial settlement must be enforced by Laravel.

## Verification limits

Changed files were fetched back from the working branch. Local build, lint, automated tests, browser QA, live API verification and deployment were not run. Run these before merge/release.
