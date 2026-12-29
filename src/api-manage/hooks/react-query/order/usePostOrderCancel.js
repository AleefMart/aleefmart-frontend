import { useMutation, useQueryClient } from "react-query";
import customerOrderApi from "../../../adapters/customerOrderApi";
export default function usePostOrderCancel() {
  const queryClient = useQueryClient();
  return useMutation((payload) => customerOrderApi.cancel(payload), {
    onSuccess: () => {
      queryClient.invalidateQueries("my-orders-list");
      queryClient.invalidateQueries("order-details");
      queryClient.invalidateQueries("track-order-data");
    },
  });
}
