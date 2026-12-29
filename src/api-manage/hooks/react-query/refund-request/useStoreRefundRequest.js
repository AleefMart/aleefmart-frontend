import { useMutation, useQueryClient } from "react-query";
import customerOrderApi from "../../../adapters/customerOrderApi";
export const useStoreRefundRequest = () => {
  const queryClient = useQueryClient();
  return useMutation((payload) => customerOrderApi.requestRefund(payload), {
    onSuccess: () => {
      queryClient.invalidateQueries("my-orders-list");
      queryClient.invalidateQueries("order-details");
      queryClient.invalidateQueries("track-order-data");
    },
  });
};
