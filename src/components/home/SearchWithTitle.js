import {
  Box,
  Button,
  Stack,
  Typography,
  alpha,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { getCurrentModuleType } from "helper-functions/getCurrentModuleType";
import { getModuleId } from "helper-functions/getModuleId";
import { ModuleTypes } from "helper-functions/moduleTypes";
import useGetPopularItemsNearby from "api-manage/hooks/react-query/useGetPopularItemsNearby";
import { getAmountWithSign, getDiscountedAmount } from "helper-functions/CardHelpers";
import { CustomStackFullWidth } from "styled-components/CustomStyles.style";
import { setPopularItemsNearby } from "redux/slices/storedData";
import ManageSearch from "../header/second-navbar/ManageSearch";
import TrackParcelFromHomePage from "../parcel/TrackParcelFromHomePage";
import CustomContainer from "../container";
import CustomImageContainer from "../CustomImageContainer";
import FoodDetailModal from "../food-details/foodDetail-modal/FoodDetailModal";
import banner from "./assets/banner.png";
import rcommerceSearchBg from "./assets/ecommerce_top_bg.png";
import foodBanner from "./assets/food.png";
import pharmacy from "./assets/par.png";
import parcelImage from "./assets/parcelBg.png";

const SearchWithTitle = (props) => {
  const moduleType = getCurrentModuleType();
  const { zoneid, token, searchQuery, name, query, currentTab } = props;
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
  const { t } = useTranslation();
  const router = useRouter();
  const dispatch = useDispatch();
  const { popularItemsNearby } = useSelector((state) => state.storedData);
  const { configData } = useSelector((state) => state.configData);
  const { data, refetch: refetchPopularItems } = useGetPopularItemsNearby({
    offset: 1,
    type: "all",
  });
  const [openModal, setOpenModal] = useState(false);
  const [foodBannerData, setFoodBannerData] = useState(null);
  const getBannerTexts = () => {
    switch (getCurrentModuleType()) {
      case ModuleTypes.GROCERY:
        return {
          title: "Fresh Item that deserve to eat",
          subTitle: "Get your groceries items delivered in less than an hour",
        };
      case ModuleTypes.PHARMACY:
        return {
          title: "Quality Medicines & Health care at your Doorstep.",
          subTitle: "",
        };
      case ModuleTypes.ECOMMERCE:
        return {
          title: "Exclusive collection for everyone",
          subTitle: "Get Your Desired Products Easily Around The World",
        };
      case ModuleTypes.FOOD:
        return {
          title: "FIND YOUR HAPPINESS",
          subTitle: "For the love of delicious food.",
        };
      case ModuleTypes.PARCEL:
        return {
          title: "Track your Products",
          subTitle: "Now you can track your products easily whenever you want.",
        };
      default:
        return {
          title: "",
          subTitle: "",
        };
    }
  };

  const getHeroImage = () => {
    switch (getCurrentModuleType()) {
      case ModuleTypes.GROCERY:
        return banner.src;
      case ModuleTypes.PHARMACY:
        return pharmacy.src;
      case ModuleTypes.ECOMMERCE:
        return rcommerceSearchBg.src;
      case ModuleTypes.FOOD:
        return foodBanner.src;
      case ModuleTypes.PARCEL:
        return parcelImage.src;
      default:
        return banner.src;
    }
  };

  const handleExplore = () => {
    if (moduleType !== ModuleTypes.PARCEL) {
      router.push("/home", undefined, { shallow: true });
    }
  };

  const handleSeller = () => {
    router.push("/store-registration");
  };

  const heroImage = getHeroImage();
  const showCtas = moduleType !== ModuleTypes.PARCEL;
  const heroCardHeight = { xs: "190px", sm: "220px", md: "240px" };

  useEffect(() => {
    if (!popularItemsNearby?.products?.length) {
      refetchPopularItems();
    }
  }, [popularItemsNearby, refetchPopularItems]);

  useEffect(() => {
    if (data) {
      dispatch(setPopularItemsNearby(data));
    }
  }, [data, dispatch]);

  const handleProductClick = (item) => {
    if (item?.module_type === "ecommerce") {
      router.push(
        {
          pathname: "/product/[id]",
          query: {
            id: `${item?.slug ? item?.slug : item?.id}`,
            module_id: `${getModuleId()}`,
          },
        },
        undefined,
        { shallow: true }
      );
    } else {
      setFoodBannerData(item);
      setOpenModal(true);
    }
  };

  const sliderSettings = {
    dots: true,
    arrows: false,
    infinite: (popularItemsNearby?.products?.length || 0) > 1,
    speed: 650,
    autoplay: (popularItemsNearby?.products?.length || 0) > 1,
    autoplaySpeed: 4200,
    pauseOnHover: true,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const featuredItems = useMemo(() => {
    return popularItemsNearby?.products?.slice(0, 6) || [];
  }, [popularItemsNearby]);

  return (
    <CustomStackFullWidth
      alignItems="center"
      justifyContent="center"
      sx={{ height: "100%", px: { xs: 1.5, sm: 2.5, md: 4 } }}
    >
      <CustomContainer>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.35fr 0.85fr" },
            gap: { xs: 3, md: 4 },
            alignItems: "center",
          }}
        >
          <Stack
            spacing={{ xs: 2, md: 2.5 }}
            textAlign={{ xs: "center", md: "left" }}
          >
            <Stack spacing={1}>
              <Typography
                sx={{
                  fontWeight: 800,
                  color: "#111827",
                  fontSize: { xs: "24px", sm: "30px", md: "36px" },
                  lineHeight: { xs: "32px", md: "42px" },
                }}
                component="h1"
              >
                {t(getBannerTexts().title)}
              </Typography>
              <Typography
                sx={{
                  color: alpha(theme.palette.neutral[600], 0.9),
                  fontSize: { xs: "14px", sm: "16px", md: "17px" },
                }}
                component="p"
              >
                {t(getBannerTexts().subTitle)}
              </Typography>
            </Stack>
            <Box sx={{ width: "100%", maxWidth: { md: "560px" } }}>
              {moduleType !== "parcel" ? (
                <ManageSearch
                  zoneid={zoneid}
                  token={token}
                  fullWidth
                  searchQuery={searchQuery}
                  name={name}
                  query={query}
                  currentTab={currentTab}
                  searchVariant="hero"
                  searchSize="hero"
                />
              ) : (
                <TrackParcelFromHomePage />
              )}
            </Box>
            {showCtas && (
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1.5}
                justifyContent={{ xs: "center", md: "flex-start" }}
              >
                <Button
                  variant="contained"
                  onClick={handleExplore}
                  sx={{
                    height: 44,
                    borderRadius: "999px",
                    textTransform: "none",
                    fontWeight: 700,
                    px: 3,
                    backgroundColor: theme.palette.primary.main,
                    boxShadow: "0 12px 24px rgba(243, 110, 51, 0.25)",
                    "&:hover": {
                      backgroundColor: theme.palette.primary.dark,
                    },
                  }}
                >
                  {t("Explore Products")}
                </Button>
                <Button
                  variant="outlined"
                  onClick={handleSeller}
                  sx={{
                    height: 44,
                    borderRadius: "999px",
                    textTransform: "none",
                    fontWeight: 700,
                    px: 3,
                    borderColor: alpha(theme.palette.neutral[400], 0.6),
                    color: theme.palette.neutral[700],
                    backgroundColor: "#ffffff",
                    "&:hover": {
                      borderColor: theme.palette.primary.main,
                      color: theme.palette.primary.main,
                      backgroundColor: alpha(
                        theme.palette.primary.main,
                        0.06
                      ),
                    },
                  }}
                >
                  {t("Become a Seller")}
                </Button>
              </Stack>
            )}
          </Stack>
          <Stack alignItems={{ xs: "center", md: "flex-end" }} spacing={1.5}>
            <Box
              sx={{
                width: "100%",
                maxWidth: { xs: "280px", sm: "320px", md: "360px" },
                position: "relative",
              }}
            >
              <Box
                sx={{
                  backgroundColor: "#ffffff",
                  borderRadius: "26px",
                  p: { xs: 1.5, md: 2 },
                  boxShadow: "0 18px 40px rgba(15, 23, 42, 0.12)",
                }}
              >
                <Box
                  sx={{
                    borderRadius: "20px",
                    overflow: "hidden",
                    height: heroCardHeight,
                    "& .slick-slider, & .slick-list, & .slick-track": {
                      height: "100%",
                    },
                    "& .slick-slide > div": { height: "100%" },
                    "& .slick-dots": {
                      bottom: "-22px",
                    },
                    "& .slick-dots li button:before": {
                      fontSize: "9px",
                      color: alpha(theme.palette.primary.main, 0.4),
                      opacity: 1,
                    },
                    "& .slick-dots li.slick-active button:before": {
                      color: theme.palette.primary.main,
                    },
                  }}
                >
                  {featuredItems.length > 0 ? (
                    <Slider {...sliderSettings}>
                      {featuredItems.map((item, index) => {
                        const discountedAmount = getDiscountedAmount(
                          item?.price,
                          item?.discount,
                          item?.discount_type,
                          item?.store_discount
                        );
                        const showDiscount =
                          Number(discountedAmount) < Number(item?.price);
                        return (
                        <Box
                          key={`${item?.id ?? "item"}-${index}`}
                          sx={{ height: "100%", cursor: "pointer" }}
                          onClick={() => handleProductClick(item)}
                        >
                          <Stack
                            spacing={1.2}
                            sx={{
                              height: "100%",
                              p: { xs: 1.4, sm: 1.6, md: 2 },
                              background:
                                "linear-gradient(140deg, rgba(255,255,255,0.98) 0%, rgba(255,250,245,0.9) 100%)",
                            }}
                          >
                            <Box
                              sx={{
                                borderRadius: "16px",
                                overflow: "hidden",
                                height: { xs: "110px", sm: "130px", md: "140px" },
                                border: `1px solid ${alpha(
                                  theme.palette.neutral[300],
                                  0.7
                                )}`,
                                backgroundColor: "#ffffff",
                              }}
                            >
                              <CustomImageContainer
                                src={item?.image_full_url || heroImage}
                                alt={item?.name || "product"}
                                height="100%"
                                width="100%"
                                objectfit="cover"
                              />
                            </Box>
                            <Stack spacing={0.4} sx={{ minWidth: 0 }}>
                              <Typography
                                sx={{
                                  fontWeight: 700,
                                  color: "#111827",
                                  fontSize: { xs: "14px", md: "15px" },
                                }}
                                noWrap
                                title={item?.name}
                              >
                                {item?.name}
                              </Typography>
                              {item?.store_name && (
                                <Typography
                                  sx={{
                                    color: theme.palette.neutral[500],
                                    fontSize: "12px",
                                  }}
                                  noWrap
                                  title={item?.store_name}
                                >
                                  {item?.store_name}
                                </Typography>
                              )}
                            </Stack>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Typography
                                sx={{
                                  fontWeight: 800,
                                  color: theme.palette.primary.main,
                                  fontSize: "15px",
                                }}
                              >
                                {getAmountWithSign(
                                  showDiscount ? discountedAmount : item?.price
                                )}
                              </Typography>
                              {showDiscount && (
                                <Typography
                                  sx={{
                                    fontSize: "12px",
                                    color: theme.palette.neutral[400],
                                    textDecoration: "line-through",
                                  }}
                                >
                                  {getAmountWithSign(item?.price)}
                                </Typography>
                              )}
                            </Stack>
                          </Stack>
                        </Box>
                      )})}
                    </Slider>
                  ) : (
                    <CustomImageContainer
                      src={heroImage}
                      alt="hero"
                      height="100%"
                      width="100%"
                      objectfit="cover"
                    />
                  )}
                </Box>
              </Box>
              <Box
                sx={{
                  position: "absolute",
                  bottom: { xs: 18, md: 22 },
                  left: { xs: 18, md: 22 },
                  px: 1.4,
                  py: 0.4,
                  borderRadius: "999px",
                  backgroundColor: "#ffffff",
                  boxShadow: "0 8px 16px rgba(15, 23, 42, 0.1)",
                  fontSize: "12px",
                  fontWeight: 700,
                  color: theme.palette.primary.main,
                }}
              >
                {t("Featured")}
              </Box>
            </Box>
          </Stack>
        </Box>
      </CustomContainer>
      {openModal && foodBannerData && (
        <FoodDetailModal
          product={foodBannerData}
          image={`${configData?.base_urls?.item_image_url}/${foodBannerData?.image}`}
          open={openModal}
          handleModalClose={() => setOpenModal(false)}
          setOpen={setOpenModal}
        />
      )}
    </CustomStackFullWidth>
  );
};

export default SearchWithTitle;
