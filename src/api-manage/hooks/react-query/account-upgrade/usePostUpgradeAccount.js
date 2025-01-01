import MainApi from "../../../MainApi";
import { ACCOUNT_UPGRADE } from "../../../ApiRoutes";
import { useMutation } from "react-query";

const addData = async (postData = {}) => {
    const { data } = await MainApi.post(ACCOUNT_UPGRADE, postData);
    return data;
};

export default function usePostUpgradeAccount() {
    return useMutation("upgrade-account", addData);
}
