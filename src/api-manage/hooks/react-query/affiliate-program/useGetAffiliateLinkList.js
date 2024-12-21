import MainApi from "../../../MainApi";
import { AFFILIATE_LINK_LISTS } from "../../../ApiRoutes";
import { useQuery } from "react-query";

// Function to fetch data
const getData = async ({ queryKey }) => {
    const [_key, { page = 1, rowsPerPage = 10 }] = queryKey;
    const { data } = await MainApi.get(
        `${AFFILIATE_LINK_LISTS}?page=${page}&per_page=${rowsPerPage}`
    );
    return data;
};

// Custom hook
export default function useGetAffiliateLinkList({ page, rowsPerPage }) {
    return useQuery(
        ["affiliate-link-list", { page, rowsPerPage }], // Include parameters in query key
        getData, // Fetch function
        {
            keepPreviousData: false, // Keep previous data while fetching new data
        }
    );
}