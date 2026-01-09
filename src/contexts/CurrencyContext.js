import React, { createContext, useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useCurrency } from "../hooks/useCurrency";
import {
  selectSelectedCurrency,
  selectMultiCurrencyStatus,
  setSelectedCurrency,
} from "../redux/slices/currencySlice";

const CurrencyContext = createContext();

export const useCurrencyContext = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrencyContext must be used within a CurrencyContextProvider');
  }
  return context;
};

export const CurrencyContextProvider = ({ children }) => {
  const dispatch = useDispatch();
  const currency = useCurrency();
  const selectedCurrency = useSelector(selectSelectedCurrency);
  const multiCurrencyEnabled = useSelector(selectMultiCurrencyStatus);
  
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize currency from localStorage on app start
  useEffect(() => {
    if (isInitialized) return;

    const initializeCurrency = () => {
      try {
        // Try to get saved currency from localStorage
        const savedCurrency = localStorage.getItem('selectedCurrency');
        
        if (savedCurrency) {
          const parsedCurrency = JSON.parse(savedCurrency);
          
          // Verify the saved currency is still available
          if (currency.isCurrencyAvailable(parsedCurrency.currency_code)) {
            dispatch(setSelectedCurrency(parsedCurrency));
          }
        }
      } catch (error) {
        console.warn('Failed to initialize currency from localStorage:', error);
      } finally {
        setIsInitialized(true);
      }
    };

    // Wait for currencies to be loaded
    if (currency.availableCurrencies.length > 0) {
      initializeCurrency();
    }
  }, [currency.availableCurrencies, currency.isCurrencyAvailable, dispatch, isInitialized]);

  // Listen for currency changes and sync across tabs
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'selectedCurrency' && e.newValue) {
        try {
          const newCurrency = JSON.parse(e.newValue);
          if (currency.isCurrencyAvailable(newCurrency.currency_code)) {
            dispatch(setSelectedCurrency(newCurrency));
          }
        } catch (error) {
          console.warn('Failed to sync currency from storage:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [currency.isCurrencyAvailable, dispatch]);

  // Provide global currency state and functions
  const contextValue = {
    ...currency,
    isInitialized,
    multiCurrencyEnabled,
  };

  return (
    <CurrencyContext.Provider value={contextValue}>
      {children}
    </CurrencyContext.Provider>
  );
};