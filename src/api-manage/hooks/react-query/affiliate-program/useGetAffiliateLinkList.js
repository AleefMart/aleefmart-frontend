import MainApi from "../../../MainApi";
import { AFFILIATE_LINK_LISTS } from "../../../ApiRoutes";
import { useQuery } from "react-query";

const getData = async ({ queryKey }) => {
  const [_key, { page = 1, rowsPerPage = 10 }] = queryKey;
  const { data } = await MainApi.get(
    `${AFFILIATE_LINK_LISTS}?page=${page}&per_page=${rowsPerPage}`
  );
  return data;
};

export default function useGetAffiliateLinkList({ page = 1, rowsPerPage = 10 } = {}) {
  return useQuery(
    ["affiliate-link-list", { page, rowsPerPage }],
    getData,
    {
      keepPreviousData: true,
    }
  );
}
