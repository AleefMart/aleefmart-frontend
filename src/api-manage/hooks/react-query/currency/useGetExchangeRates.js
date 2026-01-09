import { useQuery } from "react-query";
import MainApi from "api-manage/MainApi";
import { onSingleErrorResponse } from "api-manage/api-error-response/ErrorResponses";
import { exchange_rates_api } from "api-manage/ApiRoutes";

const getExchangeRates = async () => {
  const { data } = await MainApi.get(exchange_rates_api);
  return data;
};

export const useGetExchangeRates = (handleSuccess) => {
  return useQuery("exchange-rates", () => getExchangeRates(), {
    enabled: false,
    onError: onSingleErrorResponse,
    onSuccess: handleSuccess,
    retry: 1,
    cacheTime: 3600000, // 1 hour
    staleTime: 1800000, // 30 minutes
  });
};