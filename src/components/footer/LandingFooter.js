import {
  Box,
  Divider,
  Grid,
  InputBase,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import { LoadingButton } from "@mui/lab";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import toast from "react-hot-toast";
import { onErrorResponse } from "api-manage/api-error-response/ErrorResponses";
import { usePostNewsletterEmail } from "api-manage/hooks/react-query/newsletter/usePostNewsletterEmail";
import CustomContainer from "../container";
import CustomImageContainer from "../CustomImageContainer";
import footerLogo from "../../assets/img/logo.png";
import ractangle from "../../../public/static/footer/Rectangle.svg";
import magnifying from "../../../public/static/footer/magnifying.svg";
import phone from "../../../public/static/footer/phone.svg";

const LandingFooter = ({ configData, landingPageData }) => {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
  const { t } = useTranslation();
  const router = useRouter();

  const [emailAddress, setEmailAddress] = useState("");
  const { mutate, isLoading } = usePostNewsletterEmail();

  const title =
    landingPageData?.fixed_newsletter_title || t("Join Us!");
  const subtitle =
    landingPageData?.fixed_newsletter_sub_title ||
    t(
      "Subscribe to our newsletter to stay updated with new features and exclusive offers"
    );

  const description =
    landingPageData?.fixed_footer_description ||
    t("Your complete eCommerce solution for building multi-vendor marketplaces.");
  const logoUrl =
    typeof footerLogo === "string" ? footerLogo : footerLogo?.src;

  const handleSubmit = () => {
    const regex =
      /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(".+"))@(([^<>()[\]\\.,;:\s@\"]+\.)+[^<>()[\]\\.,;:\s@\"]{2,})$/i;
    if (regex.test(emailAddress) === true) {
      mutate(
        { email: emailAddress },
        {
          onSuccess: () => {
            toast.success(t("Subscribed Successfully"), {
              id: "subscribed-toaster",
            });
            setEmailAddress("");
          },
          onError: onErrorResponse,
        }
      );
    } else {
      toast.error(t("Please insert a valid email."), {
        id: "subscribed-email-error",
      });
    }
  };

  const quickLinks = [
    { label: t("Become a store owner"), href: "/store-registration" },
    { label: t("Become a delivery man"), href: "/deliveryman-registration" },
    { label: t("Help & Support"), href: "/help-and-support" },
    { label: t("About Us"), href: "/about-us" },
    { label: t("Track Order"), href: "/track-order" },
  ];

  const openLink = (href) => {
    if (href) {
      router.push(href, undefined, { shallow: true });
    }
  };

  const contactItems = [
    {
      key: "email",
      icon: ractangle,
      alt: "ractangle",
      title: t("Send us mails"),
      info: "aleefmartservices@gmail.com",
      href: "mailto:aleefmartservices@gmail.com",
    },
    {
      key: "phone",
      icon: phone,
      alt: "phone",
      title: t("Contact us"),
      info: "+971563329815",
      href: "tel:+971563329815",
    },
    {
      key: "address",
      icon: magnifying,
      alt: "magnifying",
      title: t("Find us here"),
      info:
        "Business Centre, Sharjah Publishing City Free Zone, Sharjah, United Arab Emirates",
    },
  ];

  return (
    <Box sx={{ backgroundColor: "#0f172a", color: "#e2e8f0", mt: { xs: 5, md: 7 } }}>
      <Box
        sx={{
          background: "linear-gradient(180deg, #0f172a 0%, #111827 60%, #0b1220 100%)",
          py: { xs: 5, md: 7 },
        }}
      >
        <CustomContainer>
          <Stack alignItems="center" spacing={2} textAlign="center">
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                backgroundColor: "#f56a0d",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <PhoneIphoneIcon sx={{ color: "#ffffff", fontSize: 30 }} />
            </Box>
            <Typography
              sx={{
                fontWeight: 800,
                fontSize: isSmall ? "26px" : "32px",
                color: "#ffffff",
              }}
            >
              {title}
            </Typography>
            <Typography
              sx={{
                maxWidth: "640px",
                color: "rgba(226, 232, 240, 0.85)",
                fontSize: { xs: "14px", md: "16px" },
              }}
            >
              {subtitle}
            </Typography>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{
                width: { xs: "100%", sm: "auto" },
                mt: 1,
                justifyContent: "center",
              }}
            >
              <Box
                sx={{
                  width: { xs: "100%", sm: "380px" },
                  height: 44,
                  borderRadius: "10px",
                  border: "1px solid rgba(148, 163, 184, 0.3)",
                  backgroundColor: "rgba(15, 23, 42, 0.6)",
                  display: "flex",
                  alignItems: "center",
                  px: 2,
                }}
              >
                <InputBase
                  placeholder={t("Enter your email address")}
                  value={emailAddress}
                  onChange={(e) => setEmailAddress(e.target.value)}
                  type="email"
                  sx={{ color: "#e2e8f0", width: "100%" }}
                />
              </Box>
              <LoadingButton
                loading={isLoading}
                variant="contained"
                onClick={handleSubmit}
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
                {t("Subscribe")}
              </LoadingButton>
            </Stack>
          </Stack>
        </CustomContainer>
      </Box>

      <CustomContainer>
        <Grid container spacing={4} sx={{ py: { xs: 4, md: 5 } }}>
          <Grid item xs={12} md={4}>
            <Stack spacing={2}>
              {logoUrl ? (
                <CustomImageContainer
                  src={logoUrl}
                  alt={configData?.business_name || "Aleefshop"}
                  height="48px"
                  width="auto"
                  objectfit="contain"
                />
              ) : (
                <Typography sx={{ fontWeight: 800, fontSize: "20px" }}>
                  {configData?.business_name || "Aleefshop"}
                </Typography>
              )}
              <Typography sx={{ color: "rgba(226, 232, 240, 0.75)" }}>
                {description}
              </Typography>
            </Stack>
          </Grid>

          <Grid item xs={12} md={4}>
            <Stack spacing={1.5}>
              <Typography sx={{ color: "#ffffff", fontWeight: 700 }}>
                {t("Quick Links")}
              </Typography>
              {quickLinks.map((link) => (
                <Typography
                  key={link.label}
                  sx={{
                    cursor: "pointer",
                    color: "rgba(226, 232, 240, 0.75)",
                    "&:hover": { color: "#ffffff" },
                  }}
                  onClick={() => openLink(link.href)}
                >
                  {link.label}
                </Typography>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={12} md={4}>
            <Stack spacing={2}>
              <Typography sx={{ color: "#ffffff", fontWeight: 700 }}>
                {t("Contact")}
              </Typography>
              {contactItems.map((item) => (
                <Stack
                  key={item.key}
                  component={item.href ? "a" : "div"}
                  href={item.href || undefined}
                  spacing={1.5}
                  direction="row"
                  alignItems="flex-start"
                  sx={{
                    textDecoration: "none",
                    color: "inherit",
                    cursor: item.href ? "pointer" : "default",
                  }}
                >
                  <Box
                    component="img"
                    src={item.icon?.src}
                    alt={item.alt}
                    sx={{ width: 28, height: 28, mt: "2px" }}
                  />
                  <Stack spacing={0.5}>
                    <Typography sx={{ fontWeight: 600, color: "#ffffff" }}>
                      {item.title}
                    </Typography>
                    <Typography sx={{ color: "rgba(226, 232, 240, 0.75)" }}>
                      {item.info}
                    </Typography>
                  </Stack>
                </Stack>
              ))}
            </Stack>
          </Grid>
        </Grid>
        <Divider sx={{ borderColor: "rgba(148, 163, 184, 0.15)" }} />
        <Box sx={{ py: 2.5, textAlign: "center" }}>
          <Typography sx={{ color: "rgba(226, 232, 240, 0.6)" }}>
            {configData?.footer_text || "© 2025 Aleefshop. All rights reserved."}
          </Typography>
        </Box>
      </CustomContainer>
    </Box>
  );
};

LandingFooter.propTypes = {};

export default LandingFooter;
