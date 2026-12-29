import { useQuery } from "react-query";
import { onSingleErrorResponse } from "../../../api-error-response/ErrorResponses";
import customerOrderApi from "../../../adapters/customerOrderApi";
export default function useGetOrderDetails(order_id, guestId) {
  return useQuery(["order-details", order_id, guestId || "customer"], () => customerOrderApi.details({ orderId: order_id, guestId }), {
    enabled: false, retry: 1, onError: onSingleErrorResponse,
  });
}
