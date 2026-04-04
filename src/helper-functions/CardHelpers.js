import { store } from "../redux/store";
import { convertCurrency } from "../utils/currencyConverter";

export const getAmountWithSign = (amount, needDecimal = true) => {
  // Safety check
  if (amount === null || amount === undefined || isNaN(amount)) {
    return '0';
  }

  const stores = store?.getState();
  const { configData, selectedCountry } = stores?.configData;
  
  console.log('💰 getAmountWithSign DEBUG:', {
    originalAmount: amount,
    selectedCountry: selectedCountry?.name,
    selectedCurrency: selectedCountry?.currency_code,
    exchangeRate: selectedCountry?.exchange_rate,
    configCurrency: configData?.currency_code
  });
  
  // Use selected country's currency if available, otherwise use config default
  const currencySymbol = selectedCountry?.currency_symbol || configData?.currency_symbol || '';
  const symbolDirection = configData?.currency_symbol_direction || 'left';
  
  // Convert amount if country is selected and has exchange rate
  let convertedAmount = amount;
  if (selectedCountry && selectedCountry.exchange_rate) {
    try {
      // The original amount is in the system's default currency (AED)
      const defaultCurrency = configData?.currency_code || 'AED';
      const targetCurrency = selectedCountry.currency_code;
      
      console.log('🔄 Converting:', {
        from: defaultCurrency,
        to: targetCurrency,
        amount: amount,
        targetExchangeRate: selectedCountry.exchange_rate
      });
      
      // Only convert if currencies are different
      if (defaultCurrency !== targetCurrency) {
        // Get the default currency's exchange rate
        // All exchange rates are relative to USD (base currency)
        // Updated rates as of today:
        // AED: 1 USD = 3.67 AED
        // BDT: 1 USD = 122.43 BDT
        // INR: 1 USD = 92.74 INR
        // PKR: 1 USD = 278.40 PKR
        // USD: 1 USD = 1 USD
        
        // Hardcoded exchange rates for available currencies (all relative to USD)
        const exchangeRates = {
          'AED': 3.67,    // 1 USD = 3.67 AED (default)
          'BDT': 122.43,  // 1 USD = 122.43 BDT
          'INR': 92.74,   // 1 USD = 92.74 INR
          'PKR': 278.40,  // 1 USD = 278.40 PKR
          'USD': 1        // 1 USD = 1 USD (base)
        };
        
        const defaultRate = exchangeRates[defaultCurrency] || 3.67;
        const targetRate = selectedCountry.exchange_rate;
        
        // Convert: Default Currency → USD → Target Currency
        // Formula: (amount / default_rate) * target_rate
        const amountInUSD = amount / defaultRate;
        convertedAmount = amountInUSD * targetRate;
        
        console.log('✅ Converted:', {
          original: amount,
          defaultCurrency: defaultCurrency,
          defaultRate: defaultRate,
          amountInUSD: amountInUSD,
          targetCurrency: targetCurrency,
          targetRate: targetRate,
          converted: convertedAmount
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
      hasExchangeRate: !!selectedCountry?.exchange_rate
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
  const { configData, selectedCountry } = stores?.configData;
  
  // If no country selected or no exchange rate, return original points
  if (!selectedCountry || !selectedCountry.exchange_rate) {
    return Math.round(points);
  }
  
  try {
    const defaultCurrency = configData?.currency_code || 'AED';
    const targetCurrency = selectedCountry.currency_code;
    
    // Only convert if currencies are different
    if (defaultCurrency !== targetCurrency) {
      // Hardcoded exchange rates for available currencies (all relative to USD)
      const exchangeRates = {
        'AED': 3.67,    // 1 USD = 3.67 AED (default)
        'BDT': 122.43,  // 1 USD = 122.43 BDT
        'INR': 92.74,   // 1 USD = 92.74 INR
        'PKR': 278.40,  // 1 USD = 278.40 PKR
        'USD': 1        // 1 USD = 1 USD (base)
      };
      
      const defaultRate = exchangeRates[defaultCurrency] || 3.67;
      const targetRate = selectedCountry.exchange_rate;
      
      // Convert: Default Currency → USD → Target Currency
      const pointsInUSD = points / defaultRate;
      const convertedPoints = pointsInUSD * targetRate;
      
      console.log('🎯 Loyalty points converted:', {
        original: points,
        converted: Math.round(convertedPoints),
        from: defaultCurrency,
        to: targetCurrency,
        defaultRate,
        targetRate
      });
      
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
