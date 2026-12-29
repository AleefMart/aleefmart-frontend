import MainApi from "../../../MainApi";
import { CUSTOMER_RANK_PROGRESS } from "../../../ApiRoutes";
import { useQuery } from "react-query";
import { onSingleErrorResponse } from "../../../api-error-response/ErrorResponses";
import { getToken } from "helper-functions/getToken";

const getData = async () => {
  if (!getToken()) return null;
  const { data } = await MainApi.get(CUSTOMER_RANK_PROGRESS);
  return data;
};

export default function useGetCustomerRankProgress() {
  return useQuery("customer-rank-progress", getData, {
    enabled: Boolean(getToken()),
    staleTime: 30000,
    onError: onSingleErrorResponse,
  });
}
