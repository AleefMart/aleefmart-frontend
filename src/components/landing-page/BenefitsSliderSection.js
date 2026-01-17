import {
  Box,
  Stack,
  Typography,
  alpha,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useMemo } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import { useTranslation } from "react-i18next";
import CustomContainer from "../container";
import { SliderCustom } from "styled-components/CustomStyles.style";
import StarsRoundedIcon from "@mui/icons-material/StarsRounded";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import GroupAddIcon from "@mui/icons-material/GroupAdd";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import SellOutlinedIcon from "@mui/icons-material/SellOutlined";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import CakeOutlinedIcon from "@mui/icons-material/CakeOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";

const sliderSettings = {
  dots: false,
  arrows: false,
  infinite: true,
  speed: 600,
  autoplay: true,
  autoplaySpeed: 4200,
  pauseOnHover: true,
  slidesToShow: 4,
  slidesToScroll: 1,
  responsive: [
    { breakpoint: 1400, settings: { slidesToShow: 3.5 } },
    { breakpoint: 1100, settings: { slidesToShow: 3 } },
    { breakpoint: 900, settings: { slidesToShow: 2.4 } },
    { breakpoint: 600, settings: { slidesToShow: 1.6 } },
    { breakpoint: 420, settings: { slidesToShow: 1.2 } },
  ],
};

const BenefitsSliderSection = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));

  const benefits = useMemo(
    () => [
      {
        title: t("Multi-Reward Stacking"),
        description: t("Combine cashback, coupons, and points in one order."),
        icon: LayersOutlinedIcon,
        accent: "#f56a0d",
      },
      {
        title: t("Loyalty Points"),
        description: t("Earn points on every order and redeem anytime."),
        icon: StarsRoundedIcon,
        accent: "#f97316",
      },
      {
        title: t("Wallet Cashback"),
        description: t("Instant cashback credited to your wallet."),
        icon: AccountBalanceWalletIcon,
        accent: "#059669",
      },
      {
        title: t("Referral Bonuses"),
        description: t("Invite friends and both earn rewards."),
        icon: GroupAddIcon,
        accent: "#2563eb",
      },
      {
        title: t("Weekly Streaks"),
        description: t("Order regularly to unlock bonus points."),
        icon: LocalFireDepartmentIcon,
        accent: "#ef4444",
      },
      {
        title: t("Member-Only Deals"),
        description: t("Exclusive prices for members."),
        icon: SellOutlinedIcon,
        accent: "#0f766e",
      },
      {
        title: t("Priority Support"),
        description: t("Faster help when you need it most."),
        icon: SupportAgentIcon,
        accent: "#2563eb",
      },
      {
        title: t("Birthday Treats"),
        description: t("Special coupons on your day."),
        icon: CakeOutlinedIcon,
        accent: "#e11d48",
      },
    ],
    [t]
  );

  return (
    <Box
      sx={{
        py: { xs: 4, md: 6 },
        backgroundImage:
          "radial-gradient(circle at 10% 20%, rgba(245, 106, 13, 0.12) 0%, rgba(255, 255, 255, 0) 45%), radial-gradient(circle at 90% 10%, rgba(5, 150, 105, 0.12) 0%, rgba(255, 255, 255, 0) 40%), linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)",
      }}
    >
      <CustomContainer>
        <Stack spacing={1} textAlign="center">
          <Typography
            sx={{
              fontWeight: 800,
              color: "#111827",
              fontSize: isSmall ? "24px" : "30px",
            }}
          >
            {t("Rewards That Add Up")}
          </Typography>
          <Typography
            sx={{
              color: alpha(theme.palette.neutral[700], 0.9),
              fontSize: { xs: "14px", md: "16px" },
            }}
          >
            {t("More ways to save, earn, and unlock perks with every order.")}
          </Typography>
        </Stack>
        <Box sx={{ mt: { xs: 2, md: 3 } }}>
          <SliderCustom
            padding="12px"
            sx={{
              "& .slick-track": { display: "flex" },
              "& .slick-slide": { height: "inherit" },
              "& .slick-slide > div": { height: "100%" },
            }}
          >
            <Slider {...sliderSettings}>
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <Box
                    key={`${benefit.title}-${index}`}
                    sx={{
                      height: "100%",
                      minHeight: { xs: 190, sm: 210, md: 230 },
                      borderRadius: "18px",
                      border: "1px solid",
                      borderColor: alpha(benefit.accent, 0.25),
                      background: `linear-gradient(135deg, ${alpha(
                        benefit.accent,
                        0.08
                      )} 0%, #ffffff 60%)`,
                      boxShadow: "0 16px 32px rgba(15, 23, 42, 0.08)",
                      transition: "transform 0.25s ease, box-shadow 0.25s ease",
                      "&:hover": {
                        transform: "translateY(-6px)",
                        boxShadow: "0 20px 36px rgba(15, 23, 42, 0.12)",
                      },
                    }}
                  >
                    <Stack
                      spacing={1.4}
                      sx={{ p: { xs: 2, md: 2.5 }, height: "100%" }}
                    >
                      <Box
                        sx={{
                          width: 52,
                          height: 52,
                          borderRadius: "14px",
                          backgroundColor: alpha(benefit.accent, 0.15),
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: benefit.accent,
                        }}
                      >
                        <Icon sx={{ fontSize: 28 }} />
                      </Box>
                      <Stack spacing={0.6} sx={{ flex: 1 }}>
                        <Typography
                          sx={{
                            fontWeight: 700,
                            color: "#0f172a",
                            fontSize: "17px",
                          }}
                        >
                          {benefit.title}
                        </Typography>
                        <Typography
                          sx={{
                            color: theme.palette.neutral[600],
                            fontSize: "14px",
                            lineHeight: 1.6,
                          }}
                        >
                          {benefit.description}
                        </Typography>
                      </Stack>
                      <Typography
                        sx={{
                          fontSize: "12px",
                          fontWeight: 700,
                          color: benefit.accent,
                          textTransform: "uppercase",
                          letterSpacing: "0.8px",
                        }}
                      >
                        {t("Earn more")}
                      </Typography>
                    </Stack>
                  </Box>
                );
              })}
            </Slider>
          </SliderCustom>
        </Box>
      </CustomContainer>
    </Box>
  );
};

BenefitsSliderSection.propTypes = {};

export default BenefitsSliderSection;
