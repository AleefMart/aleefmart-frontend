import React, { useState, useEffect } from 'react';
import {
  Box,
  Menu,
  MenuItem,
  Stack,
  Typography,
  CircularProgress,
  alpha
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedCountry } from '../../../redux/slices/configData';
import { store } from '../../../redux/store';
import toast from 'react-hot-toast';

const CountrySelector = () => {
  const dispatch = useDispatch();
  const { selectedCountry } = useSelector((state) => state.configData);
  const [anchorEl, setAnchorEl] = useState(null);
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const open = Boolean(anchorEl);

  // Load countries when dropdown opens
  const handleClick = async (event) => {
    setAnchorEl(event.currentTarget);
    if (countries.length === 0) {
      await fetchCountries();
    }
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const fetchCountries = async () => {
    setLoading(true);
    try {
      // Hardcoded countries for now - will use API later
      const hardcodedCountries = [
        {
          "id": 18,
          "iso2": "BD",
          "name": "Bangladesh",
          "currency_code": "BDT",
          "currency_symbol": "৳",
          "flag_url": "https://flagcdn.com/w320/bd.png"
        },
        {
          "id": 102,
          "iso2": "IN",
          "name": "India",
          "currency_code": "INR",
          "currency_symbol": "₹",
          "flag_url": "https://flagcdn.com/w320/in.png"
        },
        {
          "id": 167,
          "iso2": "PK",
          "name": "Pakistan",
          "currency_code": "PKR",
          "currency_symbol": "₨",
          "flag_url": "https://flagcdn.com/w320/pk.png"
        },
        {
          "id": 234,
          "iso2": "AE",
          "name": "United Arab Emirates",
          "currency_code": "AED",
          "currency_symbol": "د.إ",
          "flag_url": "https://flagcdn.com/w320/ae.png"
        },
        {
          "id": 236,
          "iso2": "US",
          "name": "United States",
          "currency_code": "USD",
          "currency_symbol": "$",
          "flag_url": "https://flagcdn.com/w320/us.png"
        }
      ];
      
      setCountries(hardcodedCountries);
      console.log('Countries loaded (hardcoded):', hardcodedCountries.length);
      
      // TODO: Replace with API call later
      // const response = await MainApi.get('/api/v1/countries');
      // if (response.data) {
      //   setCountries(response.data);
      // }
    } catch (error) {
      console.error('Error loading countries:', error);
      toast.error('Failed to load countries');
    } finally {
      setLoading(false);
    }
  };

  const handleCountrySelect = async (country) => {
    try {
      console.log('🔄 Switching to country:', country);
      
      // Get exchange rate from currencies in Redux
      const stores = store?.getState();
      const { currencies } = stores?.configData;
      
      let exchangeRate = 1;
      if (currencies && Array.isArray(currencies) && currencies.length > 0) {
        const currencyData = currencies.find(c => c.currency_code === country.currency_code);
        if (currencyData && currencyData.exchange_rate) {
          exchangeRate = currencyData.exchange_rate;
          console.log('✅ Found exchange rate for', country.currency_code, ':', exchangeRate);
        } else {
          console.warn('⚠️ Exchange rate not found for', country.currency_code);
        }
      }

      const countryWithRate = {
        iso2: country.iso2,
        name: country.name,
        flag_url: country.flag_url,
        currency_code: country.currency_code,
        currency_symbol: country.currency_symbol,
        exchange_rate: exchangeRate
      };

      console.log('💾 Saving country with exchange rate:', countryWithRate);

      // Update Redux state
      dispatch(setSelectedCountry(countryWithRate));

      // Store in localStorage for persistence
      localStorage.setItem('selected_country', JSON.stringify(countryWithRate));

      toast.success(`Switched to ${country.name}`);
      handleClose();
      
      // Reload page to apply currency changes
      window.location.reload();
    } catch (error) {
      console.error('❌ Error switching country:', error);
      toast.error('Failed to switch country');
    }
  };

  // Load selected country from localStorage on mount or auto-detect
  useEffect(() => {
    const initializeCountry = async () => {
      console.log('🚀 Initializing country selector...');
      console.log('Current selectedCountry from Redux:', selectedCountry);
      
      const storedCountry = localStorage.getItem('selected_country');
      console.log('Stored country in localStorage:', storedCountry);
      
      if (storedCountry && !selectedCountry) {
        try {
          const parsed = JSON.parse(storedCountry);
          console.log('✅ Loading country from localStorage:', parsed);
          dispatch(setSelectedCountry(parsed));
        } catch (e) {
          console.error('❌ Failed to parse stored country:', e);
          await autoDetectCountry();
        }
      } else if (!selectedCountry) {
        console.log('🔍 No stored country, starting auto-detection...');
        // Auto-detect user's country
        await autoDetectCountry();
      } else {
        console.log('✅ Country already set in Redux:', selectedCountry);
      }
    };
    
    initializeCountry();
  }, []);

  const autoDetectCountry = async () => {
    const hardcodedCountries = [
      {
        "id": 18,
        "iso2": "BD",
        "name": "Bangladesh",
        "currency_code": "BDT",
        "currency_symbol": "৳",
        "flag_url": "https://flagcdn.com/w320/bd.png"
      },
      {
        "id": 102,
        "iso2": "IN",
        "name": "India",
        "currency_code": "INR",
        "currency_symbol": "₹",
        "flag_url": "https://flagcdn.com/w320/in.png"
      },
      {
        "id": 167,
        "iso2": "PK",
        "name": "Pakistan",
        "currency_code": "PKR",
        "currency_symbol": "₨",
        "flag_url": "https://flagcdn.com/w320/pk.png"
      },
      {
        "id": 234,
        "iso2": "AE",
        "name": "United Arab Emirates",
        "currency_code": "AED",
        "currency_symbol": "د.إ",
        "flag_url": "https://flagcdn.com/w320/ae.png"
      },
      {
        "id": 236,
        "iso2": "US",
        "name": "United States",
        "currency_code": "USD",
        "currency_symbol": "$",
        "flag_url": "https://flagcdn.com/w320/us.png"
      }
    ];

    console.log('🌍 Starting country auto-detection...');

    try {
      let detectedCountryCode = null;
      
      // Use ip-api.com (no CORS issues, free, no API key needed)
      try {
        console.log('📡 Trying ip-api.com...');
        const response = await fetch('http://ip-api.com/json/', {
          method: 'GET'
        });
        if (response.ok) {
          const data = await response.json();
          detectedCountryCode = data.countryCode;
          console.log('✅ Country detected from ip-api.com:', detectedCountryCode, data);
        }
      } catch (e) {
        console.log('❌ ip-api.com failed:', e.message);
      }

      let selectedCountryData = null;

      if (detectedCountryCode) {
        console.log('🔍 Looking for country:', detectedCountryCode, 'in our list');
        const matchedCountry = hardcodedCountries.find(c => c.iso2 === detectedCountryCode);
        
        if (matchedCountry) {
          console.log('✅ Matched country found:', matchedCountry.name, matchedCountry);
          selectedCountryData = matchedCountry;
        } else {
          console.log('⚠️ Detected country not in our list:', detectedCountryCode);
          console.log('Available countries:', hardcodedCountries.map(c => c.iso2).join(', '));
        }
      } else {
        console.log('⚠️ No country detected from API');
      }
      
      // Default to UAE if detection failed or country not in list
      if (!selectedCountryData) {
        console.log('ℹ️ Defaulting to UAE');
        selectedCountryData = hardcodedCountries.find(c => c.iso2 === 'AE');
      }

      // Get exchange rate from currencies
      const stores = store?.getState();
      const { currencies } = stores?.configData;
      
      let exchangeRate = 1;
      if (currencies && Array.isArray(currencies) && currencies.length > 0) {
        const currencyData = currencies.find(c => c.currency_code === selectedCountryData.currency_code);
        if (currencyData && currencyData.exchange_rate) {
          exchangeRate = currencyData.exchange_rate;
          console.log('✅ Found exchange rate for', selectedCountryData.currency_code, ':', exchangeRate);
        }
      }

      const countryWithRate = {
        ...selectedCountryData,
        exchange_rate: exchangeRate
      };

      console.log('🇦🇪 Setting country with exchange rate:', countryWithRate);
      dispatch(setSelectedCountry(countryWithRate));
      localStorage.setItem('selected_country', JSON.stringify(countryWithRate));
      
    } catch (error) {
      console.error('❌ Error in auto-detection:', error);
      // Default to UAE on error
      const uaeCountry = hardcodedCountries.find(c => c.iso2 === 'AE');
      const countryWithRate = { ...uaeCountry, exchange_rate: 1 };
      console.log('🇦🇪 Setting UAE as default (error fallback):', countryWithRate);
      dispatch(setSelectedCountry(countryWithRate));
      localStorage.setItem('selected_country', JSON.stringify(countryWithRate));
    }
  };

  const currentCountry = selectedCountry || {
    iso2: 'AE',
    name: 'United Arab Emirates',
    flag_url: 'https://flagcdn.com/w320/ae.png',
    currency_code: 'AED',
    currency_symbol: 'د.إ'
  };

  return (
    <>
      <Box
        onClick={handleClick}
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: { xs: 0.5, sm: 1 },
          cursor: 'pointer',
          padding: { xs: '2px 4px', sm: '4px 8px' },
          borderRadius: '4px',
          transition: 'background-color 0.2s',
          '&:hover': {
            backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.08)
          }
        }}
      >
        <img
          src={currentCountry.flag_url}
          alt={currentCountry.name}
          style={{
            width: '20px',
            height: '15px',
            objectFit: 'cover',
            borderRadius: '2px'
          }}
          onError={(e) => {
            // Fallback to a default flag if image fails to load
            e.target.src = 'https://flagcdn.com/w320/ae.png';
          }}
        />
        <Typography
          variant="body2"
          sx={{
            fontSize: { xs: '12px', sm: '14px' },
            fontWeight: 500,
            color: 'text.primary',
            display: { xs: 'none', sm: 'block' }
          }}
        >
          {currentCountry.name}
        </Typography>
      </Box>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        PaperProps={{
          sx: {
            maxHeight: 400,
            width: 280,
            mt: 1
          }
        }}
      >
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}>
            <CircularProgress size={24} />
          </Box>
        ) : (
          countries.map((country) => (
            <MenuItem
              key={country.iso2}
              onClick={() => handleCountrySelect(country)}
              selected={currentCountry.iso2 === country.iso2}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                py: 1
              }}
            >
              <img
                src={country.flag_url}
                alt={country.name}
                style={{
                  width: '20px',
                  height: '15px',
                  objectFit: 'cover',
                  borderRadius: '2px'
                }}
                onError={(e) => {
                  // Fallback to default flag
                  e.target.src = 'https://flagcdn.com/w320/ae.png';
                }}
              />
              <Stack>
                <Typography variant="body2" fontWeight={500}>
                  {country.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {country.currency_code} ({country.currency_symbol})
                </Typography>
              </Stack>
              {currentCountry.iso2 === country.iso2 && (
                <Typography
                  variant="body2"
                  sx={{ ml: 'auto', color: 'primary.main' }}
                >
                  ✓
                </Typography>
              )}
            </MenuItem>
          ))
        )}
      </Menu>
    </>
  );
};

export default CountrySelector;
