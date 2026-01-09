import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useCurrency } from "../../hooks/useCurrency";
import {
  selectSelectedCurrency,
  setSelectedCurrency,
} from "../../redux/slices/currencySlice";

/**
 * Global Currency Synchronizer
 * Ensures all components across the app use the same currency
 * Handles synchronization between tabs, localStorage, and Redux
 * Manages location-based currency detection and global state updates
 */
const CurrencySynchronizer = () => {
  const dispatch = useDispatch();
  const { currentCurrency, availableCurrencies } = useCurrency();
  const selectedCurrency = useSelector(selectSelectedCurrency);
  const syncTimeoutRef = useRef(null);

  // Sync currency across browser tabs using localStorage events
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'selectedCurrency' && e.newValue) {
        try {
          const newCurrency = JSON.parse(e.newValue);
          
          // Verify currency is still available
          const isAvailable = availableCurrencies.find(c => c.currency_code === newCurrency.currency_code);
          
          if (isAvailable && (!selectedCurrency || selectedCurrency.currency_code !== newCurrency.currency_code)) {
            dispatch(setSelectedCurrency(newCurrency));
            
            // Trigger global currency change event for components
            window.dispatchEvent(new CustomEvent('currencyChanged', {
              detail: { 
                oldCurrency: selectedCurrency,
                newCurrency: newCurrency,
                source: 'cross_tab_sync'
              }
            }));

            // Force re-render of all price components
            window.dispatchEvent(new CustomEvent('globalCurrencyUpdate', {
              detail: {
                currency: newCurrency,
                timestamp: Date.now(),
                source: 'cross_tab_sync'
              }
            }));
          }
        } catch (error) {
          console.warn('Failed to sync currency from storage:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [availableCurrencies, selectedCurrency, dispatch]);

  // Sync localStorage when Redux state changes
  useEffect(() => {
    if (selectedCurrency) {
      const storedCurrency = localStorage.getItem('selectedCurrency');
      
      try {
        const parsedStored = storedCurrency ? JSON.parse(storedCurrency) : null;
        
        if (!parsedStored || parsedStored.currency_code !== selectedCurrency.currency_code) {
          localStorage.setItem('selectedCurrency', JSON.stringify(selectedCurrency));
        }
      } catch (error) {
        // If stored currency is corrupted, overwrite it
        localStorage.setItem('selectedCurrency', JSON.stringify(selectedCurrency));
      }
    }
  }, [selectedCurrency]);

  // Global currency update event dispatcher
  useEffect(() => {
    if (selectedCurrency) {
      // Clear any pending sync timeout
      if (syncTimeoutRef.current) {
        clearTimeout(syncTimeoutRef.current);
      }

      // Debounce global updates to prevent excessive re-renders
      syncTimeoutRef.current = setTimeout(() => {
        // Dispatch custom event for components that need to update
        const event = new CustomEvent('globalCurrencyUpdate', {
          detail: {
            currency: selectedCurrency,
            timestamp: Date.now(),
            source: 'redux_state_change'
          }
        });
        
        window.dispatchEvent(event);
        
        // Also trigger a resize event to force re-calculation in some components
        setTimeout(() => {
          window.dispatchEvent(new Event('resize'));
        }, 50);
      }, 100);
    }

    return () => {
      if (syncTimeoutRef.current) {
        clearTimeout(syncTimeoutRef.current);
      }
    };
  }, [selectedCurrency]);

  // Handle page visibility change (when user switches tabs and comes back)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden && selectedCurrency) {
        // Re-sync currency when page becomes visible
        const storedCurrency = localStorage.getItem('selectedCurrency');
        
        if (storedCurrency) {
          try {
            const parsedCurrency = JSON.parse(storedCurrency);
            
            if (parsedCurrency.currency_code !== selectedCurrency.currency_code) {
              const isAvailable = availableCurrencies.find(c => c.currency_code === parsedCurrency.currency_code);
              
              if (isAvailable) {
                dispatch(setSelectedCurrency(parsedCurrency));
                
                // Trigger global update
                window.dispatchEvent(new CustomEvent('currencyChanged', {
                  detail: { 
                    oldCurrency: selectedCurrency,
                    newCurrency: parsedCurrency,
                    source: 'visibility_sync'
                  }
                }));
              }
            }
          } catch (error) {
            console.warn('Failed to sync currency on visibility change:', error);
          }
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [selectedCurrency, availableCurrencies, dispatch]);

  // Handle browser focus events (when user clicks on the browser window)
  useEffect(() => {
    const handleFocus = () => {
      if (selectedCurrency) {
        // Force a global currency update when window gains focus
        window.dispatchEvent(new CustomEvent('globalCurrencyUpdate', {
          detail: {
            currency: selectedCurrency,
            timestamp: Date.now(),
            source: 'window_focus'
          }
        }));
      }
    };

    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [selectedCurrency]);

  // Handle beforeunload to ensure currency is saved
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (selectedCurrency) {
        localStorage.setItem('selectedCurrency', JSON.stringify(selectedCurrency));
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [selectedCurrency]);

  // Initialize currency from localStorage on first load
  useEffect(() => {
    const initializeCurrency = () => {
      try {
        const savedCurrency = localStorage.getItem('selectedCurrency');
        
        if (savedCurrency && !selectedCurrency && availableCurrencies.length > 0) {
          const parsedCurrency = JSON.parse(savedCurrency);
          
          // Verify the saved currency is still available
          const isAvailable = availableCurrencies.find(c => c.currency_code === parsedCurrency.currency_code);
          
          if (isAvailable) {
            dispatch(setSelectedCurrency(parsedCurrency));
          }
        }
      } catch (error) {
        console.warn('Failed to initialize currency from localStorage:', error);
      }
    };

    // Only initialize if we have currencies loaded but no selected currency
    if (availableCurrencies.length > 0 && !selectedCurrency) {
      initializeCurrency();
    }
  }, [availableCurrencies, selectedCurrency, dispatch]);

  // This component doesn't render anything - it's purely for synchronization
  return null;
};

export default CurrencySynchronizer;