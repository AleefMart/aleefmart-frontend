import {
  Box,
  Button,
  Grid,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import CustomImageContainer from "../CustomImageContainer";
import CustomContainer from "../container";
import heroDelivery from "../../assets/img/hero-delivery.png";

const ManageBusinessSection = ({ handleOrderNow }) => {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
  const { t } = useTranslation();
  const router = useRouter();
  const bannerImage =
    typeof heroDelivery === "string" ? heroDelivery : heroDelivery?.src;

  const handleClick = () => {
    if (handleOrderNow) {
      handleOrderNow();
    } else {
      router.push("/home");
    }
  };

  return (
    <Box
      sx={{
        background: "linear-gradient(135deg, #0f172a 0%, #111827 60%, #0b1220 100%)",
        py: { xs: 5, md: 8 },
      }}
    >
      <CustomContainer>
        <Grid
          container
          spacing={{ xs: 4, md: 6 }}
          alignItems="center"
        >
          <Grid item xs={12} md={6} order={{ xs: 2, md: 1 }}>
            <Stack spacing={2.5}>
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  px: 1.5,
                  py: 0.5,
                  borderRadius: "999px",
                  backgroundColor: "#f56a0d",
                  color: "#ffffff",
                  fontWeight: 700,
                  fontSize: "12px",
                  width: "fit-content",
                }}
              >
                {t("Smart Management")}
              </Box>
              <Typography
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: "28px", md: "38px" },
                  color: "#ffffff",
                }}
              >
                {t("Manage your business")} {" "}
                <Box component="span" sx={{ color: "#f56a0d" }}>
                  {t("Smartly")}
                </Box>
              </Typography>
              <Typography
                sx={{
                  color: "rgba(255,255,255,0.75)",
                  fontSize: { xs: "14px", md: "16px" },
                }}
              >
                {t(
                  "Powerful dashboard and mobile apps to manage your entire business from anywhere, anytime."
                )}
              </Typography>

              <Grid container spacing={2} sx={{ mt: 1 }}>
                {[
                  {
                    icon: TrendingUpIcon,
                    title: t("Real-time Analytics"),
                    subtitle: t("Track performance"),
                  },
                  {
                    icon: GroupsOutlinedIcon,
                    title: t("Customer Insights"),
                    subtitle: t("Know your audience"),
                  },
                ].map((feature) => (
                  <Grid key={feature.title} item xs={12} sm={6}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Box
                        sx={{
                          width: 46,
                          height: 46,
                          borderRadius: "12px",
                          backgroundColor: "rgba(245,106,13,0.18)",
                          color: "#f56a0d",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <feature.icon sx={{ fontSize: 24 }} />
                      </Box>
                      <Box>
                        <Typography
                          sx={{ color: "#ffffff", fontWeight: 700 }}
                        >
                          {feature.title}
                        </Typography>
                        <Typography
                          sx={{ color: "rgba(255,255,255,0.65)", fontSize: "14px" }}
                        >
                          {feature.subtitle}
                        </Typography>
                      </Box>
                    </Stack>
                  </Grid>
                ))}
              </Grid>

              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <Button
                  variant="contained"
                  onClick={handleClick}
                  endIcon={<ArrowRightAltIcon />}
                  sx={{
                    height: 44,
                    borderRadius: "10px",
                    textTransform: "none",
                    fontWeight: 700,
                    backgroundColor: "#f56a0d",
                    color: "#ffffff",
                    boxShadow: "none",
                    "&:hover": {
                      backgroundColor: "#e65f02",
                      boxShadow: "none",
                    },
                  }}
                >
                  {t("Get Started")}
                </Button>
                <Button
                  variant="outlined"
                  onClick={handleClick}
                  sx={{
                    height: 44,
                    borderRadius: "10px",
                    textTransform: "none",
                    fontWeight: 700,
                    borderColor: "rgba(255,255,255,0.4)",
                    color: "#ffffff",
                    "&:hover": {
                      borderColor: "#ffffff",
                      backgroundColor: "rgba(255,255,255,0.08)",
                    },
                  }}
                >
                  {t("Request Demo")}
                </Button>
              </Stack>
            </Stack>
          </Grid>
          <Grid item xs={12} md={6} order={{ xs: 1, md: 2 }}>
            <Box
              sx={{
                position: "relative",
                maxWidth: { xs: "320px", md: "420px" },
                margin: { xs: "0 auto", md: "0 0 0 auto" },
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  inset: "6%",
                  backgroundColor: "#5f3b2a",
                  borderRadius: "24px",
                  transform: "rotate(5deg)",
                  zIndex: 1,
                }}
              />
              <Box
                sx={{
                  position: "relative",
                  borderRadius: "24px",
                  overflow: "hidden",
                  backgroundColor: "#ffffff",
                  padding: "12px",
                  zIndex: 2,
                }}
              >
                <CustomImageContainer
                  src={bannerImage}
                  alt={t("Smart management")}
                  height={isSmall ? "340px" : "520px"}
                  width="100%"
                  objectfit="cover"
                  borderRadius="18px"
                />
              </Box>
            </Box>
          </Grid>
        </Grid>
      </CustomContainer>
    </Box>
  );
};

ManageBusinessSection.propTypes = {};

export default ManageBusinessSection;
