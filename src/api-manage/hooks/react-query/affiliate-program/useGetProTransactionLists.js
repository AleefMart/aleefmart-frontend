import MainApi from "../../../MainApi";
import { ACCOUNT_UPGRADE_TRANSACTION } from "../../../ApiRoutes";
import { useQuery } from "react-query";

// Function to fetch data
const getData = async ({ queryKey }) => {
    const [_key, { page = 1, rowsPerPage = 10 }] = queryKey;
    const { data } = await MainApi.get(
        `${ACCOUNT_UPGRADE_TRANSACTION}?page=${page}&per_page=${rowsPerPage}`
    );
    return data;
};

// Custom hook
export default function useGetProTransactionLists
    ({ page, rowsPerPage }) {
    return useQuery(
        ["pro-transaction-list", { page, rowsPerPage }], // Include parameters in query key
        getData, // Fetch function
        {
            keepPreviousData: false, // Keep previous data while fetching new data
        }
    );
}