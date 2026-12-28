# AleefShop FE-MA-04 — My Orders & Order Activity Recheck

Date: 29 December 2026
Branch: `aleefshop-customer-frontend-work`

## Scope completed
This phase improves the real Next.js customer My Orders interface and React Query cache isolation. Existing endpoints and response fields are reused; no mock order data or speculative endpoint has been added.

## Source changes
1. `src/components/my-orders/index.js`
   - Replaced the existing ongoing/previous tab UI with the reusable AleefShop feature-button design.
   - Both controls remain wired to existing Redux order type state and reset pagination to page 1.
   - Existing loading skeleton, empty state, order cards and pagination remain.
2. `src/api-manage/hooks/react-query/order/useGetMyOrdersList.js`
   - Query cache key now includes order type and page offset so different pages cannot reuse the same cached result.
   - Removed an unused API route import.
3. `src/api-manage/hooks/react-query/order/useGetOrderDetails.js`
   - Query key now includes order ID and guest/customer context to prevent detail data from being shared across different orders or guest contexts.
4. `src/api-manage/hooks/react-query/order/useGetTrackOrderData.js`
   - Query key now includes order ID and guest/customer tracking context.

## Existing endpoints found in repository
- Customer order list: `/api/v1/customer/order/{running-orders|list}`
- Order details: `/api/v1/customer/order/details`
- Track order: `/api/v1/customer/order/track`
- Cancel order: `/api/v1/customer/order/cancel`
- Refund reasons: `/api/v1/customer/order/refund-reasons`
- Refund request: `/api/v1/customer/order/refund-request`
- Payment method update: `/api/v1/customer/order/payment-method`

These are route constants or frontend hook usages found in source; this is not proof that the live backend implements the required business rules or is deployed.

## Backend Action Note — genuine server-authoritative work
1. Enforce customer/guest order ownership on order details, tracking, cancellation and refund requests; never trust a client-supplied order ID alone.
2. Return canonical order status, payment status, module/store identity, delivery milestones, timestamps and tracking events with stable response schemas.
3. Enforce cancellation eligibility server-side by order state, module, vendor acceptance, preparation/dispatch stage and country/module policy; return clear rejection reasons.
4. Validate refund eligibility, item/order scope, evidence, refund reason, refund amount and duplicate submissions server-side; support pending/approved/rejected/settled/reversed states.
5. Keep payment provider state and refund settlement authoritative in backend/payment integration; do not infer paid/refunded from frontend status text.
6. Ensure tracking response is scoped to the authenticated customer or validated guest credentials and does not disclose another customer's delivery-person or address data.
7. Add idempotency and immutable audit events for cancel/refund/payment state transitions.

## Recheck limitations
- Modified files were re-fetched from the work branch after commits.
- Main branch was checked separately and not modified.
- No build, lint, automated test, browser visual QA, live API test or deployment was run.
- Existing cancel/refund/payment components and hooks were not redesigned in this phase; their server-side rules require backend implementation/verification.
