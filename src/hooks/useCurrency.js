import { useSelector, useDispatch } from "react-redux";
import { useCallback, useEffect } from "react";
import {
  selectSelectedCurrency,
  selectAvailableCurrencies,
  selectDefaultCurrency,
  selectExchangeRates,
  selectMultiCurrencyStatus,
  setSelectedCurrency,
} from "../redux/slices/currencySlice";
import { useSetUserCurrency } from "../api-manage/hooks/react-query/currency/useSetUserCurrency";
import { formatPriceWithCurrency, convertCurrency } from "../helper-functions/currencyHelpers";

/**
 * Global currency hook - ensures consistent currency across the entire app
 */
export const useCurrency = () => {
  const dispatch = useDispatch();
  
  const selectedCurrency = useSelector(selectSelectedCurrency);
  const availableCurrencies = useSelector(selectAvailableCurrencies);
  const defaultCurrency = useSelector(selectDefaultCurrency);
  const exchangeRates = useSelector(selectExchangeRates);
  const multiCurrencyEnabled = useSelector(selectMultiCurrencyStatus);
  
  const { mutate: setUserCurrencyAPI } = useSetUserCurrency();

  // Get current currency (selected or default)
  const currentCurrency = selectedCurrency || defaultCurrency;

  /**
   * Change currency globally across the entire app
   */
  const changeCurrency = useCallback((newCurrencyCode) => {
    const newCurrency = availableCurrencies.find(c => c.currency_code === newCurrencyCode);
    
    if (!newCurrency) {
      console.warn(`Currency ${newCurrencyCode} not found in available currencies`);
      return false;
    }

    // Update Redux state immediately for instant UI update
    dispatch(setSelectedCurrency(newCurrency));

    // Persist to server/localStorage
    const guestId = localStorage.getItem('guest_id');
    const token = localStorage.getItem('token');
    
    if (token || guestId) {
      setUserCurrencyAPI({
        currency_code: newCurrencyCode,
        guest_id: guestId,
      });
    }

    // Store in localStorage for persistence
    localStorage.setItem('selectedCurrency', JSON.stringify(newCurrency));
    
    // Dispatch custom event for components that need to react
    window.dispatchEvent(new CustomEvent('currencyChanged', {
      detail: { 
        oldCurrency: currentCurrency,
        newCurrency: newCurrency 
      }
    }));

    return true;
  }, [availableCurrencies, dispatch, setUserCurrencyAPI, currentCurrency]);

  /**
   * Format price with current currency
   */
  const formatPrice = useCallback((amount, options = {}) => {
    const {
      currency = currentCurrency,
      symbolPosition = 'left',
      showSymbol = true,
      showCode = false
    } = options;

    if (!currency || !amount) return '0';

    const formatted = formatPriceWithCurrency(amount, currency, symbolPosition);
    
    if (showCode && !showSymbol) {
      return `${amount} ${currency.currency_code}`;
    }
    
    if (showCode && showSymbol) {
      return `${formatted} ${currency.currency_code}`;
    }
    
    return formatted;
  }, [currentCurrency]);

  /**
   * Convert price from one currency to current currency
   */
  const convertToCurrentCurrency = useCallback((amount, fromCurrency) => {
    if (!currentCurrency || !exchangeRates) return amount;
    
    return convertCurrency(amount, fromCurrency, currentCurrency.currency_code, exchangeRates);
  }, [currentCurrency, exchangeRates]);

  /**
   * Convert price between any two currencies
   */
  const convertBetweenCurrencies = useCallback((amount, fromCurrency, toCurrency) => {
    if (!exchangeRates) return amount;
    
    return convertCurrency(amount, fromCurrency, toCurrency, exchangeRates);
  }, [exchangeRates]);

  /**
   * Get formatted price in current currency (with conversion if needed)
   */
  const getFormattedPrice = useCallback((amount, baseCurrency = null, options = {}) => {
    if (!currentCurrency) return '0';
    
    let finalAmount = amount;
    
    // Convert if base currency is different from current
    if (baseCurrency && baseCurrency !== currentCurrency.currency_code) {
      finalAmount = convertToCurrentCurrency(amount, baseCurrency);
    }
    
    return formatPrice(finalAmount, options);
  }, [currentCurrency, convertToCurrentCurrency, formatPrice]);

  /**
   * Get currency symbol
   */
  const getCurrencySymbol = useCallback((currencyCode = null) => {
    const currency = currencyCode 
      ? availableCurrencies.find(c => c.currency_code === currencyCode)
      : currentCurrency;
    
    return currency?.currency_symbol || '$';
  }, [availableCurrencies, currentCurrency]);

  /**
   * Check if currency is available
   */
  const isCurrencyAvailable = useCallback((currencyCode) => {
    return availableCurrencies.some(c => c.currency_code === currencyCode);
  }, [availableCurrencies]);

  /**
   * Get exchange rate between currencies
   */
  const getExchangeRate = useCallback((fromCurrency, toCurrency = null) => {
    const targetCurrency = toCurrency || currentCurrency?.currency_code;
    
    if (!exchangeRates || !targetCurrency) return 1;
    if (fromCurrency === targetCurrency) return 1;
    
    const fromRate = exchangeRates[fromCurrency] || 1;
    const toRate = exchangeRates[targetCurrency] || 1;
    
    return toRate / fromRate;
  }, [exchangeRates, currentCurrency]);

  return {
    // Current state
    currentCurrency,
    selectedCurrency,
    defaultCurrency,
    availableCurrencies,
    exchangeRates,
    multiCurrencyEnabled,
    
    // Actions
    changeCurrency,
    
    // Formatting functions
    formatPrice,
    getFormattedPrice,
    getCurrencySymbol,
    
    // Conversion functions
    convertToCurrentCurrency,
    convertBetweenCurrencies,
    getExchangeRate,
    
    // Utility functions
    isCurrencyAvailable,
  };
};