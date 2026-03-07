import { useQuery } from "react-query";
import { MainApi } from "../../MainApi";

// Use the public API endpoints
const getCountries = async () => {
  const { data } = await MainApi.get("/api/v1/countries");
  return data;
};

export const useGetCountries = () => {
  return useQuery("countries", getCountries, {
    enabled: false,
    staleTime: 1000 * 60 * 60, // 1 hour
    cacheTime: 1000 * 60 * 60 * 24, // 24 hours
  });
};

const getCurrentCountry = async () => {
  const { data } = await MainApi.get("/api/v1/countries/current");
  return data;
};

export const useGetCurrentCountry = () => {
  return useQuery("current-country", getCurrentCountry, {
    enabled: true,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
