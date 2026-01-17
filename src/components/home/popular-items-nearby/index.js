import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import useGetPopularItemsNearby from "../../../api-manage/hooks/react-query/useGetPopularItemsNearby";

import { Box, Grid, Skeleton, Stack } from "@mui/material";
import Slider from "react-slick";

import { useTranslation } from "react-i18next";

import { useGetFlashSales } from "api-manage/hooks/react-query/useGetFlashSales";
import { getLanguage } from "helper-functions/getLanguage";
import { setPopularItemsNearby } from "redux/slices/storedData";
import { alpha } from "@mui/material/styles";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import {
  CustomBoxFullWidth,
  CustomStackFullWidth,
  SliderCustom,
} from "styled-components/CustomStyles.style";
import ProductCard from "../../cards/ProductCard";
import CampaignSimmerTimmer from "../../Shimmer/CampaignSimmerTimmer";
import ProductCardSimmerHorizontal from "../../Shimmer/ProductCardSimmerHorizontal";
import H2 from "../../typographies/H2";
import Subtitle1 from "../../typographies/Subtitle1";
import { NextFood, PrevFood } from "../best-reviewed-items/SliderSettings";
import { HomeComponentsWrapper } from "../HomePageComponents";
import ItemsCampaign from "./items-campaign-slide";

