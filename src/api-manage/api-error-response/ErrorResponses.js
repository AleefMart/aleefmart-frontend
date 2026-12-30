import toast from "react-hot-toast";
import { t } from "i18next";
import { dispatchCustomerSessionExpired } from "utils/dispatchCustomerSessionExpired";

export const handleTokenExpire = (item, status) => {
  if (status === 401) {
    try {
      if (typeof window !== "undefined" && window.localStorage.getItem("token")) {
        dispatchCustomerSessionExpired();
      }
    } catch (error) {
      // The application shell will still handle authenticated Axios 401 responses.
    }
  } else {
    toast.error(item?.message || item?.data?.message, {
      id: "error",
    });
  }
};

export const onErrorResponse = (error) => {
  const status = error?.response?.status;
  if (status === 401) {
    handleTokenExpire(error, status);
    return;
  }
  const errors = error?.response?.data?.errors;
  if (Array.isArray(errors) && errors.length) {
    errors.forEach((item) => handleTokenExpire(item, status));
    return;
  }
  toast.error(error?.response?.data?.message || t("Something went wrong"), {
    id: "error",
  });
};

export const onSingleErrorResponse = (error) => {
  handleTokenExpire(error, error?.response?.status);
};
