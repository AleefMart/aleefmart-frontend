# AleefShop FE-MA-04 Completion — Order Center Recheck

Date: 2026-12-29
Repository: AleefMart/aleefmart-frontend
Working branch: aleefshop-customer-frontend-work

## Scope completed in this pass

- Order list query is enabled for the selected ongoing/previous tab, keeps prior page data while fetching, and retries once.
- Order list now has a visible error state with a Retry action, explicit loading state and empty state.
- Order detail fetch failure now has a visible Retry state.
- Tracking failure now has a visible Retry state on mobile and desktop.
- Refund reason loading/error is surfaced; submit is disabled until reasons are available and while a request is in progress.
- Refund submission refreshes both tracking data and order details.
- Refund mutation loading state is now passed into the modal submit button.
- Order detail zone lookup now safely handles missing/malformed localStorage location data and does not call zone lookup without coordinates.
- Fixed the payment update callback reference in order details to use the supplied refetchOrderDetails callback.
- Cancellation reason is reset after successful cancellation and when its dialog closes.

## Existing frontend routes located in repository

- GET /api/v1/customer/order/running-orders and /api/v1/customer/order/list
- GET /api/v1/customer/order/details
- GET /api/v1/customer/order/track
- POST /api/v1/customer/order/cancel (frontend sends _method=put)
- GET api/v1/customer/order/cancellation-reasons
- GET /api/v1/customer/order/refund-reasons
- POST /api/v1/customer/order/refund-request
- POST /api/v1/customer/order/payment-method

These are frontend route references only. Their live Laravel implementation, authorization, response completeness and production behavior are not verified by this frontend repository.

## Order Center feature inventory

Available in existing frontend and retained:
- Ongoing and previous order lists, pagination and order details
- Order status and tracking
- Parcel tracking drawer
- Seller/store information and delivery person information
- Existing order bill/summary calculation display
- Cancellation reason selection and cancel request
- Failed-payment update and eligible switch-to-COD flow
- Refund request with reason, note and optional evidence files
- Product/store review navigation

## Not implemented because no supporting frontend route/contract was found

- Dedicated order payment transaction ledger/history and downloadable payment statement
- Refund case history/timeline with multiple decisions, partial refund lines, settlement references and reversal records
- Return, replacement and exchange request workflow
- Downloadable tax invoice/receipt/credit note with verified document URL and permissions
- Unified after-sales case center / support-ticket timeline
- A customer-visible immutable order financial ledger with debit/credit entries, gateway references, refund settlement and reconciliation status

No speculative API endpoint was introduced and no fake button was added for these missing contracts. Existing order summary is a bill breakdown, not a transaction ledger.

## Backend action required

See the separate dated Word Backend Action Note for exact server-side contracts needed for the above features.

## Validation limits

Changed files were fetched back from the working branch for source recheck. No local install, Next.js build, lint, unit/integration test, browser QA, live API verification or deployment was performed in this pass.
