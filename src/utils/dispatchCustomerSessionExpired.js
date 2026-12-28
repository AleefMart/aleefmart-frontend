/**
 * Notify the mounted application that an authenticated customer session expired.
 * Kept separate from Redux to avoid importing the store into Axios modules.
 */
export const dispatchCustomerSessionExpired = () => {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("aleefshop:session-expired"));
};
