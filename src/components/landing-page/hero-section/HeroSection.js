import {
  Box,
  Grid,
  NoSsr,
  alpha,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Stack } from "@mui/system";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  CustomBoxFullWidth,
  CustomStackFullWidth,
} from "styled-components/CustomStyles.style";
import { Typography } from "@mui/material";
import heroDelivery from "../../../assets/img/hero-delivery.png";
import userAppImage from "../../../assets/img/aleefmart-user-app.png";
import CustomImageContainer from "../../CustomImageContainer";
import CustomContainer from "../../container";
import HeroLocationForm from "./HeroLocationForm";
import HeroTitleSection from "./HeroTitleSection";
import HeroBgSvg from "components/landing-page/HeroBgSvg";

const DynamicModuleSelection = dynamic(() =>
  import("./module-selection/ModuleSelectionRaw")
);

const useAnimatedCount = ({
  initial,
  minStep,
  maxStep,
  intervalMs,
  durationMs,
}) => {
  const [value, setValue] = useState(initial);
  const valueRef = useRef(initial);
  const rafRef = useRef(null);

  useEffect(() => {
    valueRef.current = value;
  }, [value]);

  useEffect(() => {
    const getNextStep = () =>
      Math.floor(Math.random() * (maxStep - minStep + 1)) + minStep;

    const animateTo = (target) => {
      const startValue = valueRef.current;
      const startTime = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - startTime) / durationMs, 1);
        const nextValue = Math.round(
          startValue + (target - startValue) * progress
        );
        setValue(nextValue);
        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          valueRef.current = target;
        }
      };

      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    const intervalId = setInterval(() => {
      const nextValue = valueRef.current + getNextStep();
      animateTo(nextValue);
    }, intervalMs);

    return () => {
      clearInterval(intervalId);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [durationMs, intervalMs, maxStep, minStep]);

  return value;
};

