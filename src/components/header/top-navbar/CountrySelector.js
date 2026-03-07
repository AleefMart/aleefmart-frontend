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
import { MainApi } from '../../../api-manage/MainApi';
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
      // Use the public API endpoint
      const response = await MainApi.get('/api/v1/countries');
      console.log('Countries response:', response);
      if (response.data) {
        setCountries(response.data);
      }
    } catch (error) {
      console.error('Error fetching countries:', error);
      console.error('Error details:', error.response);
      toast.error('Failed to load countries');
    } finally {
      setLoading(false);
    }
  };

  const handleCountrySelect = async (country) => {
    try {
      // Use the public API for switching country
      await MainApi.post('/api/v1/countries/switch', {
        country_code: country.iso2
      });

      // Update Redux state
      dispatch(setSelectedCountry({
        iso2: country.iso2,
        name: country.name,
        flag_url: country.flag_url,
        currency_code: country.currency_code,
        currency_symbol: country.currency_symbol
      }));

      // Store in localStorage for persistence
      localStorage.setItem('selected_country', JSON.stringify({
        iso2: country.iso2,
        name: country.name,
        flag_url: country.flag_url,
        currency_code: country.currency_code,
        currency_symbol: country.currency_symbol
      }));

      toast.success(`Switched to ${country.name}`);
      handleClose();
      
      // Reload page to apply currency changes
      window.location.reload();
    } catch (error) {
      console.error('Error switching country:', error);
      toast.error('Failed to switch country');
    }
  };

  // Load selected country from localStorage on mount
  useEffect(() => {
    const storedCountry = localStorage.getItem('selected_country');
    if (storedCountry && !selectedCountry) {
      dispatch(setSelectedCountry(JSON.parse(storedCountry)));
    }
  }, [dispatch, selectedCountry]);

  const currentCountry = selectedCountry || {
    name: 'UAE',
    flag_url: 'https://flagcdn.com/w320/ae.png',
    currency_code: 'AED'
  };

  return (
    <>
      <Box
        onClick={handleClick}
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          cursor: 'pointer',
          padding: '4px 8px',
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
            fontSize: '14px',
            fontWeight: 500,
            color: 'text.primary'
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
