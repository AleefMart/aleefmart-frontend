import { useMutation } from "react-query";
import MainApi from "api-manage/MainApi";
import { onErrorResponse } from "api-manage/api-error-response/ErrorResponses";
import { currency_suggestion_api } from "api-manage/ApiRoutes";

const getCurrencySuggestion = async (locationData) => {
  const { data } = await MainApi.post(currency_suggestion_api, locationData);
  return data;
};

export const useGetCurrencySuggestion = () => {
  return useMutation("currency-suggestion", getCurrencySuggestion, {
    onError: onErrorResponse,
  });
};