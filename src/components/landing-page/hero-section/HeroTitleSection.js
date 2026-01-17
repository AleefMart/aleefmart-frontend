import { useEffect, useMemo, useState } from "react";
import { CustomStackFullWidth } from "../../../styled-components/CustomStyles.style";

import {
  alpha,
  Box,
  Button,
  Grid,
  Paper,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getCurrentModuleType } from "../../../helper-functions/getCurrentModuleType";
import { getLanguage } from "../../../helper-functions/getLanguage";
import DollarSignHighlighter from "../../DollarSignHighlighter";
import DownArrow from "../assets/DownArrow";
import DownArrowRTL from "../assets/DownArrowRTL";
import HeroLocationForm from "./HeroLocationForm";
import ModuleSelectionRaw from "./module-selection/ModuleSelectionRaw";

const HeroTitleSection = ({ configData, landingPageData, handleOrderNow }) => {
  const theme = useTheme();
  const isXSmall = useMediaQuery(theme.breakpoints.down("sm"));
  const { t } = useTranslation();
  const currentLanguage = getLanguage();
  const [currentLocation, setCurrentLocation] = useState(null);
  const lanDirection = getLanguage() ? getLanguage() : "ltr";
  const { modules } = useSelector((state) => state.configData);
  const showLocation = false;

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentLocation(window.localStorage.getItem("location"));
    }
  }, []);
  const getSearchOrModulesBySelectedModules = () => {
    if (currentLocation) {
      return <ModuleSelectionRaw />;
    } else {
      return (
        <CustomStackFullWidth mt="15px">
          <HeroLocationForm />
        </CustomStackFullWidth>
      );
    }
  };

  const categories = useMemo(() => {
    if (modules?.length) {
      return modules.map((item) => ({
        name: item?.module_name,
        icon: item?.icon_full_url,
        moduleType: item?.module_type,
      }));
    }
    return [];
  }, [modules]);

  return (
    <CustomStackFullWidth spacing={2}>
      <Box
        sx={{
          display: "inline-flex",
          alignItems: "center",
          px: 1.4,
          py: 0.45,
          backgroundColor: "#ffe9d5",
          color: "#f56a0d",
          borderRadius: "999px",
          fontWeight: 700,
          fontSize: "12px",
          letterSpacing: "0.2px",
        }}
      >
        Your Complete eCommerce Solution
      </Box>
      <CustomStackFullWidth spacing={0.6}>
        <Typography
          sx={{
            color: "#111827",
            fontSize: isXSmall ? "34px" : "50px",
            lineHeight: isXSmall ? "40px" : "58px",
            fontWeight: 800,
          }}
          component="h1"
        >
          <DollarSignHighlighter
            theme={theme}
            text={
              landingPageData?.header_title ||
              t("Exclusive collection for everyone")
            }
          />
        </Typography>
        <Typography
          sx={{
            color: "#f56a0d",
            fontSize: isXSmall ? "34px" : "50px",
            lineHeight: isXSmall ? "40px" : "58px",
            fontWeight: 800,
          }}
          component="h2"
        >
          <DollarSignHighlighter
            theme={theme}
            text={
              landingPageData?.header_sub_title ||
              t("Get your desired products easily around the world")
            }
          />
        </Typography>
      </CustomStackFullWidth>
      <CustomStackFullWidth
        flexDirection="row"
        spacing={2}
        justifyContent="space-between"
        mt="10px"
        sx={{ position: "relative" }}
      >
        <Typography
          sx={{
            fontSize: { xs: "16px", md: "18px" },
            color: "#4b5563",
            maxWidth: "640px",
          }}
          fontWeight="500"
        >
          <DollarSignHighlighter
            theme={theme}
            text={
              landingPageData?.header_tag_line ||
              t("Groceries, food, pharmacy, and more delivered fast.")
            }
          />
        </Typography>
        {!getCurrentModuleType() && !isXSmall && (
          <Stack sx={{}}>
            {lanDirection === "rtl" ? <DownArrowRTL /> : <DownArrow />}
          </Stack>
        )}
      </CustomStackFullWidth>

      {categories.length > 0 && (
        <Grid
          container
          spacing={1.5}
          sx={{ mt: isXSmall ? 1 : 2 }}
          columns={{ xs: 6, sm: 9 }}
        >
          {categories.map((item, idx) => (
            <Grid key={`${item.moduleType || item.name}-${idx}`} item xs={2}>
              <Paper
                elevation={0}
                sx={{
                  height: "92px",
                  borderRadius: "14px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 1,
                  border: "1px solid",
                  borderColor: alpha(theme.palette.neutral[300], 0.6),
                  backgroundColor: "#ffffff",
                }}
              >
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: "10px",
                    backgroundColor: alpha(theme.palette.primary.main, 0.08),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  }}
                >
                  {item.icon ? (
                    <img
                      src={item.icon}
                      alt={item.name}
                      style={{ width: "24px", height: "24px", objectFit: "contain" }}
                    />
                  ) : (
                    <Box
                      sx={{
                        width: 16,
                        height: 16,
                        borderRadius: "50%",
                        backgroundColor: alpha(theme.palette.primary.main, 0.5),
                      }}
                    />
                  )}
                </Box>
                <Typography
                  variant="body2"
                  sx={{ color: theme.palette.neutral[800], textAlign: "center" }}
                >
                  {item.name}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      )}

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        alignItems={{ xs: "stretch", sm: "center" }}
        mt={isXSmall ? 2 : 3}
      >
        <Button
          variant="contained"
          color="primary"
          onClick={handleOrderNow}
          sx={{
            minWidth: 190,
            height: 46,
            borderRadius: "8px",
            backgroundColor: "#f56a0d",
            boxShadow: "0 12px 30px rgba(245, 106, 13, 0.35)",
            fontWeight: 700,
            textTransform: "none",
            "&:hover": {
              backgroundColor: "#e65f02",
            },
          }}
          endIcon={<ArrowRightAltIcon />}
        >
          Start Your Business
        </Button>
        <Button
          variant="outlined"
          onClick={handleOrderNow}
          sx={{
            minWidth: 180,
            height: 46,
            borderRadius: "8px",
            textTransform: "none",
            borderColor: alpha(theme.palette.neutral[500], 0.5),
            color: theme.palette.neutral[800],
            fontWeight: 700,
            backgroundColor: "#ffffff",
            "&:hover": {
              borderColor: alpha(theme.palette.primary.main, 0.6),
              backgroundColor: alpha(theme.palette.primary.main, 0.05),
            },
          }}
          startIcon={<PlayArrowIcon />}
        >
          Watch Demo
        </Button>
      </Stack>

      {showLocation && (
        <CustomStackFullWidth
          sx={{
            marginTop: isXSmall ? "12px" : "22px",
            borderRadius: "16px",
            boxShadow: "0 8px 20px rgba(16, 24, 40, 0.06)",
            backgroundColor: "#ffffff",
            padding: isXSmall ? "12px" : "18px",
          }}
        >
          {getSearchOrModulesBySelectedModules()}
        </CustomStackFullWidth>
      )}
    </CustomStackFullWidth>
  );
};

export default HeroTitleSection;
