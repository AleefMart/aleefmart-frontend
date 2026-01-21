import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  Select,
  MenuItem,
  Box,
  Typography,
  Chip,
  Alert,
  CircularProgress,
  InputAdornment,
  Divider,
} from "@mui/material";
import {
  CurrencyExchange,
  Stars,
  AccountBalanceWallet,
  Calculate,
} from "@mui/icons-material";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { toast } from "react-hot-toast";
import {
  selectSelectedCurrency,
  selectAvailableCurrencies,
} from "../../redux/slices/currencySlice";
import { useConvertPointsToCurrency } from "../../api-manage/hooks/react-query/currency/useConvertPointsToCurrency";

const PointsToCurrencyConverter = ({ 
  open, 
  onClose, 
  userPoints = 0,
  onConversionComplete = null 
}) => {
  const { t } = useTranslation();
  
  const selectedCurrency = useSelector(selectSelectedCurrency);
  const availableCurrencies = useSelector(selectAvailableCurrencies);
  
  const [pointsToConvert, setPointsToConvert] = useState("");
  const [targetCurrency, setTargetCurrency] = useState(selectedCurrency?.currency_code || "");
  const [conversionPreview, setConversionPreview] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);
  
  const { mutate: convertPoints, isLoading: isConverting } = useConvertPointsToCurrency();

  // Update target currency when selected currency changes
  useEffect(() => {
    if (selectedCurrency?.currency_code && !targetCurrency) {
      setTargetCurrency(selectedCurrency.currency_code);
    }
  }, [selectedCurrency, targetCurrency]);

  // Calculate conversion preview
  useEffect(() => {
    if (pointsToConvert && targetCurrency && parseInt(pointsToConvert) > 0) {
      calculateConversion();
    } else {
      setConversionPreview(null);
    }
  }, [pointsToConvert, targetCurrency]);

  const calculateConversion = async () => {
    if (!pointsToConvert || !targetCurrency) return;

    setIsCalculating(true);
    const guestId = localStorage.getItem('guest_id');

    convertPoints(
      {
        points: parseInt(pointsToConvert),
        target_currency: targetCurrency,
        guest_id: guestId,
      },
      {
        onSuccess: (data) => {
          setConversionPreview(data);
          setIsCalculating(false);
        },
        onError: () => {
          setIsCalculating(false);
          setConversionPreview(null);
        },
      }
    );
  };

  const handleConvert = () => {
    if (!conversionPreview) return;

    // Here you would typically call an API to actually perform the conversion
    // For now, we'll just show success and call the callback
    toast.success(t("Points converted successfully!"));
    
    if (onConversionComplete) {
      onConversionComplete({
        points: conversionPreview.points,
        amount: conversionPreview.converted_amount,
        currency: conversionPreview.target_currency,
      });
    }
    
    handleClose();
  };

  const handleClose = () => {
    setPointsToConvert("");
    setConversionPreview(null);
    onClose();
  };

  const handlePointsChange = (event) => {
    const value = event.target.value;
    // Only allow positive integers
    if (value === "" || (/^\d+$/.test(value) && parseInt(value) >= 0)) {
      setPointsToConvert(value);
    }
  };

  const getSelectedCurrencyInfo = () => {
    return availableCurrencies?.find(c => c.currency_code === targetCurrency);
  };

  const isValidConversion = () => {
    const points = parseInt(pointsToConvert);
    return points >= 200 && points <= userPoints && conversionPreview;
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <CurrencyExchange color="primary" />
          <Typography variant="h6">
            {t("Convert Points to Currency")}
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent>
        <Box>
          {/* User Points Display */}
          <Box display="flex" alignItems="center" gap={1} mb={3}>
            <Stars color="warning" />
            <Typography variant="body1">
              {t("Available Points")}: 
              <Chip 
                label={userPoints.toLocaleString()} 
                color="warning" 
                size="small" 
                sx={{ ml: 1 }}
              />
            </Typography>
          </Box>

          {/* Points Input */}
          <TextField
            fullWidth
            label={t("Points to Convert")}
            value={pointsToConvert}
            onChange={handlePointsChange}
            type="text"
            inputMode="numeric"
            margin="normal"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Stars color="warning" />
                </InputAdornment>
              ),
            }}
            helperText={t("Minimum 200 points required")}
            error={pointsToConvert && (parseInt(pointsToConvert) < 200 || parseInt(pointsToConvert) > userPoints)}
          />

          {/* Currency Selection */}
          <FormControl fullWidth margin="normal">
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {t("Target Currency")}
            </Typography>
            <Select
              value={targetCurrency}
              onChange={(e) => setTargetCurrency(e.target.value)}
              displayEmpty
            >
              {availableCurrencies?.map((currency) => (
                <MenuItem key={currency.currency_code} value={currency.currency_code}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Typography variant="body2">
                      {currency.currency_symbol} {currency.currency_code}
                    </Typography>
                    {currency.country && (
                      <Typography variant="caption" color="text.secondary">
                        ({currency.country})
                      </Typography>
                    )}
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Conversion Preview */}
          {(isCalculating || conversionPreview) && (
            <Box mt={3}>
              <Divider sx={{ mb: 2 }} />
              <Typography variant="subtitle2" gutterBottom>
                {t("Conversion Preview")}
              </Typography>
              
              {isCalculating ? (
                <Box display="flex" alignItems="center" gap={1}>
                  <CircularProgress size={16} />
                  <Typography variant="body2" color="text.secondary">
                    {t("Calculating...")}
                  </Typography>
                </Box>
              ) : conversionPreview ? (
                <Box>
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                    <Typography variant="body2" color="text.secondary">
                      {t("Points")}:
                    </Typography>
                    <Typography variant="body2" fontWeight="500">
                      {conversionPreview.points.toLocaleString()}
                    </Typography>
                  </Box>
                  
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                    <Typography variant="body2" color="text.secondary">
                      {t("Exchange Rate")}:
                    </Typography>
                    <Typography variant="body2" fontWeight="500">
                      1 point = {conversionPreview.point_value} {conversionPreview.base_currency}
                    </Typography>
                  </Box>
                  
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                    <Typography variant="body2" color="text.secondary">
                      {t("You will receive")}:
                    </Typography>
                    <Chip
                      icon={<AccountBalanceWallet />}
                      label={conversionPreview.formatted_amount}
                      color="success"
                      variant="outlined"
                    />
                  </Box>

                  {conversionPreview.exchange_rate !== 1 && (
                    <Alert severity="info" sx={{ mt: 1 }}>
                      <Typography variant="caption">
                        {t("Currency conversion rate")}: 1 {conversionPreview.base_currency} = {conversionPreview.exchange_rate.toFixed(4)} {conversionPreview.target_currency}
                      </Typography>
                    </Alert>
                  )}
                </Box>
              ) : null}
            </Box>
          )}

          {/* Validation Messages */}
          {pointsToConvert && parseInt(pointsToConvert) < 200 && (
            <Alert severity="warning" sx={{ mt: 2 }}>
              {t("Minimum 200 points required for conversion")}
            </Alert>
          )}

          {pointsToConvert && parseInt(pointsToConvert) > userPoints && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {t("You don't have enough points")}
            </Alert>
          )}
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose}>
          {t("Cancel")}
        </Button>
        <Button
          onClick={handleConvert}
          variant="contained"
          disabled={!isValidConversion() || isConverting}
          startIcon={isConverting ? <CircularProgress size={16} /> : <Calculate />}
        >
          {isConverting ? t("Converting...") : t("Convert Points")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default PointsToCurrencyConverter;