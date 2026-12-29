import { useTheme } from "@emotion/react";
import { Alert, Button, Typography, useMediaQuery } from "@mui/material";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { onErrorResponse } from "api-manage/api-error-response/ErrorResponses";
import useGetTrackOrderData from "../../../../api-manage/hooks/react-query/order/useGetTrackOrderData";
import { useStoreRefundRequest } from "api-manage/hooks/react-query/refund-request/useStoreRefundRequest";
import { CustomPaperBigCard, CustomStackFullWidth } from "styled-components/CustomStyles.style";
import CustomDivider from "../../../CustomDivider";
import NoDeliveryManImage from "../../../NoDeliveryManImage";
import TrackParcelOrderDrawer from "../../../home/module-wise-components/parcel/TrackParcelOrderDrawer";
import TrackOrder from "../../../track-order";
import ProfileTab from "../../../user-information/ProfileTab";
import TopDetails from "../TopDetails";
import { orderDetailsMenuData, orderDetailsMenuDataForParcel, orderDetailsMenuDataTakeAway } from "../orderDetailsMenuData";
import DeliveryManInfo from "./DeliveryManInfo";
import OrderSummery from "./OrderSummery";
import RefundModal from "./RefundModal";
import StoreDetails from "./StoreDetails";
import { useSelector } from "react-redux";
import { getGuestId, getToken } from "helper-functions/getToken";

const OtherOrder = (props) => {
  const { configData, data, refetch, id, dataIsLoading } = props;
  const [openModal, setOpenModal] = useState(false);
  const [currentTab, setCurrentTab] = useState(orderDetailsMenuData[0]?.name);
  const [sideDrawerOpen, setSideDrawerOpen] = useState(false);
  const router = useRouter();
  const { tab } = router.query;
  const { t } = useTranslation();
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("md"));
  const guestId = getGuestId();
  const { guestUserInfo } = useSelector((state) => state.guestUserInfo);
  const phone = guestUserInfo?.contact_person_number;

  const {
    refetch: refetchTrackOrder,
    data: trackOrderData,
    isLoading: trackDataIsLoading,
    isFetching: trackDataIsFetching,
    isError: trackDataIsError,
  } = useGetTrackOrderData(id, phone, guestId);

  useEffect(() => {
    if (id) refetchTrackOrder();
  }, [id]);

  const { mutate, isLoading: refundIsLoading } = useStoreRefundRequest();
  const formSubmitHandler = (values) => {
    const tempValue = { ...values, id };
    mutate(tempValue, {
      onSuccess: async (resData) => {
        if (resData) {
          await refetchTrackOrder();
          toast.success(resData.message || t("Refund request submitted"));
          setOpenModal(false);
        }
      },
      onError: onErrorResponse,
    });
  };

  const handleTab = (item) => {
    if (item.name === "track-order") {
      if (trackOrderData?.module_type === "parcel") setSideDrawerOpen(true);
      else setCurrentTab(item.name);
    } else setCurrentTab(item.name);
  };

  useEffect(() => {
    if (tab) setCurrentTab(tab);
  }, [tab]);

  const activeTabPanel = () => {
    switch (currentTab) {
      case "order-summary":
        return <OrderSummery trackOrderData={trackOrderData} refetchTrackOrder={refetchTrackOrder} configData={configData} t={t} data={data} isLoading={trackDataIsLoading} dataIsLoading={dataIsLoading} />;
      case "seller-info":
        return data && data.module_type !== "parcel" ? <StoreDetails storeData={trackOrderData?.store} configData={configData} t={t} /> : null;
      case "delivery-man-info":
        return trackOrderData?.delivery_man ? (
          <DeliveryManInfo deliveryManData={trackOrderData.delivery_man} configData={configData} storeData={trackOrderData?.store} t={t} />
        ) : (
          <CustomStackFullWidth minHeight="20vh" justifyContent="center" alignItems="center">
            <NoDeliveryManImage />
            <Typography>{t("No delivery man assigned")}</Typography>
          </CustomStackFullWidth>
        );
      case "track-order":
        return <TrackOrder trackOrderData={trackOrderData} configData={configData} t={t} />;
      default:
        return null;
    }
  };

  const orderTabs = data && data.module_type === "parcel" ? orderDetailsMenuDataForParcel : trackOrderData?.order_type === "take_away" ? orderDetailsMenuDataTakeAway : orderDetailsMenuData;

  return (
    <CustomStackFullWidth alignItems="center" justifyContent="center" mb="2rem">
      {isSmall ? (
        <CustomPaperBigCard padding="14px">
          <TopDetails data={data} trackData={trackOrderData} trackDataIsLoading={trackDataIsLoading} trackDataIsFetching={trackDataIsFetching} currentTab={currentTab} configData={configData} id={id} openModal={openModal} setOpenModal={setOpenModal} refetchOrderDetails={refetch} refetchTrackData={refetchTrackOrder} dataIsLoading={dataIsLoading} />
          <CustomDivider border="1px" />
          {trackDataIsLoading ? null : <ProfileTab menuData={orderTabs} marginright="20px" fontSize="14px" padding="15px 15px 15px 25px" borderRadius="5px" page={currentTab} handlePage={handleTab} />}
          {trackDataIsError && <Alert severity="error" action={<Button size="small" onClick={() => refetchTrackOrder()}>{t("Retry")}</Button>}>{t("Unable to load live order status.")}</Alert>}
          {trackOrderData && activeTabPanel()}
        </CustomPaperBigCard>
      ) : (
        <>
          <TopDetails data={data} trackData={trackOrderData} trackDataIsLoading={trackDataIsLoading} trackDataIsFetching={trackDataIsFetching} currentTab={currentTab} configData={configData} id={id} openModal={openModal} setOpenModal={setOpenModal} refetchOrderDetails={refetch} refetchTrackData={refetchTrackOrder} dataIsLoading={dataIsLoading} />
          <CustomDivider />
          {trackDataIsLoading ? null : <ProfileTab menuData={orderTabs} marginright="20px" fontSize="14px" padding="15px 15px 15px 25px" borderRadius="5px" page={currentTab} handlePage={handleTab} />}
          {trackDataIsError && <Alert severity="error" action={<Button size="small" onClick={() => refetchTrackOrder()}>{t("Retry")}</Button>}>{t("Unable to load live order status.")}</Alert>}
          {trackOrderData && activeTabPanel()}
        </>
      )}
      <RefundModal open={openModal} onClose={() => setOpenModal(false)} formSubmit={formSubmitHandler} refundIsLoading={refundIsLoading} />
      {sideDrawerOpen && trackOrderData && <TrackParcelOrderDrawer orderId={trackOrderData?.id} sideDrawerOpen={sideDrawerOpen} setSideDrawerOpen={setSideDrawerOpen} closeHandler={() => setSideDrawerOpen(false)} phoneOrEmail={phone} />}
    </CustomStackFullWidth>
  );
};

OtherOrder.propTypes = {};
export default OtherOrder;
