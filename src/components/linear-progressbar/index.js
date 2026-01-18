import React from "react";
import PropTypes from "prop-types";
import LinearProgress, {
  linearProgressClasses,
} from "@mui/material/LinearProgress";
import { styled } from "@mui/material/styles";
const BorderLinearProgress = styled(LinearProgress)(({ theme, height }) => ({
  height: height ? height : 8,
  borderRadius: 5,
}));
const CustomLinearProgressbar = ({value,height}) => {
  // Ensure value is between 0 and 100 for MUI LinearProgress
  // Handle edge cases: null, undefined, NaN, Infinity
  let clampedValue = 0;
  
  if (typeof value === 'number' && !isNaN(value) && isFinite(value)) {
    clampedValue = Math.min(Math.max(value, 0), 100);
  }
  
  return <BorderLinearProgress variant="determinate" value={clampedValue} height={height}/>;
};

CustomLinearProgressbar.propTypes = {};

export default CustomLinearProgressbar;
