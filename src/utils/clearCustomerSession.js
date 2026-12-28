import { resetCartForLogout } from "redux/slices/cart";
import { resetProfileForLogout } from "redux/slices/profileInfo";
import { clearWishList } from "redux/slices/wishList";
import { setWelcomeModal } from "redux/slices/utils";

/**
 * Clears browser-side customer-private state shared by desktop and mobile logout.
 * Guest checkout identity and public preferences/catalog caches are intentionally preserved.
 * This is client-side cleanup only; it does not revoke a server-issued token.
 */
export const clearCustomerSession = (dispatch) => {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem("token");
      // Remove the legacy key that previously stored the complete sign-in form.
      window.localStorage.removeItem("userDatafor");
    } catch (error) {
      // Continue clearing in-memory private state if browser storage is unavailable.
    }
  }

  dispatch(resetProfileForLogout());
  dispatch(clearWishList([]));
  dispatch(resetCartForLogout());
  dispatch(setWelcomeModal(false));
};
