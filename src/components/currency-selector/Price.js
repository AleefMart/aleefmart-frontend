import React, { useEffect, useState } from "react";
import { Typography } from "@mui/material";
import { useCurrency } from "../../hooks/useCurrency";

/**
 * Universal Price component that automatically formats prices with current currency
 * Use this component everywhere instead of manual price formatting
 * Automatically updates when currency changes globally
 */
const Price = ({
  amount,
  baseCurrency = null, // If price is in different currency, it will be converted
  variant = "body1",
  component = "span",
  color = "inherit",
  fontWeight = "normal",
  showSymbol = true,
  showCode = false,
  symbolPosition = "left",
  className = "",
  sx = {},
  ...otherProps
}) => {
  const { getFormattedPrice, currentCurrency } = useCurrency();
  const [updateKey, setUpdateKey] = useState(0);

  // Listen for global currency updates to re-render
  useEffect(() => {
    const handleGlobalCurrencyUpdate = () => {
      setUpdateKey(prev => prev + 1);
    };

    const handleCurrencyChanged = () => {
      setUpdateKey(prev => prev + 1);
    };

    window.addEventListener('globalCurrencyUpdate', handleGlobalCurrencyUpdate);
    window.addEventListener('currencyChanged', handleCurrencyChanged);
    
    return () => {
      window.removeEventListener('globalCurrencyUpdate', handleGlobalCurrencyUpdate);
      window.removeEventListener('currencyChanged', handleCurrencyChanged);
    };
  }, []);

  if (!amount || amount === 0) {
    return (
      <Typography
        variant={variant}
        component={component}
        color={color}
        fontWeight={fontWeight}
        className={className}
        sx={sx}
        {...otherProps}
      >
        {showSymbol ? `${currentCurrency?.currency_symbol || '$'}0` : '0'}
      </Typography>
    );
  }

  const formattedPrice = getFormattedPrice(amount, baseCurrency, {
    symbolPosition,
    showSymbol,
    showCode,
  });

  return (
    <Typography
      variant={variant}
      component={component}
      color={color}
      fontWeight={fontWeight}
      className={className}
      sx={sx}
      {...otherProps}
      // Add key to force re-render when currency changes
      key={`price-${currentCurrency?.currency_code}-${updateKey}`}
    >
      {formattedPrice}
    </Typography>
  );
};

export default Price;