import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Chip,
  Alert,
  CircularProgress,
} from "@mui/material";
import { LocationOn, CurrencyExchange } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { toast } from "react-hot-toast";
import { useGetCurrencySuggestion } from "../../api-manage/hooks/react-query/currency/useGetCurrencySuggestion";
import { useSetUserCurrency } from "../../api-manage/hooks/react-query/currency/useSetUserCurrency";
import {
  selectSelectedCurrency,
  selectMultiCurrencyStatus,
  setSelectedCurrency,
} from "../../redux/slices/currencySlice";

const LocationCurrencyDetector = ({ 
  autoDetect = true, 
  showDialog = true,
  onSuggestion = null 
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  
  const selectedCurrency = useSelector(selectSelectedCurrency);
  const multiCurrencyEnabled = useSelector(selectMultiCurrencyStatus);
  
  const [suggestion, setSuggestion] = useState(null);
  const [showSuggestionDialog, setShowSuggestionDialog] = useState(false);
  const [locationPermissionDenied, setLocationPermissionDenied] = useState(false);
  const [hasCheckedLocation, setHasCheckedLocation] = useState(false);
  
  const { mutate: getCurrencySuggestion, isLoading: suggestionLoading } = useGetCurrencySuggestion();
  const { mutate: setUserCurrency, isLoading: settingCurrency } = useSetUserCurrency();

  // Check if we should detect location
  useEffect(() => {
    if (!multiCurrencyEnabled || !autoDetect || hasCheckedLocation) {
      return;
    }

    // Check if user has already been asked (store in localStorage)
    const lastSuggestionCheck = localStorage.getItem('last_currency_suggestion_check');
    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000; // 24 hours

    if (lastSuggestionCheck && (now - parseInt(lastSuggestionCheck)) < oneDay) {
      setHasCheckedLocation(true);
      return;
    }

    detectLocationAndSuggestCurrency();
  }, [multiCurrencyEnabled, autoDetect, hasCheckedLocation]);

  const detectLocationAndSuggestCurrency = () => {
    if (!navigator.geolocation) {
      // Fallback to IP-based detection
      detectCurrencyByIP();
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        detectCurrencyByCoordinates(latitude, longitude);
      },
      (error) => {
        console.warn('Geolocation error:', error);
        setLocationPermissionDenied(true);
        // Fallback to IP-based detection
        detectCurrencyByIP();
      },
      {
        timeout: 10000,
        enableHighAccuracy: false,
        maximumAge: 300000 // 5 minutes
      }
    );
  };

  const detectCurrencyByCoordinates = (latitude, longitude) => {
    const guestId = localStorage.getItem('guest_id');
    
    getCurrencySuggestion(
      {
        latitude,
        longitude,
        guest_id: guestId,
      },
      {
        onSuccess: (data) => {
          handleSuggestionResponse(data);
        },
        onError: (error) => {
          console.error('Failed to get currency suggestion:', error);
          // Fallback to IP-based detection
          detectCurrencyByIP();
        },
      }
    );
  };

  const detectCurrencyByIP = () => {
    const guestId = localStorage.getItem('guest_id');
    
    getCurrencySuggestion(
      {
        guest_id: guestId,
      },
      {
        onSuccess: (data) => {
          handleSuggestionResponse(data);
        },
        onError: (error) => {
          console.error('Failed to get currency suggestion by IP:', error);
          setHasCheckedLocation(true);
        },
      }
    );
  };

  const handleSuggestionResponse = (data) => {
    setHasCheckedLocation(true);
    localStorage.setItem('last_currency_suggestion_check', Date.now().toString());

    if (data.should_suggest && data.suggested_currency) {
      setSuggestion(data);
      
      if (showDialog) {
        setShowSuggestionDialog(true);
      }
      
      if (onSuggestion) {
        onSuggestion(data);
      }
    }
  };

  const handleAcceptSuggestion = () => {
    if (!suggestion?.suggested_currency) return;

    const guestId = localStorage.getItem('guest_id');
    
    setUserCurrency(
      {
        currency_code: suggestion.suggested_currency.currency_code,
        guest_id: guestId,
      },
      {
        onSuccess: () => {
          dispatch(setSelectedCurrency(suggestion.suggested_currency));
          toast.success(t("Currency updated to {{currency}}", { 
            currency: suggestion.suggested_currency.currency_code 
          }));
          setShowSuggestionDialog(false);
        },
        onError: (error) => {
          console.error("Failed to update currency:", error);
          toast.error(t("Failed to update currency"));
        },
      }
    );
  };

  const handleDeclineSuggestion = () => {
    setShowSuggestionDialog(false);
    // Remember user declined for this session
    sessionStorage.setItem('currency_suggestion_declined', 'true');
  };

  const manualDetection = () => {
    setHasCheckedLocation(false);
    detectLocationAndSuggestCurrency();
  };

  if (!multiCurrencyEnabled) {
    return null;
  }

  return (
    <>
      {/* Manual detection button (optional) */}
      {!autoDetect && (
        <Button
          variant="outlined"
          size="small"
          startIcon={<LocationOn />}
          onClick={manualDetection}
          disabled={suggestionLoading}
        >
          {suggestionLoading ? (
            <CircularProgress size={16} />
          ) : (
            t("Detect Local Currency")
          )}
        </Button>
      )}

      {/* Location permission denied alert */}
      {locationPermissionDenied && (
        <Alert 
          severity="info" 
          sx={{ mb: 2 }}
          action={
            <Button size="small" onClick={manualDetection}>
              {t("Try Again")}
            </Button>
          }
        >
          {t("Location access denied. Using IP-based currency detection.")}
        </Alert>
      )}

      {/* Currency suggestion dialog */}
      <Dialog
        open={showSuggestionDialog}
        onClose={handleDeclineSuggestion}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box display="flex" alignItems="center" gap={1}>
            <CurrencyExchange color="primary" />
            <Typography variant="h6">
              {t("Currency Suggestion")}
            </Typography>
          </Box>
        </DialogTitle>
        
        <DialogContent>
          {suggestion && (
            <Box>
              <Typography variant="body1" gutterBottom>
                {suggestion.message}
              </Typography>
              
              <Box display="flex" alignItems="center" gap={2} mt={2} mb={2}>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    {t("Current Currency")}
                  </Typography>
                  <Chip
                    label={`${suggestion.current_currency?.currency_symbol} ${suggestion.current_currency?.currency_code}`}
                    variant="outlined"
                    size="small"
                  />
                </Box>
                
                <Typography variant="h6" color="text.secondary">
                  →
                </Typography>
                
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    {t("Suggested Currency")}
                  </Typography>
                  <Chip
                    label={`${suggestion.suggested_currency?.currency_symbol} ${suggestion.suggested_currency?.currency_code}`}
                    color="primary"
                    size="small"
                  />
                </Box>
              </Box>

              {suggestion.location_info && (
                <Box mt={2}>
                  <Typography variant="caption" color="text.secondary">
                    {t("Detected Location")}: {suggestion.location_info.country}
                  </Typography>
                </Box>
              )}
            </Box>
          )}
        </DialogContent>
        
        <DialogActions>
          <Button 
            onClick={handleDeclineSuggestion}
            disabled={settingCurrency}
          >
            {t("Keep Current")}
          </Button>
          <Button
            onClick={handleAcceptSuggestion}
            variant="contained"
            disabled={settingCurrency}
            startIcon={settingCurrency ? <CircularProgress size={16} /> : null}
          >
            {settingCurrency ? t("Updating...") : t("Switch Currency")}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default LocationCurrencyDetector;