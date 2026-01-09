import React, { useEffect, useState, forwardRef } from "react";
import { useCurrency } from "../../hooks/useCurrency";

/**
 * Higher-Order Component that provides currency functionality to any component
 * Automatically re-renders when currency changes globally
 */
export const withCurrency = (WrappedComponent) => {
  const WithCurrencyComponent = forwardRef((props, ref) => {
    const currency = useCurrency();
    const [forceUpdate, setForceUpdate] = useState(0);
    
    // Listen for global currency updates
    useEffect(() => {
      const handleGlobalCurrencyUpdate = (event) => {
        // Force re-render when currency changes
        setForceUpdate(prev => prev + 1);
      };

      const handleCurrencyChanged = (event) => {
        // Force re-render when currency changes
        setForceUpdate(prev => prev + 1);
      };

      window.addEventListener('globalCurrencyUpdate', handleGlobalCurrencyUpdate);
      window.addEventListener('currencyChanged', handleCurrencyChanged);
      
      return () => {
        window.removeEventListener('globalCurrencyUpdate', handleGlobalCurrencyUpdate);
        window.removeEventListener('currencyChanged', handleCurrencyChanged);
      };
    }, []);
    
    return (
      <WrappedComponent
        {...props}
        ref={ref}
        currency={currency}
        formatPrice={currency.formatPrice}
        getFormattedPrice={currency.getFormattedPrice}
        currentCurrency={currency.currentCurrency}
        changeCurrency={currency.changeCurrency}
        convertToCurrentCurrency={currency.convertToCurrentCurrency}
        getCurrencySymbol={currency.getCurrencySymbol}
        // Add force update key to ensure re-render
        key={`currency-${currency.currentCurrency?.currency_code}-${forceUpdate}`}
      />
    );
  });

  WithCurrencyComponent.displayName = `withCurrency(${WrappedComponent.displayName || WrappedComponent.name})`;
  
  return WithCurrencyComponent;
};

/**
 * Hook that forces component re-render when currency changes
 * Use this in functional components that need to update when currency changes
 */
export const useCurrencyUpdate = () => {
  const [updateKey, setUpdateKey] = useState(0);
  
  useEffect(() => {
    const handleGlobalCurrencyUpdate = () => {
      setUpdateKey(prev => prev + 1);
    };

    const handleCurrencyChanged = () => {
      setUpdateKey(prev => prev + 1);
    };

    window.addEventListener('globalCurrencyUpdate', handleGlobalCurrencyUpdate);
    window.addEventListener('currencyChanged', handleCurrencyChanged);
    
    return () => {
      window.removeEventListener('globalCurrencyUpdate', handleGlobalCurrencyUpdate);
      window.removeEventListener('currencyChanged', handleCurrencyChanged);
    };
  }, []);
  
  return updateKey;
};