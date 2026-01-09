import { useQuery } from "react-query";
import MainApi from "api-manage/MainApi";
import { onSingleErrorResponse } from "api-manage/api-error-response/ErrorResponses";
import { currencies_api } from "api-manage/ApiRoutes";

const getCurrencies = async () => {
  const { data } = await MainApi.get(currencies_api);
  return data;
};

export const useGetCurrencies = (handleSuccess) => {
  return useQuery("currencies", () => getCurrencies(), {
    enabled: false,
    onError: onSingleErrorResponse,
    onSuccess: handleSuccess,
    retry: 1,
    cacheTime: 8640000, // 24 hours
    staleTime: 3600000, // 1 hour
  });
};