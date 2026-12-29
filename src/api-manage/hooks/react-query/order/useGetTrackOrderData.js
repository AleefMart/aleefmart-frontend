import { useQuery } from "react-query";
import { onErrorResponse } from "../../../api-error-response/ErrorResponses";
import { getToken } from "../../../../helper-functions/getToken";
import customerOrderApi from "../../../adapters/customerOrderApi";
export default function useGetTrackOrderData(order_id, phone, guestId, handleSuccess) {
  const authenticated = Boolean(getToken());
  return useQuery(["track-order-data", order_id, phone || "", guestId || "customer", authenticated], () => customerOrderApi.track({ orderId: order_id, phone, guestId, authenticated }), {
    onSuccess: handleSuccess, enabled: false, retry: 1, onError: onErrorResponse,
  });
}
