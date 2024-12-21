import MainApi from "../../../MainApi";
import { GENERATE_AFFILIATE_LINK } from "../../../ApiRoutes";
import { useMutation } from "react-query";

const addData = async (postData) => {
    const { data } = await MainApi.post(GENERATE_AFFILIATE_LINK, postData);
    return data;
};

export default function usePostGenerateAffiliateLink() {
    return useMutation("affiliate-generate", addData);
}


