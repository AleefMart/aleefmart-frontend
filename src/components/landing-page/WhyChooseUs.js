import {
  alpha,
  Box,
  Button,
  Grid,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import CustomContainer from "../container";
import DollarSignHighlighter from "../DollarSignHighlighter";

const WhyChooseUs = ({ landingPageData, handleOrderNow }) => {
  const theme = useTheme();
  const { t } = useTranslation();
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
  const router = useRouter();

  const title = landingPageData?.company_title || t("Aleefshop");
  const subTitle =
    landingPageData?.company_sub_title ||
    t("is the Delivery Service Near You");
  const description =
    landingPageData?.company_description ||
    t(
      "Available in your area delivering in just 30 minutes. Get real-time tracking and multiple order support for all your daily needs."
    );
  const buttonText =
    landingPageData?.company_button_name || t("Order Now");

  const features = [
    {
      title: t("Real-time Tracking"),
      description: t("Track your orders in real-time with GPS integration"),
      icon: LocationOnOutlinedIcon,
      color: "#2F6FED",
      bg: "#E9F0FF",
    },
    {
      title: t("Fast Delivery"),
      description: t("Get your orders delivered within 30 minutes"),
      icon: AccessTimeOutlinedIcon,
      color: "#F56A0D",
      bg: "#FFF1E5",
    },
    {
      title: t("Secure Payment"),
      description: t("Multiple payment options with secure checkout"),
      icon: SecurityOutlinedIcon,
      color: "#12B76A",
      bg: "#E9FBEF",
    },
  ];

  const handleButtonClick = () => {
    if (handleOrderNow) {
      handleOrderNow();
    } else {
      router.push("/home");
    }
  };

  return (
    <Box sx={{ backgroundColor: "#ffffff", py: { xs: 4, md: 6 } }}>
      <CustomContainer>
        <Stack alignItems="center" spacing={2} textAlign="center">
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              px: 1.5,
              py: 0.4,
              borderRadius: "999px",
              backgroundColor: "#ffe9d5",
              color: "#f56a0d",
              fontWeight: 700,
              fontSize: "12px",
              letterSpacing: "0.2px",
            }}
          >
            {t("Why Choose Us")}
          </Box>
          <Typography
            variant={isSmall ? "h5" : "h4"}
            sx={{ fontWeight: 800, color: "#111827" }}
          >
            <Box component="span" sx={{ color: "#f56a0d" }}>
              <DollarSignHighlighter theme={theme} text={title} />
            </Box>
            {subTitle && (
              <Box component="span">
                {" "}
                <DollarSignHighlighter theme={theme} text={subTitle} />
              </Box>
            )}
          </Typography>
          <Typography
            sx={{
              maxWidth: "720px",
              color: alpha(theme.palette.neutral[700], 0.9),
              fontSize: { xs: "15px", md: "18px" },
            }}
          >
            <DollarSignHighlighter theme={theme} text={description} />
          </Typography>
        </Stack>
        <Grid container spacing={3} sx={{ mt: { xs: 2, md: 4 } }}>
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <Grid key={idx} item xs={12} md={4}>
                <Box
                  sx={{
                    backgroundColor: "#ffffff",
                    borderRadius: "18px",
                    padding: { xs: "20px", md: "28px" },
                    border: "1px solid rgba(15, 23, 42, 0.06)",
                    boxShadow: "0 12px 24px rgba(16, 24, 40, 0.08)",
                    height: "100%",
                  }}
                >
                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      borderRadius: "16px",
                      backgroundColor: feature.bg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: feature.color,
                      mb: 2,
                    }}
                  >
                    <Icon />
                  </Box>
                  <Typography
                    sx={{ fontWeight: 700, fontSize: "18px", mb: 1 }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography
                    sx={{ color: alpha(theme.palette.neutral[700], 0.9) }}
                  >
                    {feature.description}
                  </Typography>
                </Box>
              </Grid>
            );
          })}
        </Grid>
        <Stack alignItems="center" sx={{ mt: { xs: 3, md: 4 } }}>
          <Button
            variant="contained"
            onClick={handleButtonClick}
            sx={{
              backgroundColor: "#f56a0d",
              color: "#ffffff",
              borderRadius: "8px",
              height: "44px",
              px: 3,
              textTransform: "none",
              fontWeight: 700,
              "&:hover": { backgroundColor: "#e65f02" },
            }}
            endIcon={<ArrowRightAltIcon />}
          >
            {buttonText}
          </Button>
        </Stack>
      </CustomContainer>
    </Box>
  );
};

export default WhyChooseUs;
