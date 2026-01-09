import React, { useState } from "react";
import {
  Box,
  Typography,
  Collapse,
  IconButton,
  Tooltip,
  Chip,
  Stack,
} from "@mui/material";
import { ExpandMore, ExpandLess, CurrencyExchange } from "@mui/icons-material";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import {
  selectSelectedCurrency,
  selectAvailableCurrencies,
  selectExchangeRates,
} from "../../redux/slices/currencySlice";
import {
  formatPriceWithCurrency,
  convertCurrency,
  getCurrencyByCurrencyCode,
} from "../../helper-functions/currencyHelpers";

const MultiCurrencyPrice = ({ 
  amount, 
  baseCurrency, 
  showOnlySelected = false,
  maxCurrencies = 3,
  variant = "body2",
  showExchangeRates = false 
}) => {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);
  
  const selectedCurrency = useSelector(selectSelectedCurrency);
  const availableCurrencies = useSelector(selectAvailableCurrencies);
  const exchangeRates = useSelector(selectExchangeRates);
  
  if (!amount || !availableCurrencies || availableCurrencies.length <= 1) {
    return null;
  }

  // If showing only selected currency
  if (showOnlySelected && selectedCurrency) {
    const convertedAmount = convertCurrency(
      amount, 
      baseCurrency, 
      selectedCurrency.currency_code, 
      exchangeRates
    );
    
    return (
      <Typography variant={variant} fontWeight="600">
        {formatPriceWithCurrency(convertedAmount, selectedCurrency)}
      </Typography>
    );
  }

  // Get currencies to display
  const currenciesToShow = availableCurrencies.filter(
    currency => currency.currency_code !== baseCurrency
  );

  const primaryCurrencies = currenciesToShow.slice(0, maxCurrencies);
  const remainingCurrencies = currenciesToShow.slice(maxCurrencies);

  const renderCurrencyPrice = (currency, isExpanded = false) => {
    const convertedAmount = convertCurrency(
      amount, 
      baseCurrency, 
      currency.currency_code, 
      exchangeRates
    );

    const exchangeRate = exchangeRates[currency.currency_code] / exchangeRates[baseCurrency];

    return (
      <Box 
        key={currency.currency_code}
        display="flex" 
        alignItems="center" 
        justifyContent="space-between"
        py={0.5}
      >
        <Typography 
          variant={isExpanded ? "body2" : variant} 
          color={currency.currency_code === selectedCurrency?.currency_code ? "primary" : "text.secondary"}
          fontWeight={currency.currency_code === selectedCurrency?.currency_code ? "600" : "400"}
        >
          {formatPriceWithCurrency(convertedAmount, currency)}
        </Typography>
        
        {showExchangeRates && (
          <Tooltip title={t("Exchange Rate")}>
            <Chip
              label={`1:${exchangeRate.toFixed(4)}`}
              size="small"
              variant="outlined"
              sx={{ ml: 1, fontSize: "0.7rem" }}
            />
          </Tooltip>
        )}
        
        {currency.currency_code === selectedCurrency?.currency_code && (
          <Chip
            label={t("Selected")}
            size="small"
            color="primary"
            variant="filled"
            sx={{ ml: 1, fontSize: "0.7rem" }}
          />
        )}
      </Box>
    );
  };

  return (
    <Box>
      {/* Base currency price */}
      <Typography variant={variant} fontWeight="600" color="text.primary">
        {formatPriceWithCurrency(
          amount, 
          getCurrencyByCurrencyCode(baseCurrency, availableCurrencies)
        )}
      </Typography>

      {/* Primary currencies */}
      <Stack spacing={0.5} mt={1}>
        {primaryCurrencies.map(currency => renderCurrencyPrice(currency))}
      </Stack>

      {/* Expand/Collapse for remaining currencies */}
      {remainingCurrencies.length > 0 && (
        <>
          <Box display="flex" alignItems="center" mt={1}>
            <IconButton
              size="small"
              onClick={() => setExpanded(!expanded)}
              sx={{ p: 0.5 }}
            >
              {expanded ? <ExpandLess /> : <ExpandMore />}
            </IconButton>
            <Typography variant="caption" color="text.secondary" ml={0.5}>
              {expanded 
                ? t("Show less currencies") 
                : t("Show {{count}} more currencies", { count: remainingCurrencies.length })
              }
            </Typography>
          </Box>

          <Collapse in={expanded}>
            <Stack spacing={0.5} mt={1}>
              {remainingCurrencies.map(currency => renderCurrencyPrice(currency, true))}
            </Stack>
          </Collapse>
        </>
      )}

      {/* Exchange rate info */}
      {showExchangeRates && (
        <Box display="flex" alignItems="center" mt={1}>
          <CurrencyExchange fontSize="small" color="action" />
          <Typography variant="caption" color="text.secondary" ml={0.5}>
            {t("Rates updated")} {new Date().toLocaleTimeString()}
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default MultiCurrencyPrice;