import React from 'react'
import {
    useMediaQuery,
    useTheme,
} from "@mui/material";
import { CustomStackFullWidth } from "../../styled-components/CustomStyles.style";
import ProTransactionLists from './ProTransactionLists';

const ProTransactionIndex = (props) => {
    const theme = useTheme();
    const isSmall = useMediaQuery(theme.breakpoints.down("md"));

    return (
        <CustomStackFullWidth
            my={{ xs: "1rem", md: "2rem" }}
            alignItems="center"
            justifyContent="space-between"
            sx={{ height: "100%", minHeight: "60vh", alignItems: "center", width: "100%" }}
        >

            {isSmall ? (
                <ProTransactionLists
                />
            ) : (
                <ProTransactionLists
                />
            )}

        </CustomStackFullWidth>
    )
}

export default ProTransactionIndex
