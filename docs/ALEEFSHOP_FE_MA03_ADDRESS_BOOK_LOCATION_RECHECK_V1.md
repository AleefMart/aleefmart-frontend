# AleefShop FE-MA-03 — Address Book & Delivery Location Recheck

Date: 2026-12-29
Repository: AleefMart/aleefmart-frontend
Working branch: aleefshop-customer-frontend-work

## Scope and existing implementation
The existing My Account profile-settings screen already contains an Address Book and a map-assisted Add/Edit Address flow. This phase improves that real Next.js implementation; it does not replace it with a static demo.

Inspected source:
- `src/components/user-information/BodySection.js`
- `src/components/address/index.js`
- `src/components/address/address-card/index.js`
- `src/components/address/add-new-address/AddAddressComponent.js`
- `src/components/address/add-new-address/AddressForm.js`
- `src/components/address/add-new-address/ValidationSchemaForAddAddress.js`
- `src/api-manage/hooks/react-query/address/useGetAddressList.js`
- `src/api-manage/hooks/react-query/address/usePostAddress.js`
- `src/api-manage/hooks/react-query/address/useUpdatedAddress.js`
- `src/api-manage/hooks/react-query/address/useDeleteAddress.js`
- `src/api-manage/ApiRoutes.js`

## Real frontend changes committed
1. Address list query is now enabled for authenticated customers instead of remaining disabled until a component manually calls refetch.
2. Address list query key distinguishes authenticated from unauthenticated state, and the list refreshes on mount.
3. Address list synchronization supports the existing `addresses` response shape and a nested `data.addresses` shape without fabricating records.
4. Edit Address mode now preserves the selected address type. Previously, selecting Home/Office/Other cleared the selected address type and could cause the form to take the add path rather than update.
5. Edit map initializes from the saved `latitude` and `longitude` fields when present; otherwise it uses configured default location.
6. Existing contact phone field is read from `contact_person_number` when editing.
7. Current-location action checks that browser geolocation coordinates exist before using them.
8. Address cards display saved house/road/floor/additional information and show a Default marker only if the API record already contains an explicit default flag.
9. Existing add, update, delete, Google Places search, map, Home/Office/Other labels, validation and guest checkout address flow remain in place.

## Existing routes reused
- GET `/api/v1/customer/address/list`
- POST `/api/v1/customer/address/add`
- PUT `/api/v1/customer/address/update/{id}`
- DELETE `/api/v1/customer/address/delete?address_id={id}`
- Existing Google Places autocomplete, place-details, geocode and zone lookup hooks are reused by the map flow.

## Backend-only actions / contract gaps
1. Confirm and document the canonical address response fields, including id, address_type/custom label, contact person, address, house, road, floor, additional_information, latitude, longitude, zone_id, and any default marker.
2. Implement or confirm an authenticated set-default-address API and server-side one-default-per-customer rule. No set-default endpoint was found in the inspected frontend ApiRoutes; therefore no fake Set Default button was added.
3. Confirm the address list/add/update/delete endpoints enforce customer ownership and reject cross-customer address IDs.
4. Validate latitude/longitude, country and zone serviceability on the backend at save time and again when an address is used for an order. Client-side zone lookup is advisory only.
5. Define country/zone-specific address fields and validation requirements. The frontend must not decide serviceability or override the server's active zone.
6. Confirm deletion behavior for addresses attached to active orders and define a safe server response for blocked deletion.
7. Confirm guest checkout address data is converted to an authenticated customer address only through an explicit, validated backend flow after sign-in/checkout; guest Redux state is not a customer address ledger.

## Verification notes
- Source files were re-fetched after commits and the changed content was checked.
- No Laravel backend source was available in this repository.
- No build, lint, unit test, browser QA, Google Maps live test, API integration test or deployment was run.
- Default address selection is not presented as an actionable control until a supported backend operation is available.
