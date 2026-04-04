import React, { useEffect, useRef, useState } from 'react'
import AffiliateLinkLists from './AffiliateLinkLists'
/* eslint-disable react-hooks/exhaustive-deps */
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import PaidIcon from "@mui/icons-material/Paid";
import {
    Button,
    Grid,
    Popover,
    Typography,
    alpha,
    useMediaQuery,
    useTheme,
} from "@mui/material";
import { Stack } from "@mui/system";
import { t } from "i18next";
import { useDispatch } from "react-redux";
import { setUser } from "../../redux/slices/profileInfo";
import { CustomStackFullWidth } from "../../styled-components/CustomStyles.style";
import TransactionHistory from "../transaction-history";
import HowToUse from "../wallet/HowToUse";
import TransactionHistoryMobile from "../wallet/TransactionHistoryMobile";
import WalletBoxComponent from "../wallet/WalletBoxComponent";
import useGetProfile from 'api-manage/hooks/react-query/profile/useGetProfile';
import useGetAffiliateLinkList from 'api-manage/hooks/react-query/affiliate-program/useGetAffiliateLinkList';
import GenerateLink from './GenerateLink';
import UpgradeAccount from 'components/upgrade-account';
import LoyaltyModal from '../loyalty-points/loyalty-modal';

const AffiliateProgram = (props) => {

    const { configData } = props;
    const [offset, setOffset] = useState(1);
    const [openModal, setOpenModal] = useState(false);
    const theme = useTheme();
    const isSmall = useMediaQuery(theme.breakpoints.down("md"));
    const dispatch = useDispatch();
    const [openPopover, setOpenPopover] = useState(false);
    const anchorRef = useRef(null);

    const userOnSuccessHandler = (res) => {
        dispatch(setUser(res));
    };
    const { data: userData, refetch: profileRefetch } =
        useGetProfile(userOnSuccessHandler);
    let pageParams = { offset: offset };
    const { data, refetch, isLoading, isFetching } =
        useGetAffiliateLinkList(pageParams);
    useEffect(() => {
        fetchData();
    }, []);
    useEffect(() => {
        refetch();
    }, [offset]);

    const fetchData = async () => {
        await profileRefetch();
        await refetch();
    };

    if (!userData?.pro_activated_at) {

        return (
            <CustomStackFullWidth
                my={{ xs: "1rem", md: "2rem" }}
                alignItems="center"
                justifyContent="center"
                sx={{ height: "100%", alignItems: "center" }}
            >
                <UpgradeAccount userData={userData} profileRefetch={profileRefetch} />
            </CustomStackFullWidth>
        )
    }

    return (
        <CustomStackFullWidth
            my={{ xs: "1rem", md: "2rem" }}
            alignItems="center"
            justifyContent="space-between"
            sx={{ height: "100%", minHeight: "60vh", alignItems: "center" }}
        >
            <Grid
                container
                pl={{ xs: "10px", md: "20px" }}
                pr={{ xs: "10px", md: "20px" }}
                justifyContent="space-between"
            >
                <Grid
                    xs={12}
                    md={4.5}
                    align="left"
                    borderRight={{
                        xs: "none",
                        md: `2px solid ${alpha(theme.palette.neutral[400], 0.3)}`,
                    }}
                >
                    <Stack spacing={{ xs: 2, md: 5 }}>
                        {isSmall && (
                            <Stack direction="row" justifyContent="space-between">
                                <Typography
                                    textTransform="capitalize"
                                    fontWeight="700"
                                    fontSize="16px"
                                >
                                    {t("Affiliate Program")}
                                </Typography>
                                <InfoOutlinedIcon
                                    onClick={() => setOpenPopover(true)}
                                />
                            </Stack>
                        )}
                        <GenerateLink generateByProductId={null} />
                    </Stack>
                </Grid>

                <Grid
                    item
                    xs={12}
                    md={7.5}
                    paddingLeft={{ xs: "0px", sm: "30px", md: "60px" }}
                >
                    {isSmall ? (
                        <AffiliateLinkLists
                            data={data}
                            isLoading={isLoading}
                            page="loyalty"
                            isFetching={isFetching}
                            offset={offset}
                            setOffset={setOffset}
                        />
                    ) : (
                        <AffiliateLinkLists
                            data={data}
                            isLoading={isLoading}
                            page="loyalty"
                            isFetching={isFetching}
                            offset={offset}
                            setOffset={setOffset}
                        />
                    )}
                </Grid>
            </Grid>

            {openModal && (
                <LoyaltyModal
                    configData={configData}
                    theme={theme}
                    t={t}
                    openModal={openModal}
                    handleClose={() => setOpenModal(false)}
                    loyalitydata={userData?.loyalty_point}
                    refetch={refetch}
                    profileRefetch={profileRefetch}
                />
            )}
            <Popover
                disableScrollLock={true}
                anchorEl={anchorRef}
                onClose={() => setOpenPopover(false)}
                anchorOrigin={{
                    vertical: "top",
                    horizontal: "left",
                }}
                transformOrigin={{
                    vertical: "top",
                    horizontal: "left",
                }}
                keepMounted
                open={openPopover}
                PaperProps={{
                    sx: {
                        borderRadius: "0px",
                        top: "244px !important",
                        padding: "20px",
                    },
                }}
                transitionDuration={2}
            >
            </Popover>
        </CustomStackFullWidth>
    )
}

export default AffiliateProgram
