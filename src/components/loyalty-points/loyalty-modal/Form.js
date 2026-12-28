import React from "react";
import PropTypes from "prop-types";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { TextField } from "@mui/material";
import LoadingButton from "@mui/lab/LoadingButton";
import { CustomStackFullWidth } from "../../../styled-components/CustomStyles.style";
import usePostLoyalityConvertValue from "../../../api-manage/hooks/react-query/loyalty-points/usePostLoyalityConvertValue";
import { onErrorResponse } from "../../../api-manage/api-error-response/ErrorResponses";
import { wallet_transfer_message } from "../../../utils/toasterMessages";

const MASTER_MINIMUM_CONVERSION_POINTS = 2000;

const Form = (props) => {
  const { loyalitydata, configData, handleClose, refetch, profileRefetch, t } =
    props;
  const availablePoints = Number(loyalitydata) || 0;
  const configuredMinimum = Number(configData?.loyalty_point_minimum_point);
  const minimumPoints =
    Number.isFinite(configuredMinimum) && configuredMinimum > 0
      ? configuredMinimum
      : MASTER_MINIMUM_CONVERSION_POINTS;

  const loyalityFormik = useFormik({
    initialValues: { point: "" },
    validationSchema: Yup.object({
      point: Yup.number()
        .typeError(t("Please give an amount"))
        .integer(t("Enter whole points only"))
        .positive(t("Please give a valid amount"))
        .required(t("Please give an amount"))
        .min(minimumPoints, t("Minimum conversion is") + " " + minimumPoints)
        .max(availablePoints, t("Insufficient points")),
    }),
    onSubmit: (values) => {
      const points = Number(values.point);
      if (!Number.isSafeInteger(points) || points < minimumPoints || points > availablePoints) {
        toast.error(t("Please check the points amount"));
        return;
      }
      mutate({ point: points });
    },
  });

  const { mutate, isLoading } = usePostLoyalityConvertValue();

  const submitConversion = (payload) => {
    mutate(payload, {
      onSuccess: async (response) => {
        if (response?.status === 203) {
          response?.data?.errors?.forEach((item) => toast.error(item.message));
          return;
        }
        toast.success(t(wallet_transfer_message));
        await refetch();
        await profileRefetch();
        handleClose?.();
      },
      onError: onErrorResponse,
    });
  };

  return (
    <CustomStackFullWidth
      spacing={2}
      component="form"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        const values = loyalityFormik.values;
        const points = Number(values.point);
        if (
          !Number.isSafeInteger(points) ||
          points < minimumPoints ||
          points > availablePoints
        ) {
          loyalityFormik.setFieldTouched("point", true, false);
          loyalityFormik.validateForm();
          toast.error(t("Please check the points amount"));
          return;
        }
        submitConversion({ point: points });
      }}
    >
      <TextField
        required
        type="number"
        inputProps={{ min: minimumPoints, max: availablePoints, step: 1 }}
        sx={{ width: "100%", color: (theme) => theme.palette.neutral[1000] }}
        id="loyalty-conversion-points"
        label={t("Points to convert")}
        variant="outlined"
        name="point"
        value={loyalityFormik.values.point}
        onChange={loyalityFormik.handleChange}
        onBlur={loyalityFormik.handleBlur}
        error={loyalityFormik.touched.point && Boolean(loyalityFormik.errors.point)}
        helperText={
          loyalityFormik.touched.point
            ? loyalityFormik.errors.point
            : `${t("Minimum")}: ${minimumPoints} | ${t("Available")}: ${availablePoints}`
        }
      />
      <LoadingButton variant="contained" type="submit" fullWidth loading={isLoading}>
        {t("Submit")}
      </LoadingButton>
    </CustomStackFullWidth>
  );
};

Form.propTypes = {
  loyalitydata: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  configData: PropTypes.object,
  handleClose: PropTypes.func,
  refetch: PropTypes.func,
  profileRefetch: PropTypes.func,
  t: PropTypes.func,
};

export default Form;
