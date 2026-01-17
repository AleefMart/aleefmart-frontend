import { LandingLayout } from "components/layout/LandingLayout";
import LandingPage from "../src/components/landing-page";
import CssBaseline from "@mui/material/CssBaseline";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setConfigData, setLandingPageData } from "redux/slices/configData";
import Router from "next/router";
import SEO from "../src/components/seo";
import useGetLandingPage from "../src/api-manage/hooks/react-query/useGetLandingPage";
import { getImageUrl } from "utils/CustomFunctions";
import { useGetConfigData } from "../src/api-manage/hooks/useGetConfigData";

const Root = (props) => {
  const { configData } = props;
  const { data, refetch } = useGetLandingPage();
  const dispatch = useDispatch();
  const { data: dataConfig, refetch: configRefetch } = useGetConfigData();
  const resolvedConfig = Array.isArray(dataConfig) ? configData : dataConfig || configData;
  const landingPageData = data || {};
  useEffect(() => {
    if (!configData) {
      configRefetch();
    }
    refetch();
  }, []);
  useEffect(() => {
    if (data) {
      dispatch(setLandingPageData(data));
    }
    if (configData) {
      dispatch(setConfigData(configData));
    }
    if (dataConfig) {
      const isArrayConfig = Array.isArray(dataConfig);
      if (isArrayConfig && dataConfig.length === 0) {
        if (process.env.NODE_ENV !== "development") {
          Router.push("/404");
        }
        return;
      }
      if (!isArrayConfig && dataConfig?.maintenance_mode) {
        Router.push("/maintainance");
      } else if (!isArrayConfig) {
        dispatch(setConfigData(dataConfig));
      }
    }
  }, [configData, dataConfig, data]);

  return (
    <>
      <CssBaseline />
      {/* <DynamicFavicon configData={configData} /> */}
      <SEO
        image={resolvedConfig?.fav_icon_full_url}
        businessName={resolvedConfig?.business_name}
        configData={resolvedConfig}
      />
      <LandingLayout
        configData={resolvedConfig}
        landingPageData={landingPageData}
      >
        <LandingPage
          configData={resolvedConfig}
          landingPageData={landingPageData}
        />
      </LandingLayout>
    </>
  );
};
export default Root;
export const getServerSideProps = async (context) => {
  const { req, res } = context;
  const language = req.cookies.languageSetting;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const shouldFetchConfig =
    Boolean(baseUrl) &&
    (process.env.NODE_ENV !== "development" ||
      process.env.NEXT_PUBLIC_ENABLE_DEV_SSR_CONFIG_FETCH === "true");

  let config = null;
  if (shouldFetchConfig) {
    try {
      const configRes = await fetch(`${baseUrl}/api/v1/config`, {
        method: "GET",
        headers: {
          "X-software-id": 33571750,
          "X-server": "server",
          "X-localization": language,
          origin: process.env.NEXT_CLIENT_HOST_URL,
        },
      });
      if (configRes.ok) {
        config = await configRes.json();
      } else {
        console.error("Config fetch failed:", configRes.status);
      }
    } catch (error) {
      console.error("Config fetch error:", error);
    }
  }
  // Set cache control headers for 1 hour (3600 seconds)
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=3600, stale-while-revalidate"
  );

  return {
    props: {
      configData: config,
    },
  };
};
