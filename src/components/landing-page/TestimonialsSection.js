import {
  Box,
  Grid,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import { useTranslation } from "react-i18next";
import CustomContainer from "../container";

const TestimonialsSection = ({ landingPageData }) => {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
  const { t } = useTranslation();

  const muslimNames = ["Amina Rahman", "Yusuf Ali", "Fatima Noor"];
  const defaultReview =
    "Amazing platform! Our sales increased by 300% within the first month. Highly recommended for any business.";

  const testimonials = (landingPageData?.testimonial_list || [])
    .filter((item) => item?.status === 1)
    .map((item) => item?.review)
    .filter(Boolean);

  const cards = muslimNames.map((name, index) => ({
    name,
    review: testimonials[index] || defaultReview,
  }));

  return (
    <Box sx={{ backgroundColor: "#fff7ef", py: { xs: 5, md: 7 } }}>
      <CustomContainer>
        <Stack alignItems="center" spacing={2} textAlign="center">
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              px: 1.5,
              py: 0.45,
              borderRadius: "999px",
              backgroundColor: "#ffe9d5",
              color: "#f56a0d",
              fontWeight: 700,
              fontSize: "12px",
              letterSpacing: "0.2px",
            }}
          >
            {t("Testimonials")}
          </Box>
          <Typography
            variant={isSmall ? "h5" : "h4"}
            sx={{ fontWeight: 800, color: "#111827" }}
          >
            {t("We ")}
            <Box component="span" sx={{ color: "#f56a0d" }}>
              {t("admire")}
            </Box>{" "}
            {t("some Customer & Restaurant Owners")}
          </Typography>
        </Stack>

        <Grid container spacing={3} sx={{ mt: { xs: 3, md: 4 } }}>
          {cards.map((card, idx) => (
            <Grid item xs={12} md={4} key={card.name}>
              <Box
                sx={{
                  backgroundColor: "#ffffff",
                  borderRadius: "18px",
                  border: "1px solid rgba(15, 23, 42, 0.08)",
                  padding: { xs: "20px", md: "24px" },
                  height: "100%",
                }}
              >
                <Stack spacing={2}>
                  <Stack direction="row" spacing={0.5}>
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <StarIcon
                        key={`${card.name}-star-${starIndex}`}
                        sx={{ color: "#f56a0d", fontSize: 20 }}
                      />
                    ))}
                  </Stack>
                  <Typography
                    sx={{ color: theme.palette.neutral[700], lineHeight: 1.6 }}
                  >
                    “{card.review}”
                  </Typography>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: "50%",
                        backgroundColor: "#f56a0d",
                      }}
                    />
                    <Box>
                      <Typography sx={{ fontWeight: 700, color: "#111827" }}>
                        {card.name}
                      </Typography>
                      <Typography
                        sx={{ color: theme.palette.neutral[500], fontSize: "14px" }}
                      >
                        {t("Restaurant Owner")}
                      </Typography>
                    </Box>
                  </Stack>
                </Stack>
              </Box>
            </Grid>
          ))}
        </Grid>
      </CustomContainer>
    </Box>
  );
};

TestimonialsSection.propTypes = {};

export default TestimonialsSection;
