import {
  ButtonBase,
  IconButton,
  Skeleton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { alpha, styled } from "@mui/material/styles";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { setSelectedModule } from "../../redux/slices/utils";
import CustomImageContainer from "../CustomImageContainer";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";

const Bar = styled(Stack)(({ theme }) => ({
  width: "100%",
  minWidth: 0,
  alignItems: "center",
  flexDirection: "row",
  gap: theme.spacing(1),
  padding: "10px 14px",
  borderRadius: "999px",
  background: alpha(theme.palette.background.paper, 0.92),
  border: `1px solid ${alpha(theme.palette.text.primary, 0.08)}`,
  boxShadow: "0 12px 30px rgba(0, 0, 0, 0.08)",
  [theme.breakpoints.down("sm")]: {
    padding: "8px 10px",
    gap: theme.spacing(0.75),
  },
}));

const Label = styled(Typography)(({ theme }) => ({
  fontSize: "0.7rem",
  fontWeight: 600,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: theme.palette.text.secondary,
  paddingLeft: theme.spacing(0.5),
  [theme.breakpoints.down("sm")]: {
    display: "none",
  },
}));

const ModuleList = styled(Stack)(({ theme }) => ({
  flex: "1 1 auto",
  flexDirection: "row",
  alignItems: "center",
  gap: theme.spacing(1),
  overflowX: "auto",
  minWidth: 0,
  paddingBottom: "2px",
  scrollBehavior: "smooth",
  scrollbarWidth: "none",
  "&::-webkit-scrollbar": {
    display: "none",
  },
}));

const ModuleButton = styled(ButtonBase, {
  shouldForwardProp: (prop) => prop !== "selected",
})(({ theme, selected }) => ({
  borderRadius: "999px",
  padding: "8px 14px",
  border: `1px solid ${
    selected
      ? theme.palette.primary.main
      : alpha(theme.palette.text.primary, 0.12)
  }`,
  backgroundColor: selected
    ? alpha(theme.palette.primary.main, 0.12)
    : alpha(theme.palette.background.paper, 0.9),
  color: selected ? theme.palette.primary.main : theme.palette.text.primary,
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(1),
  whiteSpace: "nowrap",
  transition: "transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease",
  "&:hover": {
    transform: "translateY(-1px)",
    borderColor: theme.palette.primary.main,
    boxShadow: "0 8px 18px rgba(0, 0, 0, 0.12)",
  },
  "&:focus-visible": {
    outline: `2px solid ${alpha(theme.palette.primary.main, 0.6)}`,
    outlineOffset: 2,
  },
  [theme.breakpoints.down("sm")]: {
    padding: "7px 12px",
  },
}));

const SlideButton = styled(IconButton)(({ theme }) => ({
  width: 30,
  height: 30,
  border: `1px solid ${alpha(theme.palette.text.primary, 0.12)}`,
  backgroundColor: alpha(theme.palette.background.paper, 0.9),
  color: theme.palette.text.secondary,
  "&:hover": {
    backgroundColor: alpha(theme.palette.primary.main, 0.12),
    color: theme.palette.primary.main,
  },
  [theme.breakpoints.down("sm")]: {
    width: 28,
    height: 28,
  },
}));

export const zoneWiseModule = (data) => {
  let currentZoneIds = undefined;
  if (typeof window !== "undefined") {
    currentZoneIds = JSON.parse(localStorage.getItem("zoneid"));
  }
  const result = data.filter((moduleItem) => {
    const zoneIds = moduleItem?.zones?.map((zone) => zone.id);
    return currentZoneIds?.some((id) => zoneIds?.includes(id));
  });
  return result;
};

const ModuleSelect = ({
  moduleSelectHandler,
  selectedModule,
  data,
}) => {
  const { interestId, existingModuleId } = useSelector(
    (state) => state.categoryIds
  );
  const dispatch = useDispatch();
  const router = useRouter();
  const listRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const handleModuleSelect = (item) => {
    dispatch(setSelectedModule(item));
    if (moduleSelectHandler) {
      moduleSelectHandler(item);
    }
    const isModuleExist = existingModuleId?.includes(item?.id);
    if (
      interestId?.length > 0 &&
      !isModuleExist &&
      item.module_type !== "parcel"
    ) {
      router.push("/interest", undefined, { shallow: true });
    }
  };
  const filteredModules = data ? zoneWiseModule?.(data) : null;
  const displayModules =
    filteredModules && filteredModules.length > 0 ? filteredModules : data;
  const updateScrollState = useCallback(() => {
    const el = listRef.current;
    if (!el) {
      setCanScrollLeft(false);
      setCanScrollRight(false);
      return;
    }
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    const el = listRef.current;
    if (!el) return undefined;
    const handleScroll = () => updateScrollState();
    el.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState, displayModules?.length]);

  const scrollByAmount = (direction) => {
    const el = listRef.current;
    if (!el) return;
    const amount = Math.min(260, Math.round(el.clientWidth * 0.6));
    el.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <Bar role="navigation" aria-label="Module selector">
      <Label>Modules</Label>
      {canScrollLeft && (
        <SlideButton
          size="small"
          aria-label="Scroll modules left"
          onClick={() => scrollByAmount("left")}
        >
          <ChevronLeftRoundedIcon fontSize="small" />
        </SlideButton>
      )}
      <ModuleList ref={listRef}>
        {displayModules ? (
          displayModules.map((item, index) => {
            const isSelected =
              item?.module_type === selectedModule?.module_type &&
              item?.id === selectedModule?.id;
            return (
              <Tooltip
                title={item?.module_name}
                key={item?.id ?? `${item?.module_type}-${index}`}
                placement="bottom"
              >
                <ModuleButton
                  selected={isSelected}
                  onClick={() => handleModuleSelect(item)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      handleModuleSelect(item);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={item?.module_name}
                >
                  <CustomImageContainer
                    src={item?.icon_full_url}
                    width="22px"
                    height="22px"
                    alt={item?.module_name}
                    objectfit="cover"
                  />
                  <Typography
                    variant="caption"
                    noWrap
                    sx={{
                      maxWidth: { xs: "90px", sm: "130px" },
                      fontWeight: isSelected ? 600 : 500,
                      lineHeight: 1.2,
                    }}
                  >
                    {item?.module_name}
                  </Typography>
                </ModuleButton>
              </Tooltip>
            );
          })
        ) : (
          <>
            {[...Array(4)].map((item, index) => (
              <Skeleton
                key={index}
                width="92px"
                height="36px"
                variant="rounded"
              />
            ))}
          </>
        )}
      </ModuleList>
      {canScrollRight && (
        <SlideButton
          size="small"
          aria-label="Scroll modules right"
          onClick={() => scrollByAmount("right")}
        >
          <ChevronRightRoundedIcon fontSize="small" />
        </SlideButton>
      )}
    </Bar>
  );
};

export default ModuleSelect;
