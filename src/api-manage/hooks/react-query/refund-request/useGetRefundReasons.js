import { useQuery } from "react-query";
import { onErrorResponse } from "../../../api-error-response/ErrorResponses";
import customerOrderApi from "../../../adapters/customerOrderApi";
export const useGetRefundReasons = () => useQuery(["refund-reasons", "customer"], customerOrderApi.refundReasons, {
  enabled: false, retry: 1, staleTime: 300000, onError: onErrorResponse,
});