const HeroSection = ({ configData, landingPageData, handleOrderNow }) => {
  const theme = useTheme();
  const isXSmall = useMediaQuery(theme.breakpoints.down("sm"));
  const isSmall = useMediaQuery(theme.breakpoints.down("md"));
  const { t } = useTranslation();
  const numberFormatter = useMemo(
    () => new Intl.NumberFormat("en-US"),
    []
  );
  const [currentLocation, setCurrentLocation] = useState(null);
  const showLocation = false;
  const heroImages = [heroDelivery, userAppImage].filter(Boolean);
  const [currentSlide, setCurrentSlide] = useState(0);
  const activeUsers = useAnimatedCount({
    initial: 50120,
    minStep: 6,
    maxStep: 24,
    intervalMs: 2200,
    durationMs: 850,
  });
  const partnerStores = useAnimatedCount({
    initial: 1020,
    minStep: 1,
    maxStep: 5,
    intervalMs: 3200,
    durationMs: 850,
  });
  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentLocation(window.localStorage.getItem("location"));
    }
  }, []);
  useEffect(() => {
    if (heroImages.length < 2) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  const calculateTopMargin = () => {
    if (currentLocation) {
      return {
        xs: "4rem",
        sm: "5rem",
        md: "7rem",
      };
    } else {
      return {
        xs: "4rem",
        sm: "5rem",
        md: "5rem",
      };
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        background: "linear-gradient(135deg, #fff7f0 0%, #fffdf9 40%, #ffffff 70%)",
        pt: { xs: "3rem", md: "4rem" },
        pb: { xs: "2rem", md: "3rem" },
      }}
    >
      <CustomContainer>
        <CustomBoxFullWidth
          sx={{
            marginTop: 0,
            borderRadius: 0,
            position: "relative",
            overflow: "visible",
            padding: 0,
            ".shape img": {
              transition: "all ease-in 1s",
            },
          }}
        >
          <Grid container spacing={{ xs: 3, md: 5 }} alignItems="center">
            <Grid
              item
              xs={12}
              md={7}
              sx={{ padding: { xs: "0rem", sm: "0.5rem", md: "0.75rem" } }}
            >
              <NoSsr>
                <HeroTitleSection
                  configData={configData}
                  landingPageData={landingPageData}
                  handleOrderNow={handleOrderNow}
                />
              </NoSsr>
            </Grid>
            <Grid item xs={12} md={5} align="center">
              <CustomStackFullWidth
                height="100%"
                alignItems="center"
                justifyContent="center"
                position="relative"
                paddingTop={{ xs: "2.5rem", md: "3rem" }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    top: { xs: "12px", sm: "18px" },
                    bottom: { xs: "-16px", sm: "-24px" },
                    left: "50%",
                    transform: "translateX(-50%) rotate(2deg)",
                    width: { xs: "82%", sm: "82%" },
                    backgroundColor: "#ffd8a6",
                    borderRadius: "32px",
                    zIndex: 1,
                    filter: "blur(0.5px)",
                  }}
                />
                <Box
                  sx={{
                    position: "relative",
                    height: { xs: "320px", sm: "480px" },
                    width: { xs: "230px", sm: "380px" },
                    borderRadius: "24px",
                    zIndex: 2,
                    backgroundColor: "#ffffff",
                    padding: { xs: "12px", sm: "18px" },
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid rgba(0,0,0,0.04)",
                    boxShadow: "0 14px 28px rgba(0,0,0,0.06)",
                  }}
                >
                  <Stack
                    width="100%"
                    height="100%"
                    sx={{
                      position: "relative",
                      overflow: "hidden",
                      borderRadius: "18px",
                      backgroundColor: "#f7f7f7",
                    }}
                  >
                    {heroImages.map((img, idx) => (
                      <Box
                        key={`${img}-${idx}`}
                        sx={{
                          position: "absolute",
                          inset: 0,
                          opacity: idx === currentSlide ? 1 : 0,
                          transition: "opacity 0.6s ease",
                          borderRadius: "18px",
                          overflow: "hidden",
                        }}
                      >
                        <CustomImageContainer
                          src={img.src}
                          alt={t("hero")}
                          height="100%"
                          width="100%"
                          objectFit="cover"
                          borderRadius="18px"
                        />
                      </Box>
                    ))}
                  </Stack>
                </Box>
              </CustomStackFullWidth>
            </Grid>
          </Grid>
        </CustomBoxFullWidth>
        {isXSmall && showLocation && (
          <>
            {currentLocation ? (
              <DynamicModuleSelection isSmall />
            ) : (
              <CustomStackFullWidth mt="10px">
                <HeroLocationForm />
              </CustomStackFullWidth>
            )}
          </>
        )}
      </CustomContainer>
      <Box
        sx={{
          width: "100%",
          backgroundColor: "#ffffff",
          mt: { xs: 3, md: 5 },
          borderRadius: "0",
          py: { xs: 2.5, md: 3.5 },
          borderTop: "1px solid rgba(0,0,0,0.05)",
        }}
      >
        <CustomContainer>
          <Grid
            container
            spacing={{ xs: 2, sm: 3, md: 4 }}
            justifyContent="center"
            alignItems="center"
          >
            {[
              {
                key: "active-users",
                value: `${numberFormatter.format(activeUsers)}+`,
                label: "Active Users",
              },
              {
                key: "partner-stores",
                value: `${numberFormatter.format(partnerStores)}+`,
                label: "Partner Stores",
              },
              { key: "orders", value: "100K+", label: "Orders Delivered" },
              { key: "rating", value: "4.8★", label: "User Rating" },
            ].map((stat) => (
              <Grid key={stat.key} item xs={6} sm={3}>
                <CustomStackFullWidth alignItems="center" spacing={0.5}>
                  <Typography
                    sx={{
                      color: "#f56a0d",
                      fontWeight: 800,
                      fontSize: { xs: "20px", md: "24px" },
                      minWidth: { xs: "88px", md: "110px" },
                      textAlign: "center",
                    }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography
                    sx={{
                      color: alpha(theme.palette.neutral[800], 0.9),
                      fontWeight: 600,
                      fontSize: { xs: "12px", md: "14px" },
                    }}
                  >
                    {stat.label}
                  </Typography>
                </CustomStackFullWidth>
              </Grid>
            ))}
          </Grid>
        </CustomContainer>
      </Box>
    </Box>
  );
};

export default HeroSection;
