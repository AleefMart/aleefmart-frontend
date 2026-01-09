import { store } from "../redux/store";
import { formatPriceWithCurrency } from "./currencyHelpers";

export const getAmountWithSign = (amount, needDecimal = true) => {
  const stores = store?.getState();
  const { configData } = stores?.configData;
  const { selectedCurrency, defaultCurrency } = stores?.currency;
  
  // Use selected currency if available, otherwise fall back to default or config
  const currentCurrency = selectedCurrency || defaultCurrency;
  
  if (currentCurrency) {
    return formatPriceWithCurrency(amount, currentCurrency, configData?.currency_symbol_direction);
  }
  
  // Fallback to original logic for backward compatibility
  let newAmount = needDecimal
    ? ((amount * 100) / 100).toFixed(
        Number.parseInt(configData?.digit_after_decimal_point || 2)
      )
    : (amount * 100) / 100;
  if (configData?.currency_symbol_direction === "left") {
    return `${configData?.currency_symbol}${newAmount}`;
  } else if (configData?.currency_symbol_direction === "right") {
    return `${newAmount}${configData?.currency_symbol}`;
  }
  return amount;
};

/**
 * Get amount with current currency - use this for consistent currency display
 */
export const getAmountWithCurrentCurrency = (amount, needDecimal = true) => {
  const stores = store?.getState();
  const { selectedCurrency, defaultCurrency, exchangeRates } = stores?.currency;
  const { configData } = stores?.configData;
  
  const currentCurrency = selectedCurrency || defaultCurrency;
  
  if (!currentCurrency) {
    return getAmountWithSign(amount, needDecimal);
  }
  
  // Format with current currency
  const decimalPlaces = needDecimal ? (currentCurrency.decimal_places || 2) : 0;
  const formattedAmount = Number(amount).toFixed(decimalPlaces);
  const symbolPosition = configData?.currency_symbol_direction || 'left';
  
  return symbolPosition === 'right' 
    ? `${formattedAmount} ${currentCurrency.currency_symbol}`
    : `${currentCurrency.currency_symbol} ${formattedAmount}`;
};

/**
 * Convert and format amount with current currency
 */
export const getConvertedAmountWithSign = (amount, fromCurrency, needDecimal = true) => {
  const stores = store?.getState();
  const { selectedCurrency, defaultCurrency, exchangeRates } = stores?.currency;
  
  const currentCurrency = selectedCurrency || defaultCurrency;
  
  if (!currentCurrency || !exchangeRates || !fromCurrency) {
    return getAmountWithSign(amount, needDecimal);
  }
  
  // Convert currency if needed
  let convertedAmount = amount;
  if (fromCurrency !== currentCurrency.currency_code) {
    const fromRate = exchangeRates[fromCurrency] || 1;
    const toRate = exchangeRates[currentCurrency.currency_code] || 1;
    convertedAmount = (amount / fromRate) * toRate;
  }
  
  return getAmountWithCurrentCurrency(convertedAmount, needDecimal);
};

export const getDiscountedAmount = (
  price,
  discount,
  discountType,
  storeDiscount,
  quantity
) => {
  //product wise discount
  let mainPrice = price;
  let q = quantity ? quantity : 1;
  if (Number.parseInt(storeDiscount) === 0) {
    if (discount > 0) {
      if (discountType === "amount") {
        mainPrice = price - discount * q;
      } else if (discountType === "percent") {
        mainPrice = price - (discount / 100) * price;
      }
    }
  } else {
    mainPrice = price - (storeDiscount / 100) * price;
  }
  return mainPrice;
};
export const getSelectedAddOn = (add_ons) => {
  let add_on = "";
  if (add_ons?.length > 0) {
    add_ons?.map((item, index) => {
      if (item?.isChecked) {
        add_on += `${index !== 0 ? ", " : ""}${item.name}`;
      }
    });
  }
  return add_on;
};

export const getDiscountAmount = (
  price,
  discount,
  discountType,
  storeDiscount
) => {
  //product wise discount
  let mainPrice = price;
  if (Number.parseInt(storeDiscount) === 0) {
    if (discountType === "amount") {
      mainPrice = discount;
    } else if (discountType === "percent") {
      mainPrice = price * (discount / 100);
    }
  } else {
    if (discountType === "amount") {
      mainPrice = storeDiscount;
    } else if (discountType === "percent") {
      mainPrice = price * (storeDiscount / 100);
    }
  }
  return mainPrice;
};
export const getReferDiscount = (
  totalAmountForRefer,
  refDiscount,
  refPercentage
) => {
  if (refPercentage === "percentage") {
    return (refDiscount / 100) * totalAmountForRefer;
  } else {
    return refDiscount;
  }
};
