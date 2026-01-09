import React, { useState, useEffect } from "react";
import {
  Alert,
  Button,
  Box,
  Chip,
  Collapse,
  IconButton,
} from "@mui/material";
import { Close, LocationOn } from "@mui/icons-material";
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

const CurrencyLocationBanner = ({ 
  position = "top", // top, bottom, fixed
  autoHide = true,
  hideDelay = 10000 // 10 seconds
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  
  const selectedCurrency = useSelector(selectSelectedCurrency);
  const multiCurrencyEnabled = useSelector(selectMultiCurrencyStatus);
  
  const [suggestion, setSuggestion] = useState(null);
  const [showBanner, setShowBanner] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  
  const { mutate: getCurrencySuggestion, isLoading: suggestionLoading } = useGetCurrencySuggestion();
  const { mutate: setUserCurrency, isLoading: settingCurrency } = useSetUserCurrency();

  useEffect(() => {
    if (!multiCurrencyEnabled || dismissed) {
      return;
    }

    // Check if banner was already dismissed today
    const dismissedToday = localStorage.getItem('currency_banner_dismissed_date');
    const today = new Date().toDateString();
    
    if (dismissedToday === today) {
      return;
    }

    // Get location and check for currency suggestion
    checkLocationCurrency();
  }, [multiCurrencyEnabled, dismissed]);

  useEffect(() => {
    if (showBanner && autoHide) {
      const timer = setTimeout(() => {
        setShowBanner(false);
      }, hideDelay);

      return () => clearTimeout(timer);
    }
  }, [showBanner, autoHide, hideDelay]);

  const checkLocationCurrency = () => {
    if (!navigator.geolocation) {
      checkCurrencyByIP();
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        checkCurrencyByCoordinates(latitude, longitude);
      },
      () => {
        checkCurrencyByIP();
      },
      { timeout: 5000, enableHighAccuracy: false }
    );
  };

  const checkCurrencyByCoordinates = (latitude, longitude) => {
    const guestId = localStorage.getItem('guest_id');
    
    getCurrencySuggestion(
      {
        latitude,
        longitude,
        guest_id: guestId,
      },
      {
        onSuccess: (data) => {
          if (data.should_suggest && data.suggested_currency) {
            setSuggestion(data);
            setShowBanner(true);
          }
        },
        onError: () => {
          checkCurrencyByIP();
        },
      }
    );
  };

  const checkCurrencyByIP = () => {
    const guestId = localStorage.getItem('guest_id');
    
    getCurrencySuggestion(
      {
        guest_id: guestId,
      },
      {
        onSuccess: (data) => {
          if (data.should_suggest && data.suggested_currency) {
            setSuggestion(data);
            setShowBanner(true);
          }
        },
        onError: (error) => {
          console.error('Failed to get currency suggestion:', error);
        },
      }
    );
  };

  const handleSwitchCurrency = () => {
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
          setShowBanner(false);
          setDismissed(true);
        },
        onError: (error) => {
          console.error("Failed to update currency:", error);
          toast.error(t("Failed to update currency"));
        },
      }
    );
  };

  const handleDismiss = () => {
    setShowBanner(false);
    setDismissed(true);
    // Remember dismissal for today
    localStorage.setItem('currency_banner_dismissed_date', new Date().toDateString());
  };

  if (!multiCurrencyEnabled || !suggestion || dismissed) {
    return null;
  }

  const bannerContent = (
    <Alert
      severity="info"
      icon={<LocationOn />}
      action={
        <Box display="flex" alignItems="center" gap={1}>
          <Button
            size="small"
            variant="contained"
            onClick={handleSwitchCurrency}
            disabled={settingCurrency}
          >
            {settingCurrency ? t("Updating...") : t("Switch")}
          </Button>
          <IconButton
            size="small"
            onClick={handleDismiss}
            disabled={settingCurrency}
          >
            <Close fontSize="small" />
          </IconButton>
        </Box>
      }
      sx={{
        position: position === 'fixed' ? 'fixed' : 'relative',
        top: position === 'fixed' || position === 'top' ? 0 : 'auto',
        bottom: position === 'bottom' ? 0 : 'auto',
        left: position === 'fixed' ? 0 : 'auto',
        right: position === 'fixed' ? 0 : 'auto',
        zIndex: position === 'fixed' ? 1300 : 'auto',
        borderRadius: position === 'fixed' ? 0 : undefined,
      }}
    >
      <Box display="flex" alignItems="center" gap={1} flexWrap="wrap">
        <span>
          {t("We detected you're in")} <strong>{suggestion.location_info?.country}</strong>.
        </span>
        <span>{t("Switch to")}</span>
        <Chip
          label={`${suggestion.suggested_currency.currency_symbol} ${suggestion.suggested_currency.currency_code}`}
          size="small"
          color="primary"
          variant="outlined"
        />
        <span>?</span>
      </Box>
    </Alert>
  );

  return (
    <Collapse in={showBanner}>
      {bannerContent}
    </Collapse>
  );
};

export default CurrencyLocationBanner;