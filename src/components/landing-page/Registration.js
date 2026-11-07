import {
  Box,
  Button,
  Grid,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { setAllData } from "redux/slices/storeRegistrationData";
import DollarSignHighlighter from "../DollarSignHighlighter";
import CustomContainer from "../container";

const Registration = ({ data }) => {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
  const { t } = useTranslation();
  const router = useRouter();
  const dispatch = useDispatch();
  const highlightTheme = { palette: { primary: { main: "#f56a0d" } } };
  const resolveStatus = (status) => {
    if (status === undefined || status === null) {
      return true;
    }
    if (typeof status === "string") {
      const normalized = status.trim().toLowerCase();
      if (["1", "true", "yes"].includes(normalized)) {
        return true;
      }
      if (["0", "false", "no"].includes(normalized)) {
        return false;
      }
    }
    return Boolean(status);
  };

  const titleText =
    data?.earning_title || t("Let's Start Earning with $Aleefshop$");
  const subtitleText =
    data?.earning_sub_title ||
    t("Join thousands of sellers and delivery partners growing their business");

  const cards = [
    {
      key: "seller",
      enabled: resolveStatus(data?.earning_seller_status),
      title: data?.earning_seller_title || t("Become a Seller"),
      subtitle:
        data?.earning_seller_sub_title ||
        t(
          "Register as seller and grow your business by reaching thousands of customers in your area."
        ),
      buttonText: data?.earning_seller_button_name || t("Register Now"),
      badge: t("Top Rated"),
      accent: "#f56a0d",
      accentLight: "#ffe9d5",
      icon: StorefrontOutlinedIcon,
      points: [
        t("Easy onboarding process"),
        t("No commission for first month"),
        t("24/7 seller support"),
      ],
      link: "store-registration",
    },
    {
      key: "delivery",
      enabled: resolveStatus(data?.earning_dm_status),
      title: data?.earning_dm_title || t("Become a Delivery Man"),
      subtitle:
        data?.earning_dm_sub_title ||
        t(
          "Earn extra income by delivering orders in your free time with flexible working hours."
        ),
      buttonText: data?.earning_dm_button_name || t("Join Now"),
      badge: t("Flexible"),
      accent: "#2563eb",
      accentLight: "#e7f0ff",
      icon: LocalShippingOutlinedIcon,
      points: [
        t("Flexible working hours"),
        t("Competitive earnings"),
        t("Weekly payouts"),
      ],
      link: "deliveryman-registration",
    },
  ];

  const handleRedirect = (link) => {
    dispatch(setAllData(null));
    router.push({
      pathname: link,
      query: { active: "active" },
    });
  };

  const visibleCards = cards.filter((card) => card.enabled);
  if (visibleCards.length === 0) {
    return null;
  }

  return (
    <Box sx={{ backgroundColor: "#ffffff", py: { xs: 4, md: 6 } }}>
      <CustomContainer>
        <Stack alignItems="center" spacing={2} textAlign="center">
          <Typography
            variant={isSmall ? "h5" : "h4"}
            sx={{ fontWeight: 800, color: "#111827" }}
          >
            <DollarSignHighlighter
              theme={highlightTheme}
              text={titleText}
            />
          </Typography>
          <Typography
            sx={{
              maxWidth: "720px",
              color: "#6b7280",
              fontSize: { xs: "14px", md: "18px" },
            }}
          >
            <DollarSignHighlighter theme={theme} text={subtitleText} />
          </Typography>
        </Stack>

        <Grid container spacing={3} sx={{ mt: { xs: 3, md: 4 } }}>
          {visibleCards.map((card) => {
            const Icon = card.icon;
            return (
              <Grid key={card.key} item xs={12} md={6}>
                <Box
                  sx={{
                    border: "1px solid #e5e7eb",
                    borderRadius: "18px",
                    padding: { xs: "20px", md: "28px" },
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    gap: { xs: 2, md: 2.5 },
                    backgroundColor: "#ffffff",
                  }}
                >
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: "16px",
                        backgroundColor: card.accent,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#ffffff",
                      }}
                    >
                      <Icon sx={{ fontSize: 28 }} />
                    </Box>
                    <Box
                      sx={{
                        backgroundColor: card.accentLight,
                        color: card.accent,
                        fontWeight: 700,
                        fontSize: "12px",
                        px: 1.4,
                        py: 0.4,
                        borderRadius: "999px",
                      }}
                    >
                      {card.badge}
                    </Box>
                  </Stack>

                  <Box>
                    <Typography
                      sx={{
                        fontWeight: 800,
                        fontSize: { xs: "20px", md: "24px" },
                        color: "#111827",
                      }}
                    >
                      <DollarSignHighlighter
                        theme={highlightTheme}
                        text={card.title}
                      />
                    </Typography>
                    <Typography
                      sx={{
                        color: "#4b5563",
                        mt: 1,
                        fontSize: { xs: "14px", md: "16px" },
                        lineHeight: 1.6,
                      }}
                    >
                      <DollarSignHighlighter theme={theme} text={card.subtitle} />
                    </Typography>
                  </Box>

                  <Stack spacing={1.2} sx={{ mt: 0.5 }}>
                    {card.points.map((point) => (
                      <Stack
                        key={point}
                        direction="row"
                        spacing={1}
                        alignItems="center"
                      >
                        <CheckCircleOutlineIcon
                          sx={{ color: card.accent, fontSize: 20 }}
                        />
                        <Typography sx={{ color: "#374151" }}>
                          {point}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>

                  <Button
                    variant="contained"
                    onClick={() => handleRedirect(card.link)}
                    endIcon={<ArrowRightAltIcon />}
                    sx={{
                      mt: "auto",
                      height: 46,
                      borderRadius: "10px",
                      textTransform: "none",
                      fontWeight: 700,
                      backgroundColor: card.accent,
                      color: "#ffffff",
                      boxShadow: "none",
                      "&:hover": {
                        backgroundColor: card.accent,
                        opacity: 0.92,
                        boxShadow: "none",
                      },
                    }}
                  >
                    {card.buttonText}
                  </Button>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </CustomContainer>
    </Box>
  );
};

Registration.propTypes = {};

export default Registration;
