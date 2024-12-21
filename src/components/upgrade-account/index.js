import React, { useState } from 'react';
import { useDispatch } from "react-redux";
import { Button, CircularProgress, Box, Typography } from '@mui/material';
import usePostUpgradeAccount from 'api-manage/hooks/react-query/account-upgrade/usePostUpgradeAccount';
import toast from 'react-hot-toast';
import useGetProfile from 'api-manage/hooks/react-query/profile/useGetProfile';
import { setUser } from "../../redux/slices/profileInfo";
import { useRouter } from 'next/router';
import usePostAffiliateRequest from 'api-manage/hooks/react-query/affiliate-program/userPostAffiliateRequest';
import { daDK } from '@mui/x-date-pickers';

const UpgradeAccount = ({ messageShow = true }) => {
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const [message, setMessage] = useState('');
    const { mutate, isLoading } = usePostUpgradeAccount();
    const { mutate: mutatePostAffiliateRequest, isLoading: isAffiliateRequestLoading } = usePostAffiliateRequest();
    const dispatch = useDispatch();

    const userOnSuccessHandler = (res) => {
        dispatch(setUser(res));
    };
    const { data: userData, refetch: profileRefetch } =
        useGetProfile(userOnSuccessHandler);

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
                <Button
                    variant="contained"
                    color="primary"
                    onClick={handleAffiliateRequest}
                    disabled={isAffiliateRequestLoading}
                    sx={{ px: 1, py: 1 }}
                >
                    {isAffiliateRequestLoading ? <CircularProgress size={24} /> : 'Send Affiliate Request'}
                </Button>

                {messageShow ? (

                    <>
                        <Typography variant="body1" sx={{ mt: 2 }}>
                            First you have to send affiliate request to approve for affiliate program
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
            <Button
                variant="contained"
                color="primary"
                onClick={handleUpgradeAccount}
                disabled={isLoading}
                sx={{ px: 1, py: 1 }}
            >
                {isLoading ? <CircularProgress size={24} /> : 'Upgrade Account'}
            </Button>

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
    );
};

export default UpgradeAccount;