import React, { useTransition } from "react";
import { Stack, Typography, Tooltip } from "@mui/material";
import CoinIcon from "@mui/icons-material/EmojiEmotions";
import { useTranslation } from "react-i18next";

const PointEarnComponent = ({ coin = 0 }) => {
  const { t } = useTranslation();
  return (
    <Tooltip title={t("Reward Points")} placement="top" arrow>
      <Stack
        direction="row"
        alignItems="center"
        spacing={0.3} // Reduced spacing
        mt="5px"
        sx={{
          cursor: "help", // Changes cursor for entire stack
          "&:hover": {
            "& svg": {
              color: "goldenrod",
              transform: "scale(1.1)",
            },
          },
        }}
      >
        <CoinIcon
          sx={{
            color: "gold",
            fontSize: { xs: "12px", md: "16px" },
            marginRight: "2px", // Reduced margin
          }}
        />
        <Typography
          fontSize={{ xs: "10px", md: "12px" }}
          fontWeight="600"
          color="tomato"
          component="h4"
        >
          {coin}
        </Typography>
      </Stack>
    </Tooltip>
  );
};

export default PointEarnComponent;
