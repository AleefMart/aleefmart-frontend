import React from "react";
import { Box, ButtonBase, Typography, useTheme } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

/**
 * AleefShop's reusable customer feature navigation button.
 * Navigation remains owned by the caller; this component only renders the UI.
 */
const AleefFeatureButton = ({
  icon,
  title,
  description,
  active = false,
  onClick,
  compact = false,
}) => {
  const theme = useTheme();
  const dark = theme.palette.mode === "dark";

  return (
    <ButtonBase
      onClick={onClick}
      focusRipple
      aria-current={active ? "page" : undefined}
      sx={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        gap: compact ? 1.25 : 1.5,
        textAlign: "left",
        p: compact ? "10px 12px" : "13px 15px",
        borderRadius: "14px",
        border: "1px solid",
        borderColor: active
          ? theme.palette.primary.main
          : dark
          ? "rgba(255,255,255,.09)"
          : "rgba(20,45,35,.09)",
        background: active
          ? dark
            ? "rgba(46,125,90,.20)"
            : "rgba(46,125,90,.075)"
          : dark
          ? "rgba(255,255,255,.025)"
          : "#fff",
        boxShadow: active ? "0 5px 18px rgba(27,110,75,.10)" : "none",
        transition: "transform .18s ease, border-color .18s ease, box-shadow .18s ease, background .18s ease",
        "&:hover": {
          transform: "translateY(-1px)",
          borderColor: theme.palette.primary.main,
          background: dark ? "rgba(46,125,90,.14)" : "rgba(46,125,90,.055)",
          boxShadow: "0 7px 20px rgba(20,45,35,.08)",
        },
        "&:focus-visible": {
          outline: "3px solid",
          outlineColor: theme.palette.primary.light,
          outlineOffset: 2,
        },
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          width: compact ? 36 : 42,
          height: compact ? 36 : 42,
          flex: "0 0 auto",
          display: "grid",
          placeItems: "center",
          borderRadius: compact ? "11px" : "13px",
          color: active ? "#fff" : theme.palette.primary.main,
          background: active
            ? theme.palette.primary.main
            : dark
            ? "rgba(46,125,90,.18)"
            : "linear-gradient(145deg, rgba(46,125,90,.13), rgba(46,125,90,.055))",
          "& svg": { fontSize: compact ? 19 : 21 },
        }}
      >
        {icon}
      </Box>
      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Typography
          component="span"
          sx={{
            display: "block",
            fontSize: compact ? "13px" : "14px",
            fontWeight: 700,
            lineHeight: 1.35,
            color: "text.primary",
            textTransform: "capitalize",
          }}
        >
          {title}
        </Typography>
        {!compact && description ? (
          <Typography
            component="span"
            sx={{
              display: "block",
              mt: "3px",
              fontSize: "11px",
              lineHeight: 1.35,
              color: "text.secondary",
            }}
          >
            {description}
          </Typography>
        ) : null}
      </Box>
      <ArrowForwardRoundedIcon
        aria-hidden="true"
        sx={{
          fontSize: 17,
          flex: "0 0 auto",
          color: active ? theme.palette.primary.main : "text.disabled",
          transition: "transform .18s ease",
          ".MuiButtonBase-root:hover &": { transform: "translateX(3px)" },
        }}
      />
    </ButtonBase>
  );
};

export default AleefFeatureButton;
