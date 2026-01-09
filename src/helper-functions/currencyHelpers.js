/**
 * Currency helper functions for multi-currency support
 */

/**
 * Format price with currency symbol and position
 * @param {number} amount - The amount to format
 * @param {object} currency - Currency object with symbol and decimal_places
 * @param {string} symbolPosition - 'left' or 'right'
 * @returns {string} Formatted price string
 */
export const formatPriceWithCurrency = (amount, currency, symbolPosition = 'left') => {
  if (!currency || !amount) return '0';
  
  const decimalPlaces = currency.decimal_places || 2;
  const formattedAmount = Number(amount).toFixed(decimalPlaces);
  const symbol = currency.currency_symbol || '$';
  
  return symbolPosition === 'right' 
    ? `${formattedAmount} ${symbol}`
    : `${symbol} ${formattedAmount}`;
};

/**
 * Convert amount between currencies
 * @param {number} amount - Amount to convert
 * @param {string} fromCurrency - Source currency code
 * @param {string} toCurrency - Target currency code
 * @param {object} exchangeRates - Exchange rates object
 * @returns {number} Converted amount
 */
export const convertCurrency = (amount, fromCurrency, toCurrency, exchangeRates) => {
  if (!amount || fromCurrency === toCurrency) return amount;
  
  const fromRate = exchangeRates[fromCurrency] || 1;
  const toRate = exchangeRates[toCurrency] || 1;
  
  // Convert to base currency first, then to target currency
  const baseAmount = amount / fromRate;
  return baseAmount * toRate;
};

/**
 * Get currency symbol by currency code
 * @param {string} currencyCode - Currency code (e.g., 'USD')
 * @param {array} currencies - Array of available currencies
 * @returns {string} Currency symbol
 */
export const getCurrencySymbol = (currencyCode, currencies) => {
  const currency = currencies?.find(c => c.currency_code === currencyCode);
  return currency?.currency_symbol || '$';
};

/**
 * Get currency object by currency code
 * @param {string} currencyCode - Currency code (e.g., 'USD')
 * @param {array} currencies - Array of available currencies
 * @returns {object|null} Currency object
 */
export const getCurrencyByCurrencyCode = (currencyCode, currencies) => {
  return currencies?.find(c => c.currency_code === currencyCode) || null;
};

/**
 * Format amount with specific currency code
 * @param {number} amount - Amount to format
 * @param {string} currencyCode - Currency code
 * @param {array} currencies - Available currencies
 * @param {string} symbolPosition - Symbol position
 * @returns {string} Formatted amount
 */
export const formatAmountWithCode = (amount, currencyCode, currencies, symbolPosition = 'left') => {
  const currency = getCurrencyByCurrencyCode(currencyCode, currencies);
  return formatPriceWithCurrency(amount, currency, symbolPosition);
};

/**
 * Get price in multiple currencies for display
 * @param {number} amount - Base amount
 * @param {string} baseCurrency - Base currency code
 * @param {array} targetCurrencies - Target currency codes
 * @param {object} exchangeRates - Exchange rates
 * @param {array} currencies - Available currencies
 * @returns {object} Object with converted prices
 */
export const getPriceInMultipleCurrencies = (amount, baseCurrency, targetCurrencies, exchangeRates, currencies) => {
  const prices = {};
  
  targetCurrencies?.forEach(currencyCode => {
    if (currencyCode !== baseCurrency) {
      const convertedAmount = convertCurrency(amount, baseCurrency, currencyCode, exchangeRates);
      const currency = getCurrencyByCurrencyCode(currencyCode, currencies);
      
      prices[currencyCode] = {
        amount: convertedAmount,
        formatted: formatPriceWithCurrency(convertedAmount, currency),
        symbol: currency?.currency_symbol || '$'
      };
    }
  });
  
  return prices;
};

/**
 * Validate if amount is valid for currency
 * @param {number} amount - Amount to validate
 * @param {object} currency - Currency object
 * @returns {boolean} Is valid amount
 */
export const isValidAmount = (amount, currency) => {
  if (!amount || !currency) return false;
  
  const numAmount = Number(amount);
  if (isNaN(numAmount) || numAmount < 0) return false;
  
  // Check decimal places
  const decimalPlaces = currency.decimal_places || 2;
  const amountStr = numAmount.toString();
  const decimalIndex = amountStr.indexOf('.');
  
  if (decimalIndex !== -1) {
    const actualDecimalPlaces = amountStr.length - decimalIndex - 1;
    return actualDecimalPlaces <= decimalPlaces;
  }
  
  return true;
};

/**
 * Round amount to currency decimal places
 * @param {number} amount - Amount to round
 * @param {object} currency - Currency object
 * @returns {number} Rounded amount
 */
export const roundToCurrencyDecimals = (amount, currency) => {
  if (!currency) return amount;
  
  const decimalPlaces = currency.decimal_places || 2;
  return Math.round(amount * Math.pow(10, decimalPlaces)) / Math.pow(10, decimalPlaces);
};

/**
 * Get exchange rate between two currencies
 * @param {string} fromCurrency - Source currency
 * @param {string} toCurrency - Target currency
 * @param {object} exchangeRates - Exchange rates object
 * @returns {number} Exchange rate
 */
export const getExchangeRate = (fromCurrency, toCurrency, exchangeRates) => {
  if (fromCurrency === toCurrency) return 1;
  
  const fromRate = exchangeRates[fromCurrency] || 1;
  const toRate = exchangeRates[toCurrency] || 1;
  
  return toRate / fromRate;
};

/**
 * Check if multi-currency is enabled
 * @param {array} currencies - Available currencies
 * @returns {boolean} Is multi-currency enabled
 */
export const isMultiCurrencyEnabled = (currencies) => {
  return currencies && currencies.length > 1;
};

/**
 * Get default currency from currencies array
 * @param {array} currencies - Available currencies
 * @returns {object|null} Default currency
 */
export const getDefaultCurrency = (currencies) => {
  return currencies?.find(c => c.is_default) || currencies?.[0] || null;
};