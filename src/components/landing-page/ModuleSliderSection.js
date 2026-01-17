import {
  Box,
  Stack,
  Typography,
  alpha,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import AppsOutlinedIcon from "@mui/icons-material/AppsOutlined";
import LocalGroceryStoreOutlinedIcon from "@mui/icons-material/LocalGroceryStoreOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined";
import LocalPharmacyOutlinedIcon from "@mui/icons-material/LocalPharmacyOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import SetMealOutlinedIcon from "@mui/icons-material/SetMealOutlined";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import dynamic from "next/dynamic";
import CustomContainer from "../container";
import CustomImageContainer from "../CustomImageContainer";
import { SliderCustom } from "styled-components/CustomStyles.style";
import useGetModule from "api-manage/hooks/react-query/useGetModule";
import { setModules } from "redux/slices/configData";
import { setSelectedModule } from "redux/slices/utils";

const MapModal = dynamic(() => import("../Map/MapModal"));

const sliderSettings = {
  dots: false,
  arrows: false,
  infinite: true,
  speed: 500,
  autoplay: true,
  autoplaySpeed: 3500,
  pauseOnHover: true,
  slidesToShow: 5,
  slidesToScroll: 1,
  responsive: [
    { breakpoint: 1400, settings: { slidesToShow: 4 } },
    { breakpoint: 1100, settings: { slidesToShow: 3 } },
    { breakpoint: 900, settings: { slidesToShow: 2.5 } },
    { breakpoint: 600, settings: { slidesToShow: 2 } },
    { breakpoint: 420, settings: { slidesToShow: 1.3 } },
  ],
};

const moduleIconMap = {
  grocery: LocalGroceryStoreOutlinedIcon,
  ecommerce: ShoppingBagOutlinedIcon,
  food: RestaurantOutlinedIcon,
  pharmacy: LocalPharmacyOutlinedIcon,
  parcel: LocalShippingOutlinedIcon,
  meat: SetMealOutlinedIcon,
  fresh_meat: SetMealOutlinedIcon,
};

const ModuleSliderSection = () => {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
  const { t } = useTranslation();
  const isDev = process.env.NODE_ENV === "development";
  const router = useRouter();
  const dispatch = useDispatch();
  const { modules } = useSelector((state) => state.configData);
  const { selectedModule } = useSelector((state) => state.utilsData);
  const { data, refetch } = useGetModule();
  const [openLocationModal, setOpenLocationModal] = useState(false);
  const [pendingModule, setPendingModule] = useState(null);
  const fallbackModules = useMemo(
    () => [
      {
        id: 1,
        module_name: t("Grocery"),
        module_type: "grocery",
        stores_count: 120,
      },
      {
        id: 2,
        module_name: t("Ecommerce"),
        module_type: "ecommerce",
        items_count: 3200,
      },
      {
        id: 3,
        module_name: t("Food"),
        module_type: "food",
        stores_count: 260,
      },
      {
        id: 4,
        module_name: t("Pharmacy"),
        module_type: "pharmacy",
        stores_count: 85,
      },
      {
        id: 5,
        module_name: t("Parcel"),
        module_type: "parcel",
        stores_count: 60,
      },
      {
        id: 6,
        module_name: t("Fresh Meat"),
        module_type: "fresh_meat",
        stores_count: 35,
      },
    ],
    [t]
  );

  const checkLocation = () => {
    if (typeof window === "undefined") return false;
    const location = localStorage.getItem("location");
    const zoneid = localStorage.getItem("zoneid");
    return Boolean(location && zoneid);
  };

  useEffect(() => {
    if (!modules?.length) {
      refetch();
    }
  }, [modules?.length, refetch]);

  useEffect(() => {
    if (data?.length) {
      dispatch(setModules(data));
    } else if (!modules?.length && isDev) {
      dispatch(setModules(fallbackModules));
    }
  }, [data, dispatch, fallbackModules, isDev, modules?.length]);

  const displayModules = modules?.length
    ? modules
    : isDev
    ? fallbackModules
    : [];

  const moduleMeta = useMemo(() => {
    return (module) => {
      if (module?.module_type === "parcel") {
        return t("On-demand delivery");
      }
      const count =
        module?.module_type === "ecommerce"
          ? Number(module?.items_count ?? 0)
          : Number(module?.stores_count ?? 0);
      if (!count) {
        return t("Tap to explore");
      }
      const label =
        module?.module_type === "ecommerce"
          ? t("Items")
          : module?.module_type === "food"
          ? t("Restaurants")
          : t("Stores");
      return `${count}${count > 2 ? "+" : ""} ${label}`;
    };
  }, [t]);

  const selectModule = (module) => {
    dispatch(setSelectedModule(module));
    if (typeof window !== "undefined") {
      localStorage.setItem("module", JSON.stringify(module));
    }
    router.push("/home", undefined, { shallow: true });
  };

  const handleModuleClick = (module) => {
    if (!checkLocation()) {
      setPendingModule(module);
      setOpenLocationModal(true);
      return;
    }
    selectModule(module);
  };

  const handleCloseLocationModal = () => {
    setOpenLocationModal(false);
    if (pendingModule && checkLocation()) {
      selectModule(pendingModule);
    }
    setPendingModule(null);
  };

  if (!displayModules?.length) {
    return null;
  }

  return (
    <Box
      sx={{
        background: "linear-gradient(180deg, #fff7ed 0%, #ffffff 100%)",
        py: { xs: 4, md: 6 },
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
            {t("Explore Our Modules")}
          </Typography>
          <Typography
            sx={{
              color: alpha(theme.palette.neutral[700], 0.9),
              fontSize: { xs: "14px", md: "16px" },
            }}
          >
            {t("Choose a service to get started in seconds.")}
          </Typography>
        </Stack>
        <Box sx={{ mt: { xs: 2, md: 3 } }}>
          <SliderCustom
            padding="10px"
            sx={{
              "& .slick-track": { display: "flex" },
              "& .slick-slide": { height: "inherit" },
              "& .slick-slide > div": { height: "100%" },
            }}
          >
            <Slider {...sliderSettings}>
              {displayModules.map((module, index) => {
                const isActive = selectedModule?.id === module?.id;
                const Icon =
                  moduleIconMap[module?.module_type] || AppsOutlinedIcon;
                return (
                  <Box
                    key={module?.id ?? `${module?.module_type}-${index}`}
                    onClick={() => handleModuleClick(module)}
                    sx={{
                      height: "100%",
                      minHeight: { xs: 92, sm: 104, md: 112 },
                      display: "flex",
                      alignItems: "center",
                      cursor: "pointer",
                      borderRadius: "16px",
                      border: "1px solid",
                      borderColor: isActive
                        ? theme.palette.primary.main
                        : "rgba(148, 163, 184, 0.4)",
                      backgroundColor: isActive
                        ? alpha(theme.palette.primary.main, 0.08)
                        : "#ffffff",
                      boxShadow: isActive
                        ? "0 18px 40px rgba(15, 23, 42, 0.08)"
                        : "0 12px 28px rgba(15, 23, 42, 0.06)",
                      transition: "all 0.25s ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        borderColor: theme.palette.primary.main,
                        boxShadow: "0 18px 40px rgba(15, 23, 42, 0.12)",
                      },
                    }}
                  >
                    <Stack
                      direction="row"
                      spacing={2}
                      alignItems="center"
                      sx={{ p: { xs: 2, md: 2.5 }, width: "100%" }}
                    >
                      <Box
                        sx={{
                          width: { xs: 44, sm: 50, md: 54 },
                          height: { xs: 44, sm: 50, md: 54 },
                          borderRadius: "14px",
                          backgroundColor: alpha(
                            theme.palette.primary.main,
                            0.12
                          ),
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        {module?.icon_full_url ? (
                          <CustomImageContainer
                            src={module?.icon_full_url}
                            alt={module?.module_name}
                            height="34px"
                            width="34px"
                            objectfit="contain"
                          />
                        ) : (
                          <Icon
                            sx={{
                              fontSize: 28,
                              color: theme.palette.primary.main,
                            }}
                          />
                        )}
                      </Box>
                      <Stack spacing={0.5} sx={{ minWidth: 0, flex: 1 }}>
                        <Typography
                          sx={{
                            fontWeight: 700,
                            color: "#111827",
                            fontSize: "16px",
                            minWidth: 0,
                          }}
                          noWrap
                          title={module?.module_name}
                        >
                          {module?.module_name}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "13px",
                            color: theme.palette.neutral[600],
                            minWidth: 0,
                          }}
                          noWrap
                        >
                          {moduleMeta(module)}
                        </Typography>
                      </Stack>
                    </Stack>
                  </Box>
                );
              })}
            </Slider>
          </SliderCustom>
        </Box>
      </CustomContainer>
      {openLocationModal && (
        <MapModal
          open={openLocationModal}
          handleClose={handleCloseLocationModal}
          disableAutoFocus
          fromStore
        />
      )}
    </Box>
  );
};

ModuleSliderSection.propTypes = {};

export default ModuleSliderSection;
