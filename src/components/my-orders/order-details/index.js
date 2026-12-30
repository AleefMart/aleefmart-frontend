import { Alert, Button } from "@mui/material";
import { useRouter } from "next/router";
import React, { useEffect } from "react";
import useGetOrderDetails from "../../../api-manage/hooks/react-query/order/useGetOrderDetails";
import useGetTrackOrderData from "../../../api-manage/hooks/react-query/order/useGetTrackOrderData";
import OtherOrder from "./other-order";
import { getGuestId } from "helper-functions/getToken";
import { useSelector } from "react-redux";
import PushNotificationLayout from "../../PushNotificationLayout";

const OrderDetails = ({ configData, id }) => {
  const guestId = getGuestId();
  const { guestUserInfo } = useSelector((state) => state.guestUserInfo);
  const phone = guestUserInfo?.contact_person_number;
  const { refetch, data, isLoading: dataIsLoading, isError: dataIsError } = useGetOrderDetails(id, guestId);
  const { refetch: refetchTrackOrder } = useGetTrackOrderData(id, phone, guestId);

  useEffect(() => {
    if (id) {
      refetch();
      refetchTrackOrder();
    }
  }, [id]);

  return (
    <PushNotificationLayout refetchTrackOrder={refetchTrackOrder} pathName="profile">
      {dataIsError ? (
        <Alert severity="error" action={<Button size="small" onClick={() => refetch()}>{ "Retry" }</Button>}>
          Unable to load this order. Please check the order number and try again.
        </Alert>
      ) : (
        <OtherOrder configData={configData} data={data} refetch={refetch} id={id} dataIsLoading={dataIsLoading} />
      )}
    </PushNotificationLayout>
  );
};

OrderDetails.propTypes = {};
export default OrderDetails;
