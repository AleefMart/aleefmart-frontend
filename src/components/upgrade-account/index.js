import React, { useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { CheckCircle } from "@mui/icons-material";
import styled from "@emotion/styled";
import { Button, CircularProgress, Box, Typography, Stack } from '@mui/material';
import usePostUpgradeAccount from 'api-manage/hooks/react-query/account-upgrade/usePostUpgradeAccount';
import toast from 'react-hot-toast';
import useGetProfile from 'api-manage/hooks/react-query/profile/useGetProfile';
import { setUser } from "../../redux/slices/profileInfo";
import { useRouter } from 'next/router';
import usePostAffiliateRequest from 'api-manage/hooks/react-query/affiliate-program/userPostAffiliateRequest';
import { useFormik } from 'formik';
import * as Yup from "yup";
import { useAddPointToLoyalty } from 'api-manage/hooks/react-query/payment-method/useAddPointToLoyalty';
import Router from "next/router";
import CustomModal from 'components/modal';
import CloseIcon from "@mui/icons-material/Close";
import IconButton from "@mui/material/IconButton";
import {
    CustomStackFullWidth,
    RoundedStack,
} from "../../styled-components/CustomStyles.style";
import { useTheme } from '@emotion/react';
import { t } from "i18next";
import SimpleBar from "simplebar-react";
import { CustomButtonSuccess } from "styled-components/CustomButtons.style";
import { getAmountWithSign } from 'helper-functions/CardHelpers';
import CustomImageContainer from 'components/CustomImageContainer';
import { Checkbox, FormControlLabel } from '@mui/material';


const validationSchema = Yup.object({
    payment_method: Yup.string().required("Payment method is required"),
});

const UpgradeAccount = ({ messageShow = true }) => {
    const [loading, setLoading] = useState(false);
    const [agreeToTerms, setAgreeToTerms] = useState(false);
    const theme = useTheme();
    const router = useRouter();
    const [message, setMessage] = useState('');
    const [open, setOpen] = useState(false);
    const { configData } = useSelector((state) => state?.configData);
    const [value, setValue] = useState(
        configData?.active_payment_method_list[0]?.gateway
    );

    const { mutate, isLoading } = usePostUpgradeAccount();
    const { mutate: mutatePostAffiliateRequest, isLoading: isAffiliateRequestLoading } = usePostAffiliateRequest();
    const dispatch = useDispatch();

    const formik = useFormik({
        initialValues: {
            payment_method: configData?.active_payment_method_list[0]?.gateway,
        },
        validationSchema: validationSchema,
        onSubmit: async (values, helpers) => {
            try {
                formSubmitHandler(values);
            } catch (err) {
                setLoading(false);
                toast.error('Something went wrong on script')

            }
        },
    });
    const handleClose = () => {
        setOpen(false);
    };
    const userOnSuccessHandler = (res) => {
        dispatch(setUser(res));
    };
    const { data: userData, refetch: profileRefetch } =
        useGetProfile(userOnSuccessHandler);

    const { mutate: mutatePointToLoyalty } = useAddPointToLoyalty();

    const onErrorResponse = (error) => {
        let data = error?.response?.data;

        if (data.error) {
            toast.error(data.message);
        } else {
            toast.error("Something went wrong on server");
        }

    };

    const handleUpgradeAccount = async () => {

        if (messageShow == false) {
            router.push({
                pathname: "/profile",
                query: {
                    page: 'affiliate-program',
                },
            });

            return;
        }
        mutate({}, {
            onSuccess: (response) => {
                profileRefetch();
                toast.success('Aha Now you are a pro user');
            },
            onError: onErrorResponse,
        });
    };

    const handleAffiliateRequest = async () => {

        mutatePostAffiliateRequest({}, {
            onSuccess: (response) => {
                profileRefetch();
                toast.success('Great, Wait for Admin Approval');
            },
            onError: onErrorResponse,
        });
    }

    const formSubmitHandler = (values) => {
        setLoading(true);
        const callbackUrl = `${window.location.origin}/profile?page=affiliate-program`;
        const payloadData = {
            ...values,
            callback: callbackUrl,
            payment_platform: "web",
        };

        console.log('called');

        mutatePointToLoyalty(payloadData, {
            onSuccess: async (response) => {
                setLoading(false);
                const url = response?.redirect_link;
                Router.push(url);
            },
            onError: (error) => {
                console.log(error);

                error?.response?.data?.errors?.forEach((item) => {
                    handleTokenExpire(item);
                });
                setLoading(false);
            },
        });
    };


    if (!userData) {
        return <>Please wait....</>;
    }

    if (!userData?.affiliate_requested_at) {
        return (
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                }}
            >
                <FormControlLabel
                    control={
                        <Checkbox
                            checked={agreeToTerms}
                            onChange={(e) => setAgreeToTerms(e.target.checked)}
                            color="primary"
                        />
                    }
                    label="I understand that this PRO Subscription Purchase will not be refunded"
                    sx={{ mb: 2 }}
                />

                <Button
                    variant="contained"
                    color="primary"
                    onClick={handleAffiliateRequest}
                    disabled={isAffiliateRequestLoading || !agreeToTerms}
                    sx={{ px: 1, py: 1 }}
                >
                    {isAffiliateRequestLoading ? <CircularProgress size={24} /> : 'Send Pro Request for unlock your Opportunities'}
                </Button>

                {messageShow ? (

                    <>
                        <Typography variant="body1" sx={{ mt: 2 }}>
                            Join the new E & D Marketing Experience and Rewards on PRO Acc, experience shopping, affiliate earning, freelancing and more , with potential savings that will bring you every day. but this programme joining Admin Approval.
                        </Typography>
                    </>
                ) : null}

            </Box>
        );

    }

    if (!userData?.affiliate_request_approved_at) {
        return (
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                }}
            >

                <>
                    <Typography color={'tomato'} fontSize={'24px'} variant="body1" sx={{ mt: 2 }}>
                        Affiliate Request Submitted, Please wait for admin Approval
                    </Typography>
                </>

            </Box>
        );
    }

    console.log(userData?.pro?.need / (configData?.loyalty_point_exchange_rate ?? 1));

    return (
        <>
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
            }}
        >
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        gap: 2, // Space between buttons
                    }}
                >
            <Button
                variant="contained"
                color="primary"
                onClick={handleUpgradeAccount}
                disabled={isLoading}
                sx={{ px: 1, py: 1 }}
            >
                {isLoading ? <CircularProgress size={24} /> : 'Upgrade Account'}
            </Button>
                    {userData?.pro?.remaining < 0 && (

                        <Button
                            variant="contained"
                            color="primary"
                            onClick={() => setOpen(!open)}
                            disabled={isLoading}
                            sx={{ px: 1, py: 1 }}
                        >
                            {isLoading ? <CircularProgress size={24} /> : 'Buy Point'}
                        </Button>
                    )}

                </Box>

            {messageShow ? (

                <>
                    <Typography variant="body1" color="tomato" sx={{ mt: 2 }}>
                        {userData?.pro?.message}
                    </Typography>

                    <Typography variant="body1" sx={{ mt: 2 }}>
                        Current Earn Point From Store: {userData?.pro?.coin}
                    </Typography>

                    <Typography variant="body1" sx={{ mt: 0 }}>
                        Total Point Need To Upgrade: {userData?.pro?.need}
                    </Typography>

                </>
            ) : null}

        </Box>

            <CustomModal openModal={open} handleClose={handleClose}>
                <Box sx={{ p: { xs: "24px" }, paddingBlock: { sm: "41px 27px" } }}>
                    <CustomStackFullWidth
                        direction="row"
                        alignItems="center"
                        justifyContent="flex-end"
                        sx={{ position: "relative" }}
                    >
                        <IconButton
                            onClick={handleClose}
                            sx={{
                                zIndex: "99",
                                position: "absolute",
                                top: -40,
                                right: -20,
                                backgroundColor: (theme) => theme.palette.neutral[100],
                                borderRadius: "50%",
                                [theme.breakpoints.down("md")]: {
                                    top: -25,
                                    right: -20,
                                },
                            }}
                        >
                            <CloseIcon sx={{ fontSize: "12px", fontWeight: "500" }} />
                        </IconButton>
                    </CustomStackFullWidth>
                    <Box textAlign="center" mb={1}>
                        <Typography variant="h6" mb={2}>
                            {t("Add Fund to Loyalty Point")}
                        </Typography>
                        <Typography variant="body2">
                            You will be charged {getAmountWithSign(Math.abs(userData?.pro?.remaining) / (configData?.loyalty_point_exchange_rate ?? 1), false)}
                        </Typography>
                    </Box>
                    <form onSubmit={formik.handleSubmit}>

                        <SimpleBar style={{ maxHeight: "300px" }}>
                            <Box mt={1}>
                                <Typography variant="body1" fontWeight="600" mb={2}>
                                    {t("Payment Methods")}
                                    <Typography
                                        variant="body1"
                                        component="span"
                                        sx={{ fontSize: "12px" }}
                                    >
                                        ({t("Faster & secure way to pay bill")})
                                    </Typography>
                                </Typography>
                                <>
                                    <Stack>
                                        {configData?.active_payment_method_list?.map((item, i) => (
                                            <CustomRadioBox key={item?.gateway}>
                                                <label
                                                    className={value == item.gateway ? "active" : ""}
                                                >
                                                    <input
                                                        type="radio"
                                                        name="payment_method"
                                                        value={item?.gateway}
                                                        onChange={(e) => {
                                                            setValue(e.target.value);
                                                            formik.handleChange(e);
                                                        }}
                                                        style={{ display: "none" }}
                                                    />
                                                    {value == item.gateway ? (
                                                        <CheckCircle />
                                                    ) : (
                                                        <Box
                                                            sx={{
                                                                width: "18px",
                                                                borderRadius: "50%",
                                                                aspectRatio: "1",
                                                                border: `1px solid ${theme.palette.divider}`,
                                                            }}
                                                        />
                                                    )}
                                                    <Stack
                                                        direction="row"
                                                        gap={1}
                                                        sx={{
                                                            img: {
                                                                height: "24px",
                                                                width: "unset",
                                                            },
                                                        }}
                                                    >
                                                        {item?.gateway_image && (
                                                            <CustomImageContainer
                                                                src={item?.gateway_image_full_url}
                                                                width="30px"
                                                                height="30px"
                                                                objectfit="contain"
                                                            />
                                                        )}
                                                        <Typography fontSize="14px">
                                                            {item?.gateway_title}
                                                        </Typography>
                                                    </Stack>
                                                </label>
                                            </CustomRadioBox>
                                        ))}
                                    </Stack>
                                </>
                            </Box>
                        </SimpleBar>
                        <Box mt={4}>
                            <CustomButtonSuccess
                                width="100%"
                                height="50px"
                                type="submit"
                                loading={loading}
                                disabled={!formik.values.payment_method}
                            >
                                {t("Pay Amount")} {getAmountWithSign(Math.abs(userData?.pro?.remaining) / (configData?.loyalty_point_exchange_rate ?? 1), false)}
                            </CustomButtonSuccess>
                        </Box>
                    </form>
                </Box>
            </CustomModal>
        </>
    );
};

export const CustomRadioBox = styled(Box)(({ theme, type }) => ({
    label: {
        display: "flex",
        alignItems: "center",
        gap: "21px",
        cursor: "pointer",
        ".MuiSvgIcon-root": {
            width: "18px",
            height: "18px",
            color: theme.palette.primary.main,
        },
        ">.MuiStack-root": {
            width: "0",
            flexGrow: "1",
        },
        padding: "8px 30px",
        borderRadius: "10px",
        "&.active": {
            background: theme.palette.background.custom3,
        },
    },
}));

export default UpgradeAccount;