import { useMutation } from "react-query";
import { toast } from "react-hot-toast";
import { useTranslation } from "react-i18next";
import ApiClient from "../../../ApiClient";

const convertPointsToCurrency = async (data) => {
  const { data: responseData } = await ApiClient.post(
    `/api/v1/currencies/convert-points`,
    data
  );
  return responseData;
};

export const useConvertPointsToCurrency = (onSuccess, onError) => {
  const { t } = useTranslation();
  
  return useMutation(convertPointsToCurrency, {
    onSuccess: (data) => {
      if (onSuccess) {
        onSuccess(data);
      }
    },
    onError: (error) => {
      const errorMessage = error?.response?.data?.errors?.[0]?.message || 
                          t("Failed to convert points to currency");
      toast.error(errorMessage);
      
      if (onError) {
        onError(error);
      }
    },
  });
};