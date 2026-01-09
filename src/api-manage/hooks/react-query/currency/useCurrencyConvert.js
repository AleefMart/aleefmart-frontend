import { useMutation } from "react-query";
import MainApi from "api-manage/MainApi";
import { onErrorResponse } from "api-manage/api-error-response/ErrorResponses";
import { currency_convert_api } from "api-manage/ApiRoutes";

const convertCurrency = async (conversionData) => {
  const { data } = await MainApi.post(currency_convert_api, conversionData);
  return data;
};

export const useCurrencyConvert = () => {
  return useMutation("currency-convert", convertCurrency, {
    onError: onErrorResponse,
  });
};