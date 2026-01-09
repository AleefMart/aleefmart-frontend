import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useGetCurrencies } from "../../api-manage/hooks/react-query/currency/useGetCurrencies";
import { useGetExchangeRates } from "../../api-manage/hooks/react-query/currency/useGetExchangeRates";
import { useGetUserCurrency } from "../../api-manage/hooks/react-query/currency/useGetUserCurrency";
import LocationCurrencyDetector from "./LocationCurrencyDetector";
import { CurrencyContextProvider } from "../../contexts/CurrencyContext";
import {
  initializeCurrency,
  setExchangeRates,
  setLoading,
  setError,
  setSelectedCurrency,
} from "../../redux/slices/currencySlice";

const CurrencyProvider = ({ children, enableLocationDetection = true }) => {
  const dispatch = useDispatch();
  const { configData } = useSelector((state) => state.configData);
  
  // Get currencies
  const { refetch: fetchCurrencies, isLoading: currenciesLoading } = useGetCurrencies(
    (data) => {
      if (data?.currencies && data?.default_currency) {
        dispatch(initializeCurrency({
          currencies: data.currencies,
          defaultCurrency: data.default_currency,
          multiCurrencyStatus: data.currencies.length > 1,
        }));
      }
    }
  );

  // Get exchange rates
  const { refetch: fetchExchangeRates, isLoading: ratesLoading } = useGetExchangeRates(
    (data) => {
      if (data?.exchange_rates) {
        dispatch(setExchangeRates(data.exchange_rates));
      }
    }
  );

  // Get user currency preference
  const guestId = typeof window !== 'undefined' ? localStorage.getItem('guest_id') : null;
  const { refetch: fetchUserCurrency } = useGetUserCurrency(
    guestId,
    (data) => {
      if (data?.currency) {
        dispatch(setSelectedCurrency(data.currency));
        // Ensure localStorage is synced
        localStorage.setItem('selectedCurrency', JSON.stringify(data.currency));
      }
    }
  );

  // Initialize currency data from config if available
  useEffect(() => {
    if (configData) {
      // Check if multi-currency is enabled
      if (configData.multi_currency_status && configData.currencies) {
        dispatch(initializeCurrency({
          currencies: configData.currencies,
          defaultCurrency: configData.default_currency,
          multiCurrencyStatus: configData.multi_currency_status,
        }));
      } else {
        // Single currency mode - create currency object from config
        const singleCurrency = {
          currency_code: configData.currency_code,
          currency_symbol: configData.currency_symbol,
          exchange_rate: 1,
          decimal_places: configData.digit_after_decimal_point || 2,
          is_active: true,
          is_default: true,
        };
        
        dispatch(initializeCurrency({
          currencies: [singleCurrency],
          defaultCurrency: singleCurrency,
          multiCurrencyStatus: false,
        }));
      }
    }
  }, [configData, dispatch]);

  // Fetch additional currency data if multi-currency is enabled
  useEffect(() => {
    if (configData?.multi_currency_status) {
      fetchCurrencies();
      fetchExchangeRates();
      
      // Fetch user preference if user is logged in or has guest ID
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      if (token || guestId) {
        fetchUserCurrency();
      }
    }
  }, [configData?.multi_currency_status, fetchCurrencies, fetchExchangeRates, fetchUserCurrency, guestId]);

  // Update loading state
  useEffect(() => {
    dispatch(setLoading(currenciesLoading || ratesLoading));
  }, [currenciesLoading, ratesLoading, dispatch]);

  // Periodically update exchange rates (every 30 minutes)
  useEffect(() => {
    if (configData?.multi_currency_status) {
      const interval = setInterval(() => {
        fetchExchangeRates();
      }, 30 * 60 * 1000); // 30 minutes

      return () => clearInterval(interval);
    }
  }, [configData?.multi_currency_status, fetchExchangeRates]);

  // Listen for currency changes across the app
  useEffect(() => {
    const handleCurrencyChange = (event) => {
      console.log('Currency changed globally:', event.detail);
      // You can add additional logic here if needed
    };

    window.addEventListener('currencyChanged', handleCurrencyChange);
    return () => window.removeEventListener('currencyChanged', handleCurrencyChange);
  }, []);

  return (
    <CurrencyContextProvider>
      {children}
      {/* Location-based currency detection */}
      {enableLocationDetection && configData?.multi_currency_status && (
        <LocationCurrencyDetector 
          autoDetect={true}
          showDialog={true}
        />
      )}
    </CurrencyContextProvider>
  );
};

export default CurrencyProvider;