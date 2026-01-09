import { useQuery } from "react-query";
import MainApi from "api-manage/MainApi";
import { onSingleErrorResponse } from "api-manage/api-error-response/ErrorResponses";
import { user_currency_preference_api } from "api-manage/ApiRoutes";

const getUserCurrency = async (guestId) => {
  const params = guestId ? { guest_id: guestId } : {};
  const { data } = await MainApi.get(user_currency_preference_api, { params });
  return data;
};

export const useGetUserCurrency = (guestId, handleSuccess) => {
  return useQuery(
    ["user-currency", guestId], 
    () => getUserCurrency(guestId), 
    {
      enabled: false,
      onError: onSingleErrorResponse,
      onSuccess: handleSuccess,
      retry: 1,
      cacheTime: 3600000, // 1 hour
      staleTime: 1800000, // 30 minutes
    }
  );
};