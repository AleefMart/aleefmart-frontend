/**
 * Currency Conversion Utility
 * Handles real-time price conversion based on selected country
 * Uses the same logic as admin panel
 */

/**
 * Convert amount from one currency to another
 * @param {number} amount - The amount to convert
 * @param {string} fromCurrency - Source currency code (e.g., 'AED')
 * @param {string} toCurrency - Target currency code (e.g., 'BDT')
 * @param {Array} currencies - Array of currency objects with exchange rates
 * @returns {number} - Converted amount
 */
export const convertCurrency = (amount, fromCurrency, toCurrency, currencies) => {
  // Safety checks
  if (!amount || amount === 0) {
    return 0;
  }
  
  if (!fromCurrency || !toCurrency || !currencies || !Array.isArray(currencies)) {
    console.warn('⚠️ Missing parameters for currency conversion:', {
      hasFromCurrency: !!fromCurrency,
      hasToCurrency: !!toCurrency,
      hasCurrencies: !!currencies,
      isArray: Array.isArray(currencies),
      currenciesLength: currencies?.length
    });
    return amount;
  }

  // If same currency, no conversion needed
  if (fromCurrency === toCurrency) {
    return amount;
  }

  console.log('🔍 Looking for currencies:', {
    from: fromCurrency,
    to: toCurrency,
    availableCurrencies: currencies.map(c => ({
      code: c.currency_code,
      rate: c.exchange_rate
    }))
  });

  // Find exchange rates
  const fromCurrencyData = currencies.find(c => c.currency_code === fromCurrency);
  const toCurrencyData = currencies.find(c => c.currency_code === toCurrency);

  if (!fromCurrencyData || !toCurrencyData) {
    console.warn('❌ Currency data not found for conversion:', {
      fromCurrency,
      toCurrency,
      fromFound: !!fromCurrencyData,
      toFound: !!toCurrencyData
    });
    return amount;
  }

  if (!fromCurrencyData.exchange_rate || !toCurrencyData.exchange_rate) {
    console.warn('❌ Exchange rate missing:', {
      fromRate: fromCurrencyData.exchange_rate,
      toRate: toCurrencyData.exchange_rate
    });
    return amount;
  }

  // Convert: amount → base currency (USD) → target currency
  // Same formula as admin: (amount / fromRate) * toRate
  const baseAmount = amount / fromCurrencyData.exchange_rate;
  const convertedAmount = baseAmount * toCurrencyData.exchange_rate;

  console.log('✅ Conversion successful:', {
    originalAmount: amount,
    fromCurrency,
    fromRate: fromCurrencyData.exchange_rate,
    baseAmount,
    toCurrency,
    toRate: toCurrencyData.exchange_rate,
    convertedAmount
  });

  return convertedAmount;
};

/**
 * Format amount with currency symbol
 * @param {number} amount - The amount to format
 * @param {string} currencyCode - Currency code
 * @param {string} currencySymbol - Currency symbol
 * @param {number} decimalPlaces - Number of decimal places (default: 2)
 * @param {string} symbolPosition - 'left' or 'right' (default: 'left')
 * @returns {string} - Formatted amount with symbol
 */
export const formatCurrency = (
  amount,
  currencyCode,
  currencySymbol,
  decimalPlaces = 2,
  symbolPosition = 'left'
) => {
  if (amount === null || amount === undefined) {
    return '';
  }

  const formattedAmount = Number(amount).toFixed(decimalPlaces);
  const symbol = currencySymbol || currencyCode;

  if (symbolPosition === 'right') {
    return `${formattedAmount} ${symbol}`;
  }

  return `${symbol} ${formattedAmount}`;
};

/**
 * Convert and format price for display
 * Same as admin panel currency conversion
 * @param {number} amount - Original amount
 * @param {string} storeCurrency - Store's currency code
 * @param {Object} selectedCountry - Selected country object with currency info
 * @param {Array} currencies - Array of currency objects
 * @param {boolean} showBoth - Show both original and converted (default: false)
 * @returns {string} - Formatted price string
 */
export const convertAndFormatPrice = (
  amount,
  storeCurrency,
  selectedCountry,
  currencies,
  showBoth = false
) => {
  if (!amount || !selectedCountry || !currencies) {
    return formatCurrency(amount, storeCurrency, storeCurrency);
  }

  const targetCurrency = selectedCountry.currency_code;
  const targetSymbol = selectedCountry.currency_symbol;

  // Same currency - no conversion needed
  if (storeCurrency === targetCurrency) {
    return formatCurrency(amount, targetCurrency, targetSymbol);
  }

  // Convert amount using same logic as admin
  const convertedAmount = convertCurrency(
    amount,
    storeCurrency,
    targetCurrency,
    currencies
  );

  const convertedFormatted = formatCurrency(
    convertedAmount,
    targetCurrency,
    targetSymbol
  );

  // Show both original and converted (like admin panel)
  if (showBoth) {
    const originalFormatted = formatCurrency(amount, storeCurrency, storeCurrency);
    return `${convertedFormatted} (≈ ${originalFormatted})`;
  }

  return convertedFormatted;
};

/**
 * Get conversion rate display
 * @param {string} fromCurrency - Source currency code
 * @param {string} toCurrency - Target currency code
 * @param {Array} currencies - Array of currency objects
 * @returns {string} - Conversion rate display (e.g., "1 AED = 85 BDT")
 */
export const getConversionRateDisplay = (fromCurrency, toCurrency, currencies) => {
  if (!fromCurrency || !toCurrency || !currencies || fromCurrency === toCurrency) {
    return '';
  }

  const rate = convertCurrency(1, fromCurrency, toCurrency, currencies);
  return `1 ${fromCurrency} = ${rate.toFixed(2)} ${toCurrency}`;
};

/**
 * Check if currency conversion is needed
 * @param {string} storeCurrency - Store's currency code
 * @param {Object} selectedCountry - Selected country object
 * @returns {boolean} - True if conversion is needed
 */
export const needsConversion = (storeCurrency, selectedCountry) => {
  if (!selectedCountry || !storeCurrency) {
    return false;
  }
  return storeCurrency !== selectedCountry.currency_code;
};

/**
 * Get currency symbol from currency code
 * @param {string} currencyCode - Currency code
 * @param {Array} currencies - Array of currency objects
 * @returns {string} - Currency symbol
 */
export const getCurrencySymbol = (currencyCode, currencies) => {
  if (!currencyCode || !currencies) {
    return currencyCode;
  }

  const currency = currencies.find(c => c.currency_code === currencyCode);
  return currency ? currency.currency_symbol : currencyCode;
};
