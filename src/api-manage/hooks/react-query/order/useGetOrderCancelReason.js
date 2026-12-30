import { useQuery } from "react-query";
import { onSingleErrorResponse } from "../../../api-error-response/ErrorResponses";
import customerOrderApi from "../../../adapters/customerOrderApi";
export const getData = () => customerOrderApi.cancellationReasons();
export const useGetOrderCancelReason = () => useQuery(["cancel-reasons", "customer"], getData, {
  enabled: false, retry: 1, staleTime: 300000, onError: onSingleErrorResponse,
});
