import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedCurrency: null,
  availableCurrencies: [],
  defaultCurrency: null,
  exchangeRates: {},
  multiCurrencyStatus: false,
  isLoading: false,
  error: null,
};

export const currencySlice = createSlice({
  name: "currency",
  initialState,
  reducers: {
    setSelectedCurrency: (state, action) => {
      state.selectedCurrency = action.payload;
      // Store in localStorage for persistence
      if (typeof window !== 'undefined') {
        localStorage.setItem('selectedCurrency', JSON.stringify(action.payload));
      }
    },
    setAvailableCurrencies: (state, action) => {
      state.availableCurrencies = action.payload;
    },
    setDefaultCurrency: (state, action) => {
      state.defaultCurrency = action.payload;
      // If no currency is selected, use default
      if (!state.selectedCurrency) {
        state.selectedCurrency = action.payload;
      }
    },
    setExchangeRates: (state, action) => {
      state.exchangeRates = action.payload;
    },
    setMultiCurrencyStatus: (state, action) => {
      state.multiCurrencyStatus = action.payload;
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    initializeCurrency: (state, action) => {
      const { currencies, defaultCurrency, multiCurrencyStatus } = action.payload;
      
      state.availableCurrencies = currencies || [];
      state.defaultCurrency = defaultCurrency;
      state.multiCurrencyStatus = multiCurrencyStatus;
      
      // Try to get saved currency from localStorage
      if (typeof window !== 'undefined') {
        const savedCurrency = localStorage.getItem('selectedCurrency');
        if (savedCurrency) {
          try {
            const parsedCurrency = JSON.parse(savedCurrency);
            // Verify the saved currency is still available
            const isAvailable = currencies?.find(c => c.currency_code === parsedCurrency.currency_code);
            if (isAvailable) {
              state.selectedCurrency = parsedCurrency;
            } else {
              state.selectedCurrency = defaultCurrency;
            }
          } catch (error) {
            state.selectedCurrency = defaultCurrency;
          }
        } else {
          state.selectedCurrency = defaultCurrency;
        }
      } else {
        state.selectedCurrency = defaultCurrency;
      }
    },
    convertPrice: (state, action) => {
      const { amount, fromCurrency, toCurrency } = action.payload;
      
      if (fromCurrency === toCurrency) {
        return amount;
      }
      
      const fromRate = state.exchangeRates[fromCurrency] || 1;
      const toRate = state.exchangeRates[toCurrency] || 1;
      
      // Convert to base currency first, then to target currency
      const baseAmount = amount / fromRate;
      return baseAmount * toRate;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setSelectedCurrency,
  setAvailableCurrencies,
  setDefaultCurrency,
  setExchangeRates,
  setMultiCurrencyStatus,
  setLoading,
  setError,
  initializeCurrency,
  convertPrice,
  clearError,
} = currencySlice.actions;

// Selectors
export const selectSelectedCurrency = (state) => state.currency.selectedCurrency;
export const selectAvailableCurrencies = (state) => state.currency.availableCurrencies;
export const selectDefaultCurrency = (state) => state.currency.defaultCurrency;
export const selectExchangeRates = (state) => state.currency.exchangeRates;
export const selectMultiCurrencyStatus = (state) => state.currency.multiCurrencyStatus;
export const selectCurrencyLoading = (state) => state.currency.isLoading;
export const selectCurrencyError = (state) => state.currency.error;

export default currencySlice.reducer;