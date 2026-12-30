import MainApi from "../../../MainApi";
import { address_list_api } from "../../../ApiRoutes";
import { useQuery } from "react-query";
import { onErrorResponse } from "../../../api-error-response/ErrorResponses";
import { getToken } from "../../../../helper-functions/getToken";

const getData = async () => {
  const userToken = getToken();
  if (!userToken) return null;
  const { data } = await MainApi.get(address_list_api);
  return data;
};

export default function useGetAddressList(handleSuccess) {
  const isAuthenticated = Boolean(getToken());
  return useQuery(["address-list", isAuthenticated], getData, {
    onSuccess: handleSuccess,
    enabled: isAuthenticated,
    refetchOnMount: "always",
    onError: onErrorResponse,
  });
}
