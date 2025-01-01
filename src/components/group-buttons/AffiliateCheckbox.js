import React from "react";
import { Stack, styled } from "@mui/system";
import {
    Checkbox,
    FormControlLabel,
    useTheme,
} from "@mui/material";
import { useTranslation } from "react-i18next";

export const StyleCheckBox = styled(({ checkedColor, ...other }) => (
    <Checkbox {...other} />
))(({ checkedColor, module, theme }) => ({
    "& .MuiIconButton-label": {
        color: checkedColor, // Change this to the desired checked color
    },
    "&.Mui-checked": {
        color:
            module === "food" ? theme.palette.moduleTheme.food : theme.palette.mian, // Change this to the desired checked color
        "& .MuiIconButton-label": {
            color: theme.palette.neutral[100], // Change this to the desired color of the checkmark icon
        },
    },
}));
const AffiliateCheckbox = (props) => {
    const { data, selected, handleSelection, setCheckState, checkState } = props;

    const { t } = useTranslation();
    const handleChange = (event) => {
        setCheckState({
            ...checkState,
            [event.target.name]: event.target.checked,
        });
    };
    const getModule = () => {
        return JSON.parse(window.localStorage.getItem("module"));
    };
    return (
        <Stack direction="row" alignItems="center" spacing={2} width="100%">
            <FormControlLabel
                control={
                    <StyleCheckBox
                        module={getModule()?.module_type}
                        checked={checkState?.is_affiliate}
                        onChange={handleChange}
                        name="is_affiliate"
                    />
                }
                label={t("Show Affiliate Item")}
            />
        </Stack>
    );
};

AffiliateCheckbox.propTypes = {};

export default AffiliateCheckbox;
