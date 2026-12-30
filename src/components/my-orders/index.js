import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import useGetMyOrdersList from "../../api-manage/hooks/react-query/order/useGetMyOrdersList";
import { useDispatch, useSelector } from "react-redux";
import {
  CustomBoxFullWidth,
  CustomStackFullWidth,
} from "styled-components/CustomStyles.style";
import { Alert, Button, Grid, Skeleton, Typography, useMediaQuery } from "@mui/material";
import CustomEmptyResult from "../custom-empty-result";
import nodata from "../loyalty-points/assets/Search.svg";
import Order, { CustomPaper } from "./order";
import CustomPagination from "../custom-pagination";
import { data_limit } from "api-manage/ApiRoutes";
import { setCurrentTab, setOrderType } from "redux/slices/utils";
import { useTheme } from "@mui/material/styles";
import { Stack } from "@mui/system";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import AleefFeatureButton from "components/common/aleef-feature-button";

const CustomShimmerCard = ({ isXs }) => {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("md"));
  return (
    <CustomBoxFullWidth>
      <Grid container spacing={3}>
        {[...Array(6)].map((item, index) => (
          <Grid item xs={12} sm={isXs ? 12 : 6} md={12} lg={12} key={index}>
            <CustomPaper>
              <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between">
                <Stack direction="row" spacing={1.5} alignItems="center" width="100%">
                  <Skeleton variant="rectangular" width={isSmall ? "100px" : "90px"} height={isSmall ? "100px" : "72px"} />
                  <Stack width="100%" spacing={0.5}>
                    <Skeleton variant="text" width="200px" height={isSmall ? "15px" : "20px"} />
                    <Skeleton variant="text" width="130px" height={isSmall ? "15px" : "20px"} />
                    <Skeleton variant="text" width="130px" height={isSmall ? "15px" : "20px"} />
                  </Stack>
                </Stack>
                {!isSmall && <Stack direction="row" spacing={1} alignItems="center"><Skeleton variant="text" width="130px" height="40px" /></Stack>}
              </Stack>
            </CustomPaper>
          </Grid>
        ))}
      </Grid>
    </CustomBoxFullWidth>
  );
};

const MyOrders = (props) => {
  const theme = useTheme();
  const { configData } = props;
  const { t } = useTranslation();
  const isXs = useMediaQuery("(max-width:700px)");
  const { orderType, currentTab } = useSelector((state) => state.utilsData);
  const [offset, setOffSet] = useState(1);
  const dispatch = useDispatch();
  const isSmall = useMediaQuery(theme.breakpoints.down("md"));
  const orderTypeValue = orderType === 0 ? "running-orders" : "list";
  const activeOrderTab = currentTab || (orderType === 0 ? "ongoing" : "previous");
  const handleOrderTab = (tab, index) => {
    setOffSet(1);
    dispatch(setCurrentTab(tab));
    dispatch(setOrderType(index));
  };

  const { data, refetch, isFetching, isLoading, isError } = useGetMyOrdersList({
    orderType: orderTypeValue,
    offset,
  });

  useEffect(() => {
    dispatch(setOrderType(orderType === 0 ? 0 : 1));
  }, [orderType, dispatch]);

  useEffect(() => {
    if (currentTab) {
      setOffSet(1);
      dispatch(setOrderType(currentTab === "ongoing" ? 0 : 1));
    }
  }, [currentTab, dispatch]);

  const handleInnerContent = () => {
    if (isError) {
      return (
        <Alert
          severity="error"
          action={<Button color="inherit" size="small" onClick={() => refetch()}>{t("Retry")}</Button>}
        >
          {t("We could not load your orders. Please try again.")}
        </Alert>
      );
    }
    if (isLoading && !data) return <CustomShimmerCard isXs={isXs} />;
    if (data?.orders?.length === 0) {
      return <CustomEmptyResult image={nodata} label={t("No Orders Found")} width="128px" height="128px" />;
    }
    if (data?.orders?.length > 0) {
      return (
        <Grid container spacing={2}>
          {data.orders.map((order, index) => (
            <Grid item xs={12} sm={isXs ? 12 : 6} md={12} lg={12} key={order?.id || index}>
              <Order index={index} order={order} t={t} configData={configData} dispatch={dispatch} />
            </Grid>
          ))}
        </Grid>
      );
    }
    return null;
  };

  return (
    <CustomStackFullWidth spacing={2} sx={{ minHeight: "80vh", padding: isSmall ? "10px" : "20px 20px 20px 27px" }}>
      <Grid container spacing={1.5}>
        <Grid item xs={6}>
          <AleefFeatureButton icon={<ShoppingBagOutlinedIcon />} title={t("Ongoing orders")} description={t("Orders currently being processed")} active={activeOrderTab === "ongoing"} onClick={() => handleOrderTab("ongoing", 0)} />
        </Grid>
        <Grid item xs={6}>
          <AleefFeatureButton icon={<HistoryRoundedIcon />} title={t("Previous orders")} description={t("Your completed order history")} active={activeOrderTab === "previous"} onClick={() => handleOrderTab("previous", 1)} />
        </Grid>
      </Grid>
      <CustomStackFullWidth spacing={2}>
        {isFetching && data && <Typography variant="caption" color="text.secondary">{t("Updating orders…")}</Typography>}
        {handleInnerContent()}
        {data?.total_size > data_limit && (
          <CustomPagination total_size={data.total_size} page_limit={data_limit} offset={offset} setOffset={setOffSet} />
        )}
      </CustomStackFullWidth>
    </CustomStackFullWidth>
  );
};

export default MyOrders;
