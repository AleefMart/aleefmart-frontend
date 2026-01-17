import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import RoomIcon from "@mui/icons-material/Room";
import { Grid, Stack, Typography, useTheme } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { useRouter } from "next/router";
import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { CustomStackFullWidth } from "../../../../styled-components/CustomStyles.style";
import AddressReselectPopover from "./AddressReselectPopover";

const AddressReselect = ({
  location,
  setOpenDrawer,
  variant = "default",
  fullWidth = false,
}) => {
  const theme = useTheme();
  const router = useRouter();
  const [openReselectModal, setOpenReselectModal] = useState(false);
  //const { configData, token } = useSelector((state) => state.configDataSettings);
  const [openPopover, setOpenPopover] = useState(false);
  const [address, setAddress] = useState(null);
  const { t } = useTranslation();
  let token = undefined;
  if (typeof window !== "undefined") {
    token = localStorage.getItem("token");
  }
  useEffect(() => {
    let currentLatLng;
    if (typeof localStorage.getItem("currentLatLng") !== undefined) {
      currentLatLng = JSON.parse(localStorage.getItem("currentLatLng"));
      const location = localStorage.getItem("location");

      // setAddress({
      //   ...currentLatLng,
      //   latitude: currentLatLng?.lat,
      //   longitude: currentLatLng?.lng,
      //   address: location,
      //   address_type: "Selected Address1",
      // });
    }
  }, []);

  useEffect(() => {
    if (address) {
      localStorage.setItem("location", address?.address);
      const values = { lat: address?.lat, lng: address?.lng };
      localStorage.setItem("currentLatLng", JSON.stringify(values));
      if (address.zone_ids && address.zone_ids.length > 0) {
        const value = [address.zone_ids];

        localStorage.setItem("zoneid", JSON.stringify(address.zone_ids));
        toast.success(t("New delivery address selected."));
        handleClosePopover();
        // window.location.reload();
      }
    }
  }, [address]);
  const isPill = variant === "pill";
  const handleClickToLandingPage = () => {
    setOpenPopover(true);
    if (setOpenDrawer) {
      setOpenDrawer(false);
    }
    // if (token) {
    // } else {
    //   toast.error(t("Login required."));
    // }
    //
    // setOpenReselectModal(true);
    // localStorage.removeItem("location");
    // localStorage.removeItem("zoneid");
    // router.push("/");
  };
  const handleModalClose = () => {
    setOpenReselectModal(false);
  };
  const anchorRef = useRef(null);
  const handleClosePopover = () => {
    setOpenPopover(false);
  };
  return (
    <>
      <Grid
        container
        alignItems="center"
        justifyContent="space-between"
        sx={{
          color: (theme) => theme.palette.neutral[1000],
          maxWidth: fullWidth ? "100%" : { xs: "230px", sm: "280px" },
          width: fullWidth ? "100%" : "auto",
          padding: isPill ? { xs: "6px 10px", sm: "8px 12px" } : 0,
          borderRadius: isPill ? "999px" : 0,
          backgroundColor: isPill
            ? alpha(theme.palette.background.paper, 0.9)
            : "transparent",
          border: isPill
            ? `1px solid ${alpha(theme.palette.text.primary, 0.12)}`
            : "none",
          boxShadow: isPill ? "0 10px 24px rgba(0, 0, 0, 0.08)" : "none",
          cursor: "pointer",
          transition:
            "border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease",
          "&:hover": isPill
            ? {
                borderColor: theme.palette.primary.main,
                boxShadow: "0 12px 26px rgba(0, 0, 0, 0.12)",
              }
            : {},
        }}
        ref={anchorRef}
        onClick={handleClickToLandingPage}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            handleClickToLandingPage();
          }
        }}
      >
        <Grid item xs={11} align="left" sx={{ minWidth: 0 }}>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ minWidth: 0 }}>
            <RoomIcon
              sx={{
                fontSize: { xs: "16px", sm: isPill ? "20px" : "18px" },
              }}
              color="primary"
            />
            <Stack spacing={0} sx={{ minWidth: 0 }}>
              {isPill && (
                <Typography
                  variant="caption"
                  sx={{
                    display: { xs: "none", sm: "block" },
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: theme.palette.text.secondary,
                  }}
                >
                  {t("Deliver to")}
                </Typography>
              )}
              <Typography
                fontSize={{ xs: "12px", sm: isPill ? "15px" : "16px" }}
                align="center"
                color={theme.palette.neutral[1000]}
                sx={{
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "-webkit-box",
                  WebkitLineClamp: "1",
                  WebkitBoxOrient: "vertical",
                  textAlign: "left",
                  transition: "all ease 0.5s",
                  wordBreak: "break-all",
                  "&:hover": {
                    color: theme.palette.primary.main,
                  },
                }}
              >
                {location}
              </Typography>
            </Stack>
          </Stack>
        </Grid>
        <Grid item xs={1}>
          <CustomStackFullWidth>
            <KeyboardArrowDownIcon
              sx={{
                fontSize: { xs: "16px", sm: isPill ? "20px" : "20px" },
                color: theme.palette.text.secondary,
              }}
            />
          </CustomStackFullWidth>
        </Grid>
      </Grid>
      <AddressReselectPopover
        anchorEl={anchorRef.current}
        onClose={handleClosePopover}
        open={openPopover}
        t={t}
        address={address}
        setAddress={setAddress}
        token={token}
      />
    </>
  );
};

AddressReselect.propTypes = {};

export default AddressReselect;
