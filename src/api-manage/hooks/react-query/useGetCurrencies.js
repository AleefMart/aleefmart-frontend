import MainApi from "../../MainApi";
import { useQuery } from "react-query";
import { onSingleErrorResponse } from "../../api-error-response/ErrorResponses";
import { currencies_api } from "../../ApiRoutes";

const getCurrencies = async () => {
  const { data } = await MainApi.get(currencies_api);
  return data;
};

export default function useGetCurrencies() {
  return useQuery("currencies", getCurrencies, {
    enabled: false,
    cacheTime: 300000,
    onError: onSingleErrorResponse,
  });
}
