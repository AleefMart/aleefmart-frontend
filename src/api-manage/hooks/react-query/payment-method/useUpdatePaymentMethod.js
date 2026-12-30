import { useMutation, useQueryClient } from "react-query";
import customerOrderApi from "../../../adapters/customerOrderApi";
export const useUpdatePaymentMethod = () => {
  const queryClient = useQueryClient();
  return useMutation((payload) => customerOrderApi.updatePaymentMethod(payload), {
    onSuccess: () => {
      queryClient.invalidateQueries("my-orders-list");
      queryClient.invalidateQueries("order-details");
      queryClient.invalidateQueries("track-order-data");
    },
  });
};
