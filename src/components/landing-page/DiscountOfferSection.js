import { Box, Button, Grid, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import CustomImageContainer from "../CustomImageContainer";
import CustomContainer from "../container";
import saleImage from "../../assets/img/sale.jpg";

const DiscountOfferSection = ({ handleOrderNow }) => {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
  const { t } = useTranslation();
  const router = useRouter();
  const bannerImage =
    typeof saleImage === "string" ? saleImage : saleImage?.src;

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
        background: "linear-gradient(180deg, #ecfdf5 0%, #f6fffb 100%)",
        py: { xs: 4, md: 6 },
      }}
    >
      <CustomContainer>
        <Box
          sx={{
            backgroundColor: "#ffffff",
            borderRadius: { xs: "18px", md: "22px" },
            border: "1px solid rgba(15, 23, 42, 0.08)",
            overflow: "hidden",
          }}
        >
          <Grid container alignItems="stretch">
            <Grid item xs={12} md={6}>
              <Stack
                spacing={2}
                sx={{
                  p: { xs: 3, md: 5 },
                  height: "100%",
                  justifyContent: "center",
                }}
              >
                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    px: 1.5,
                    py: 0.5,
                    borderRadius: "999px",
                    backgroundColor: "#d1fae5",
                    color: "#059669",
                    fontWeight: 700,
                    fontSize: "12px",
                    width: "fit-content",
                  }}
                >
                  {t("Limited Time Offer")}
                </Box>
                <Typography
                  sx={{
                    fontWeight: 800,
                    fontSize: isSmall ? "26px" : "32px",
                    color: "#059669",
                    letterSpacing: "-0.5px",
                  }}
                >
                  {t("DISCOUNT UPTO 20%")}
                </Typography>
                <Typography
                  sx={{
                    fontSize: isSmall ? "14px" : "16px",
                    color: theme.palette.neutral[700],
                  }}
                >
                  {t("For Grocery, Sweets & Cake Products")}
                </Typography>
                <Button
                  variant="contained"
                  onClick={handleClick}
                  endIcon={<ArrowRightAltIcon />}
                  sx={{
                    mt: 1,
                    height: 42,
                    borderRadius: "10px",
                    textTransform: "none",
                    fontWeight: 700,
                    backgroundColor: "#059669",
                    color: "#ffffff",
                    boxShadow: "none",
                    width: { xs: "fit-content", sm: "fit-content" },
                    "&:hover": {
                      backgroundColor: "#047857",
                      boxShadow: "none",
                    },
                  }}
                >
                  {t("Shop Now")}
                </Button>
              </Stack>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  height: { xs: "220px", sm: "260px", md: "100%" },
                  minHeight: { md: "300px" },
                  backgroundColor: "#e5e7eb",
                }}
              >
                <CustomImageContainer
                  src={bannerImage}
                  alt={t("Discount offer")}
                  height="100%"
                  width="100%"
                  objectfit="cover"
                />
              </Box>
            </Grid>
          </Grid>
        </Box>
      </CustomContainer>
    </Box>
  );
};

DiscountOfferSection.propTypes = {};

export default DiscountOfferSection;
