import MainApi from "../../../MainApi";
import { AFFILIATE_REQUEST } from "../../../ApiRoutes";
import { useMutation } from "react-query";

const addData = async (postData = {}) => {
    const { data } = await MainApi.post(AFFILIATE_REQUEST, postData);
    return data;
};

export default function usePostAffiliateRequest() {
    return useMutation("", addData);
}
