import MainApi from "../MainApi";
import { data_limit, my_orders_api, order_details_api, track_order_api, order_cancel_api, refund_reasons_api } from "../ApiRoutes";
const unwrap = (response) => response.data;
const customerOrderApi = {
  list: async ({ orderType, offset }) => unwrap(await MainApi.get(`${my_orders_api}/${orderType}?limit=${data_limit}&offset=${offset}`)),
  details: async ({ orderId, guestId }) => unwrap(await MainApi.get(`${order_details_api}?order_id=${orderId}&guest_id=${guestId || ""}`)),
  track: async ({ orderId, phone, guestId, authenticated }) => {
    const params = authenticated ? `?order_id=${orderId}` : `?order_id=${orderId}&guest_id=${guestId || ""}&contact_number=${phone || ""}`;
    return unwrap(await MainApi.get(`${track_order_api}${params}`));
  },
  cancellationReasons: async () => unwrap(await MainApi.get("api/v1/customer/order/cancellation-reasons?offset=1&limit=10&type=customer")),
  cancel: async (payload) => unwrap(await MainApi.post(order_cancel_api, payload)),
  updatePaymentMethod: async (payload) => unwrap(await MainApi.post("/api/v1/customer/order/payment-method", payload)),
  refundReasons: async () => unwrap(await MainApi.get(refund_reasons_api)),
  requestRefund: async ({ customer_reason, identity_image, id, customer_note }) => {
    const formData = new FormData();
    formData.append("customer_reason", customer_reason);
    formData.append("customer_note", customer_note || "");
    formData.append("order_id", id);
    (Array.isArray(identity_image) ? identity_image : []).forEach((file) => { if (file) formData.append("image[]", file); });
    return unwrap(await MainApi.post("/api/v1/customer/order/refund-request", formData));
  },
};
export default customerOrderApi;
