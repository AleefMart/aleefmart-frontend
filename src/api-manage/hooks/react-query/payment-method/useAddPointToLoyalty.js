import { useMutation } from "react-query";
import { ADD_POINT_TO_LOYALTY } from "../../../ApiRoutes";
import MainApi from "../../../MainApi";

const getAddPoint = async (formData) => {
    const { data } = await MainApi.post(`${ADD_POINT_TO_LOYALTY}`, formData);
    return data;
};
export const useAddPointToLoyalty = () => {
    return useMutation("add-point-to-loyalty", getAddPoint);
};
