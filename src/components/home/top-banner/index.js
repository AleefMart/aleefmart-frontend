import { alpha, useTheme } from "@mui/material";
import { Box } from "@mui/system";
import { CustomBoxFullWidth } from "styled-components/CustomStyles.style";

const TopBanner = () => {
  const theme = useTheme();
  const accent = theme.palette.primary.main;
  return (
    <CustomBoxFullWidth
      sx={{
        minHeight: { xs: "700px", sm: "520px", md: "340px" },
        backgroundImage: `linear-gradient(135deg, ${alpha(
          accent,
          0.18
        )} 0%, #fff4ec 45%, #ffffff 100%)`,
        borderRadius: { xs: "16px", sm: "22px", md: "30px" },
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(circle at 12% 20%, ${alpha(
            accent,
            0.22
          )} 0%, rgba(255, 255, 255, 0) 45%), radial-gradient(circle at 88% 18%, ${alpha(
            theme.palette.warning.main,
            0.18
          )} 0%, rgba(255, 255, 255, 0) 40%)`,
          opacity: 0.9,
        }}
      />
    </CustomBoxFullWidth>
  );
};

export default TopBanner;
