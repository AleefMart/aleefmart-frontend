import { useQuery } from "react-query";
import { onSingleErrorResponse } from "../../../api-error-response/ErrorResponses";
import customerOrderApi from "../../../adapters/customerOrderApi";
export default function useGetMyOrdersList(pageParams) {
  return useQuery(["my-orders-list", pageParams?.orderType, pageParams?.offset], () => customerOrderApi.list(pageParams), {
    staleTime: 60000, cacheTime: 50000, enabled: Boolean(pageParams?.orderType), keepPreviousData: true, retry: 1, onError: onSingleErrorResponse,
  });
}
