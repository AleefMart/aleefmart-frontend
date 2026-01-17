import { alpha, InputBase, styled } from "@mui/material";
import { CustomStackFullWidth } from "styled-components/CustomStyles.style";
import { getCurrentModuleType } from "helper-functions/getCurrentModuleType";
import { ModuleTypes } from "helper-functions/moduleTypes";

export const Search = styled(CustomStackFullWidth)(
  ({ theme, type2, size, variant }) => ({
    backgroundColor: variant === "hero" ? "#ffffff" : theme.palette.neutral[100],
    color: theme.palette.neutral[600],
    height: size === "hero" ? "54px" : "40px",
    border:
      type2 && !variant
        ? `1px solid ${alpha(
            getCurrentModuleType() === ModuleTypes.FOOD
              ? theme.palette.moduleTheme.food
              : theme.palette.primary.main,
            0.4
          )}`
        : variant === "hero"
        ? `1px solid ${alpha(theme.palette.neutral[400], 0.35)}`
        : "none",
    borderRadius: size === "hero" ? "999px" : "5px",
    paddingInline: size === "hero" ? "10px" : "0px",
    boxShadow:
      variant === "hero"
        ? "0px 16px 30px rgba(15, 23, 42, 0.1)"
        : "none",
  })
);

export const StyledInputBase = styled(InputBase)(
  ({ theme, language_direction, size, variant }) => ({
    color:
      variant === "hero"
        ? theme.palette.neutral[800]
        : getCurrentModuleType() === ModuleTypes.FOOD
        ? theme.palette.moduleTheme.food
        : "primary.main",
    width: "100%",

    "& .MuiInputBase-input": {
      padding: size === "hero" ? "12px 14px" : "10px 17px",
      fontSize: size === "hero" ? "15px" : "inherit",
      transition: theme.transitions.create("width"),
      width: "100%",
    },
  })
);
