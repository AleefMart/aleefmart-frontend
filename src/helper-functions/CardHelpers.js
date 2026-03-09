import { store } from "../redux/store";
import { convertCurrency } from "../utils/currencyConverter";

export const getAmountWithSign = (amount, needDecimal = true) => {
  // Safety check
  if (amount === null || amount === undefined || isNaN(amount)) {
    return '0';
  }

  const stores = store?.getState();
  const { configData, selectedCountry, currencies } = stores?.configData;
  
  console.log('💰 getAmountWithSign DEBUG:', {
    originalAmount: amount,
    selectedCountry: selectedCountry?.name,
    selectedCurrency: selectedCountry?.currency_code,
    currenciesLoaded: currencies?.length || 0,
    configCurrency: configData?.currency_code
  });
  
  // Use selected country's currency if available, otherwise use config default
  const currencySymbol = selectedCountry?.currency_symbol || configData?.currency_symbol || '';
  const symbolDirection = configData?.currency_symbol_direction || 'left';
  
  // Convert amount if country is selected and currencies are loaded
  let convertedAmount = amount;
  if (selectedCountry && currencies && Array.isArray(currencies) && currencies.length > 0) {
    try {
      // The original amount is in the system's default currency (usually AED)
      const fromCurrency = configData?.currency_code || 'AED';
      const toCurrency = selectedCountry.currency_code;
      
      console.log('🔄 Converting:', {
        from: fromCurrency,
        to: toCurrency,
        amount: amount,
        currenciesAvailable: currencies.map(c => c.currency_code)
      });
      
      // Only convert if currencies are different
      if (fromCurrency !== toCurrency) {
        convertedAmount = convertCurrency(amount, fromCurrency, toCurrency, currencies);
        console.log('✅ Converted:', {
          original: amount,
          converted: convertedAmount,
          from: fromCurrency,
          to: toCurrency
        });
      } else {
        console.log('⏭️ Same currency, no conversion needed');
      }
    } catch (error) {
      console.error('❌ Error converting currency:', error);
      convertedAmount = amount;
    }
  } else {
    console.log('⚠️ Conversion skipped:', {
      hasSelectedCountry: !!selectedCountry,
      hasCurrencies: !!currencies,
      isArray: Array.isArray(currencies),
      currenciesLength: currencies?.length
    });
  }
  
  // Format the converted amount
  let newAmount = needDecimal
    ? ((convertedAmount * 100) / 100).toFixed(
        Number.parseInt(configData?.digit_after_decimal_point || 2)
      )
    : Math.round((convertedAmount * 100) / 100);
    
  console.log('💵 Final formatted:', {
    convertedAmount,
    formattedAmount: newAmount,
    symbol: currencySymbol,
    direction: symbolDirection
  });
    
  if (symbolDirection === "left") {
    return `${currencySymbol} ${newAmount}`;
  } else if (symbolDirection === "right") {
    return `${newAmount} ${currencySymbol}`;
  }
  return `${currencySymbol} ${newAmount}`;
};

/**
 * Convert loyalty points based on exchange rate
 * Points are converted like currency amounts
 */
export const convertLoyaltyPoints = (points) => {
  // Safety check
  if (points === null || points === undefined || isNaN(points)) {
    return 0;
  }

  const stores = store?.getState();
  const { configData, selectedCountry, currencies } = stores?.configData;
  
  // If no country selected or no currencies, return original points
  if (!selectedCountry || !currencies || !Array.isArray(currencies) || currencies.length === 0) {
    return Math.round(points);
  }
  
  try {
    const fromCurrency = configData?.currency_code || 'AED';
    const toCurrency = selectedCountry.currency_code;
    
    // Only convert if currencies are different
    if (fromCurrency !== toCurrency) {
      const convertedPoints = convertCurrency(points, fromCurrency, toCurrency, currencies);
      return Math.round(convertedPoints);
    }
  } catch (error) {
    console.error('Error converting loyalty points:', error);
  }
  
  return Math.round(points);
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
