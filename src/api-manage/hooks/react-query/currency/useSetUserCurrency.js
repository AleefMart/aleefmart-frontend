import { useMutation } from "react-query";
import MainApi from "api-manage/MainApi";
import { onErrorResponse } from "api-manage/api-error-response/ErrorResponses";
import { user_currency_preference_api } from "api-manage/ApiRoutes";

const setUserCurrency = async (currencyData) => {
  const { data } = await MainApi.post(user_currency_preference_api, currencyData);
  return data;
};

export const useSetUserCurrency = () => {
  return useMutation("set-user-currency", setUserCurrency, {
    onError: onErrorResponse,
  });
};