const PopularItemsNearby = ({ title, subTitle }) => {
  const { popularItemsNearby } = useSelector((state) => state.storedData);
  const { t } = useTranslation();
  const limit = 2;
  const offset = 1;
  const { data, refetch, isLoading, isFetching } = useGetPopularItemsNearby({
    offset: 1,
    type: "all",
  });
  const {
    data: flashSales,
    refetch: flashSalesRefetch,
    isLoading: flashSalesIsLoading,
  } = useGetFlashSales({ limit, offset });
  const dispatch = useDispatch();
  useEffect(() => {
    if (popularItemsNearby.products.length === 0) {
      refetch();
    }
  }, [popularItemsNearby]);

  useEffect(() => {
    flashSalesRefetch();
  }, []);

  useEffect(() => {
    if (data) {
      dispatch(setPopularItemsNearby(data));
    }
  }, [data]);
  useEffect(() => {
    refetch();
  }, []);

  const flashSaleslength = () => {
    if (
      (flashSales &&
        typeof flashSales === "object" &&
        Object.keys(flashSales).length === 0) ||
      flashSales?.active_products?.length < 1
    ) {
      return false;
    } else {
      return true;
    }
  };

  const hasEnoughItems = popularItemsNearby?.products?.length > 4;
  const settings = {
    dots: false,
    infinite: hasEnoughItems,
    speed: 600,
    autoplay: hasEnoughItems,
    autoplaySpeed: 3200,
    pauseOnHover: true,
    pauseOnFocus: true,
    slidesPerRow: 1,
    rows: 1,
    slidesToShow: flashSaleslength() ? 3.2 : 4.2,
    slidesToScroll: 1,
    cssEase: "ease",
    rtl: getLanguage() === "rtl",
    responsive: [
      {
        breakpoint: 320,
        settings: {
          slidesToShow: 1,
          slidesPerRow: 1,
          rows: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 375,
        settings: {
          slidesToShow: 1.1,
          slidesPerRow: 1,
          rows: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 450,
        settings: {
          slidesToShow: 1.3,
          slidesPerRow: 1,
          rows: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1.8,
          slidesPerRow: 1,
          rows: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 750,
        settings: {
          slidesToShow: 2.2,
          slidesPerRow: 1,
          rows: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 900,
        settings: {
          slidesToShow: 2.6,
          slidesPerRow: 1,
          rows: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1150,
        settings: {
          slidesToShow: flashSaleslength() ? 2.8 : 3.6,
          slidesPerRow: 1,
          rows: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1300,
        settings: {
          slidesToShow: flashSaleslength() ? 3 : 3.8,
          slidesPerRow: 1,
          rows: 1,
          slidesToScroll: 1,
        },
      },
    ],
    prevArrow: <PrevFood />,
    nextArrow: <NextFood />,
  };
  return (
    <HomeComponentsWrapper>
      {popularItemsNearby && popularItemsNearby?.products?.length > 0 && (
        <>
          <CustomStackFullWidth spacing={2}>
            <CustomBoxFullWidth
              sx={(theme) => {
                const accent = theme.palette.primary.light || theme.palette.primary.main;
                return {
                  borderRadius: { xs: "16px", md: "24px" },
                  background: `linear-gradient(135deg, ${alpha(
                    theme.palette.primary.main,
                    0.14
                  )} 0%, ${alpha(accent, 0.08)} 45%, ${alpha(
                    theme.palette.background.paper,
                    1
                  )} 100%)`,
                  border: `1px solid ${alpha(
                    theme.palette.primary.main,
                    0.12
                  )}`,
                  boxShadow: "0 18px 38px rgba(0, 0, 0, 0.08)",
                };
              }}
            >
              <CustomStackFullWidth
                spacing={{ xs: 1.5, md: 2 }}
                sx={{
                  px: { xs: 2, sm: 2.5, md: 3 },
                  pt: { xs: 2, sm: 2.5, md: 3 },
                  pb: { xs: 2.5, sm: 3, md: 3.5 },
                }}
              >
                <Stack
                  direction={{ xs: "column", md: "row" }}
                  spacing={{ xs: 1.5, md: 2 }}
                  alignItems={{ xs: "flex-start", md: "center" }}
                  justifyContent="space-between"
                >
                  <Stack spacing={1} sx={{ maxWidth: { md: "560px" } }}>
                    <Box
                      sx={(theme) => ({
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "4px 10px",
                        borderRadius: "999px",
                        background: `linear-gradient(90deg, ${alpha(
                          theme.palette.primary.main,
                          0.18
                        )} 0%, ${alpha(theme.palette.primary.main, 0.04)} 100%)`,
                        color: theme.palette.primary.main,
                        fontSize: "0.65rem",
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                      })}
                    >
                      <Box
                        sx={{
                          width: "6px",
                          height: "6px",
                          borderRadius: "50%",
                          backgroundColor: "primary.main",
                        }}
                      />
                      {t("Popular")}
                    </Box>
                    <Stack direction="row" spacing={1.2} alignItems="center">
                      <Box
                        sx={(theme) => ({
                          width: "6px",
                          height: { xs: "26px", sm: "32px", md: "36px" },
                          borderRadius: "999px",
                          background: `linear-gradient(180deg, ${theme.palette.primary.main} 0%, ${alpha(
                            theme.palette.primary.main,
                            0.35
                          )} 100%)`,
                          boxShadow: `0 8px 16px ${alpha(
                            theme.palette.primary.main,
                            0.25
                          )}`,
                        })}
                      />
                      {isFetching ? (
                        <Skeleton variant="text" width="180px" />
                      ) : (
                        <H2
                          text={title}
                          component="h2"
                          textAlign="left"
                          sx={{ fontWeight: 700 }}
                        />
                      )}
                    </Stack>
                    {isFetching ? (
                      <Skeleton variant="text" width="320px" />
                    ) : (
                      <Subtitle1
                        text={t(subTitle)}
                        component="p"
                        textAlign="left"
                        sx={{ maxWidth: { md: "520px" } }}
                      />
                    )}
                  </Stack>
                </Stack>
                <CustomBoxFullWidth>
                  <Grid
                    container
                    spacing={{ xs: 1.5, md: 2 }}
                    alignItems="stretch"
                  >
                    {isFetching ? (
                      <Grid item xs={12} sm={12} md={9}>
                        <CustomBoxFullWidth
                          sx={(theme) => ({
                            background: `linear-gradient(180deg, ${alpha(
                              theme.palette.background.paper,
                              0.98
                            )} 0%, ${alpha(
                              theme.palette.background.paper,
                              0.92
                            )} 100%)`,
                            borderRadius: { xs: "14px", md: "18px" },
                            border: `1px solid ${alpha(
                              theme.palette.primary.main,
                              0.08
                            )}`,
                            boxShadow: "0 10px 26px rgba(0, 0, 0, 0.06)",
                            padding: {
                              xs: "6px 6px 10px",
                              md: "10px 12px 14px",
                            },
                          })}
                        >
                          <SliderCustom
                            nopadding="true"
                            padding="10px"
                            sx={{
                              overflow: "hidden",
                              "& .slick-list": {
                                overflow: "hidden",
                              },
                            }}
                          >
                            <Slider {...settings}>
                              {[...Array(15)].map((item, index) => {
                                return (
                                  <ProductCardSimmerHorizontal key={index} />
                                );
                              })}
                            </Slider>
                          </SliderCustom>
                        </CustomBoxFullWidth>
                      </Grid>
                    ) : (
                      <Grid
                        item
                        xs={12}
                        sm={12}
                        md={flashSaleslength() ? 9 : 12}
                      >
                        <CustomBoxFullWidth
                          sx={(theme) => ({
                            background: `linear-gradient(180deg, ${alpha(
                              theme.palette.background.paper,
                              0.98
                            )} 0%, ${alpha(
                              theme.palette.background.paper,
                              0.92
                            )} 100%)`,
                            borderRadius: { xs: "14px", md: "18px" },
                            border: `1px solid ${alpha(
                              theme.palette.primary.main,
                              0.08
                            )}`,
                            boxShadow: "0 10px 26px rgba(0, 0, 0, 0.06)",
                            padding: {
                              xs: "6px 6px 10px",
                              md: "10px 12px 14px",
                            },
                          })}
                        >
                          <SliderCustom
                            nopadding="true"
                            padding="10px"
                            sx={{
                              overflow: "hidden",
                              "& .slick-list": {
                                overflow: "hidden",
                              },
                            }}
                          >
                            <Slider currentSlide={0} {...settings}>
                              {popularItemsNearby?.products?.map(
                                (item, index) => {
                                  return (
                                    <ProductCard
                                      key={index}
                                      item={item}
                                      cardheight="200px"
                                      horizontalcard="true"
                                      cardFor="popular items"
                                    />
                                  );
                                }
                              )}
                            </Slider>
                          </SliderCustom>
                        </CustomBoxFullWidth>
                      </Grid>
                    )}

                    {flashSalesIsLoading ? (
                      <Grid item xs={12} sm={5} md={3}>
                        <CustomBoxFullWidth
                          sx={(theme) => ({
                            height: "100%",
                            background: `linear-gradient(180deg, ${alpha(
                              theme.palette.background.paper,
                              0.98
                            )} 0%, ${alpha(
                              theme.palette.background.paper,
                              0.92
                            )} 100%)`,
                            borderRadius: { xs: "14px", md: "18px" },
                            border: `1px solid ${alpha(
                              theme.palette.primary.main,
                              0.08
                            )}`,
                            boxShadow: "0 10px 26px rgba(0, 0, 0, 0.06)",
                            padding: { xs: "6px", md: "8px" },
                          })}
                        >
                          <CampaignSimmerTimmer />
                        </CustomBoxFullWidth>
                      </Grid>
                    ) : (
                      <Grid item xs={12} sm={5} md={3}>
                        {flashSaleslength() && (
                          <CustomBoxFullWidth
                            sx={(theme) => ({
                              height: "100%",
                              background: `linear-gradient(180deg, ${alpha(
                                theme.palette.background.paper,
                                0.98
                              )} 0%, ${alpha(
                                theme.palette.background.paper,
                                0.92
                              )} 100%)`,
                              borderRadius: { xs: "14px", md: "18px" },
                              border: `1px solid ${alpha(
                                theme.palette.primary.main,
                                0.08
                              )}`,
                              boxShadow: "0 10px 26px rgba(0, 0, 0, 0.06)",
                              padding: { xs: "6px", md: "8px" },
                            })}
                          >
                            <ItemsCampaign flashSales={flashSales} />
                          </CustomBoxFullWidth>
                        )}
                      </Grid>
                    )}
                  </Grid>
                </CustomBoxFullWidth>
              </CustomStackFullWidth>
            </CustomBoxFullWidth>
          </CustomStackFullWidth>
        </>
      )}
    </HomeComponentsWrapper>
  );
};

export default PopularItemsNearby;
