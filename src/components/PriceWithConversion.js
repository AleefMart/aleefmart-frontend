import React from 'react';
import { Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { convertAndFormatPrice } from '../utils/currencyConverter';

/**
 * PriceWithConversion Component
 * Displays price with automatic currency conversion based on selected country
 * Uses same conversion logic as admin panel
 * 
 * @param {number} amount - The price amount
 * @param {string} storeCurrency - The store's original currency code
 * @param {boolean} showBoth - Show both converted and original price (default: false)
 * @param {object} typographyProps - Additional Typography props
 */
const PriceWithConversion = ({
  amount,
  storeCurrency,
  showBoth = false,
  typographyProps = {},
  ...rest
}) => {
  const { selectedCountry, currencies } = useSelector((state) => state.configData);

  if (!amount) {
    return null;
  }

  const formattedPrice = convertAndFormatPrice(
    amount,
    storeCurrency,
    selectedCountry,
    currencies,
    showBoth
  );

  return (
    <Typography
      variant="body1"
      component="span"
      {...typographyProps}
      {...rest}
    >
      {formattedPrice}
    </Typography>
  );
};

export default PriceWithConversion;

/**
 * Hook to get formatted price with conversion
 * Use this in components where you need the price string directly
 */
export const useConvertedPrice = (amount, storeCurrency, showBoth = false) => {
  const { selectedCountry, currencies } = useSelector((state) => state.configData);

  if (!amount) {
    return '';
  }

  return convertAndFormatPrice(
    amount,
    storeCurrency,
    selectedCountry,
    currencies,
    showBoth
  );
};
