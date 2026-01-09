import React, { useState, useEffect } from "react";
import {
  FormControl,
  Select,
  MenuItem,
  Box,
  Typography,
  Chip,
  Tooltip,
  CircularProgress,
} from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { toast } from "react-hot-toast";
import {
  selectSelectedCurrency,
  selectAvailableCurrencies,
  selectCurrencyLoading,
  selectMultiCurrencyStatus,
  setSelectedCurrency,
} from "../../redux/slices/currencySlice";
import { useSetUserCurrency } from "../../api-manage/hooks/react-query/currency/useSetUserCurrency";
import { useCurrency } from "../../hooks/useCurrency";

const CurrencySelector = ({ 
  variant = "outlined", 
  size = "small", 
  showExchangeRate = false,
  disabled = false,
  fullWidth = false,
  showCountry = true,
  showDefault = true 
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  
  const selectedCurrency = useSelector(selectSelectedCurrency);
  const availableCurrencies = useSelector(selectAvailableCurrencies);
  const isLoading = useSelector(selectCurrencyLoading);
  const multiCurrencyEnabled = useSelector(selectMultiCurrencyStatus);
  
  const [isChanging, setIsChanging] = useState(false);
  const [updateKey, setUpdateKey] = useState(0);
  
  const { changeCurrency } = useCurrency();
  const { mutate: setUserCurrency } = useSetUserCurrency();

  // Listen for global currency updates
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
  
  const handleCurrencyChange = (event) => {
    const newCurrencyCode = event.target.value;
    const newCurrency = availableCurrencies.find(c => c.currency_code === newCurrencyCode);
    
    if (!newCurrency) return;
    
    setIsChanging(true);
    
    // Use the global currency change function
    const success = changeCurrency(newCurrencyCode);
    
    if (success) {
      toast.success(t("Currency updated to {{currency}}", { currency: newCurrencyCode }));
    } else {
      toast.error(t("Failed to update currency"));
    }
    
    setIsChanging(false);
  };

  // Don't show if multi-currency is disabled or only one currency
  if (!multiCurrencyEnabled || !availableCurrencies || availableCurrencies.length <= 1) {
    return null;
  }

  return (
    <FormControl 
      variant={variant} 
      size={size} 
      fullWidth={fullWidth} 
      disabled={disabled || isLoading}
      key={`currency-selector-${selectedCurrency?.currency_code}-${updateKey}`}
    >
      <Select
        value={selectedCurrency?.currency_code || ""}
        onChange={handleCurrencyChange}
        displayEmpty
        renderValue={(selected) => {
          if (!selected) return t("Select Currency");
          
          const currency = availableCurrencies.find(c => c.currency_code === selected);
          if (!currency) return selected;
          
          return (
            <Box display="flex" alignItems="center" gap={1}>
              <Typography variant="body2" fontWeight="500">
                {currency.currency_symbol} {currency.currency_code}
              </Typography>
              {(isChanging || isLoading) && <CircularProgress size={16} />}
            </Box>
          );
        }}
        sx={{
          minWidth: 120,
          "& .MuiSelect-select": {
            display: "flex",
            alignItems: "center",
            gap: 1,
          },
        }}
      >
        {availableCurrencies.map((currency) => (
          <MenuItem key={currency.currency_code} value={currency.currency_code}>
            <Box display="flex" alignItems="center" justifyContent="space-between" width="100%">
              <Box display="flex" alignItems="center" gap={1}>
                <Typography variant="body2" fontWeight="500">
                  {currency.currency_symbol} {currency.currency_code}
                </Typography>
                {showCountry && currency.country && (
                  <Typography variant="caption" color="text.secondary">
                    {currency.country}
                  </Typography>
                )}
              </Box>
              
              <Box display="flex" alignItems="center" gap={0.5}>
                {showExchangeRate && currency.exchange_rate && currency.exchange_rate !== 1 && (
                  <Tooltip title={t("Exchange Rate to Base Currency")}>
                    <Chip
                      label={`1:${parseFloat(currency.exchange_rate).toFixed(4)}`}
                      size="small"
                      variant="outlined"
                      sx={{ fontSize: '0.7rem' }}
                    />
                  </Tooltip>
                )}
                
                {showDefault && currency.is_default && (
                  <Chip
                    label={t("Default")}
                    size="small"
                    color="primary"
                    variant="outlined"
                    sx={{ fontSize: '0.7rem' }}
                  />
                )}
              </Box>
            </Box>
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default CurrencySelector;