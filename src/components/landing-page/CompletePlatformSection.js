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
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import CustomImageContainer from "../CustomImageContainer";
import CustomContainer from "../container";
import groceryDeliveryImage from "../../assets/img/delivery.jpg";
import pharmacyDeliveryImage from "../../assets/img/pharmacy.jpg";

const CompletePlatformSection = ({ handleOrderNow }) => {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
  const { t } = useTranslation();
  const router = useRouter();
  const groceryImage =
    typeof groceryDeliveryImage === "string"
      ? groceryDeliveryImage
      : groceryDeliveryImage?.src;
  const pharmacyImage =
    typeof pharmacyDeliveryImage === "string"
      ? pharmacyDeliveryImage
      : pharmacyDeliveryImage?.src;

  const cards = [
    {
      key: "grocery",
      title: t("Fresh Grocery Delivery"),
      description: t(
        "Get fresh groceries delivered to your doorstep within 30 minutes."
      ),
      buttonText: t("Shop Now"),
      image: groceryImage,
      accent: "#f56a0d",
    },
    {
      key: "pharmacy",
      title: t("Pharmacy Delivery"),
      description: t(
        "Order medicines and essentials delivered fast and safely."
      ),
      buttonText: t("Order Now"),
      image: pharmacyImage,
      accent: "#2563eb",
    },
  ];

  const visibleCards = cards.filter((card) => card.image);
  if (visibleCards.length === 0) {
    return null;
  }

  const handleClick = () => {
    if (handleOrderNow) {
      handleOrderNow();
    } else {
      router.push("/home");
    }
  };

  return (
    <Box sx={{ backgroundColor: "#ffffff", py: { xs: 4, md: 6 } }}>
      <CustomContainer>
        <Grid container spacing={3}>
          {visibleCards.map((card) => (
            <Grid item xs={12} md={6} key={card.key}>
              <Box
                sx={{
                  border: "1px solid #e5e7eb",
                  borderRadius: "18px",
                  overflow: "hidden",
                  height: "100%",
                  backgroundColor: "#ffffff",
                }}
              >
                <Box
                  sx={{
                    height: isSmall ? "190px" : "240px",
                    backgroundColor: "#f3f4f6",
                  }}
                >
                  <CustomImageContainer
                    src={card.image}
                    alt={card.title}
                    height="100%"
                    width="100%"
                    objectfit="cover"
                    className="landing-card-image"
                  />
                </Box>
                <Stack spacing={1.5} sx={{ p: { xs: 2.5, md: 3 } }}>
                  <Typography
                    sx={{
                      fontWeight: 800,
                      fontSize: { xs: "18px", md: "22px" },
                      color: "#111827",
                    }}
                  >
                    {card.title}
                  </Typography>
                  <Typography
                    sx={{
                      color: theme.palette.neutral[600],
                      fontSize: { xs: "14px", md: "16px" },
                      lineHeight: 1.6,
                    }}
                  >
                    {card.description}
                  </Typography>
                  <Button
                    variant="outlined"
                    onClick={handleClick}
                    endIcon={<ArrowRightAltIcon />}
                    sx={{
                      mt: 1,
                      height: 42,
                      borderRadius: "10px",
                      textTransform: "none",
                      fontWeight: 700,
                      borderColor: card.accent,
                      color: card.accent,
                      "&:hover": {
                        borderColor: card.accent,
                        backgroundColor: "rgba(0, 0, 0, 0.02)",
                      },
                    }}
                  >
                    {card.buttonText}
                  </Button>
                </Stack>
              </Box>
            </Grid>
          ))}
        </Grid>
      </CustomContainer>
    </Box>
  );
};

CompletePlatformSection.propTypes = {};

export default CompletePlatformSection;
