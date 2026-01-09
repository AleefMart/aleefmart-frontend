import React from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Divider,
  Button,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { 
  CurrencySelector, 
  Price, 
  LocationCurrencyDetector, 
  CurrencyLocationBanner,
  useCurrency 
} from './index';

/**
 * Demo component to showcase the complete multi-currency system
 * Use this component to test all currency features
 */
const CurrencyDemo = () => {
  const { t } = useTranslation();
  const { 
    currentCurrency, 
    availableCurrencies, 
    changeCurrency, 
    formatPrice,
    convertToCurrentCurrency,
    multiCurrencyEnabled 
  } = useCurrency();

  const sampleProducts = [
    { id: 1, name: "Premium Coffee", price: 25.99, baseCurrency: "USD" },
    { id: 2, name: "Organic Tea", price: 15.50, baseCurrency: "USD" },
    { id: 3, name: "Chocolate Bar", price: 8.75, baseCurrency: "USD" },
    { id: 4, name: "Energy Drink", price: 3.25, baseCurrency: "USD" },
  ];

  if (!multiCurrencyEnabled) {
    return (
      <Card>
        <CardContent>
          <Typography variant="h6" color="text.secondary">
            Multi-currency is not enabled
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Location-based currency banner */}
      <CurrencyLocationBanner position="relative" autoHide={false} />
      
      <Typography variant="h4" gutterBottom>
        Multi-Currency System Demo
      </Typography>
      
      <Grid container spacing={3}>
        {/* Currency Controls */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Currency Controls
              </Typography>
              
              <Box mb={2}>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Select Currency:
                </Typography>
                <CurrencySelector 
                  showExchangeRate={true}
                  fullWidth
                  size="medium"
                />
              </Box>
              
              <Divider sx={{ my: 2 }} />
              
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Current Currency:
              </Typography>
              <Typography variant="h6" color="primary">
                {currentCurrency?.currency_symbol} {currentCurrency?.currency_code}
              </Typography>
              
              <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mt: 2 }}>
                Available Currencies: {availableCurrencies?.length || 0}
              </Typography>
              
              <Box mt={2}>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Quick Switch:
                </Typography>
                <Box display="flex" gap={1} flexWrap="wrap">
                  {['USD', 'EUR', 'GBP', 'JPY'].map((code) => (
                    <Button
                      key={code}
                      size="small"
                      variant={currentCurrency?.currency_code === code ? "contained" : "outlined"}
                      onClick={() => changeCurrency(code)}
                      disabled={!availableCurrencies?.find(c => c.currency_code === code)}
                    >
                      {code}
                    </Button>
                  ))}
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        {/* Sample Products */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Sample Products (Auto-Converting Prices)
              </Typography>
              
              <Grid container spacing={2}>
                {sampleProducts.map((product) => (
                  <Grid item xs={12} sm={6} key={product.id}>
                    <Card variant="outlined">
                      <CardContent>
                        <Typography variant="h6" gutterBottom>
                          {product.name}
                        </Typography>
                        
                        <Box display="flex" alignItems="center" gap={1}>
                          <Typography variant="body2" color="text.secondary">
                            Price:
                          </Typography>
                          <Price
                            amount={product.price}
                            baseCurrency={product.baseCurrency}
                            variant="h6"
                            color="primary"
                            fontWeight="bold"
                          />
                        </Box>
                        
                        {currentCurrency?.currency_code !== product.baseCurrency && (
                          <Typography variant="caption" color="text.secondary">
                            Original: {formatPrice(product.price, { 
                              currency: availableCurrencies?.find(c => c.currency_code === product.baseCurrency) 
                            })}
                          </Typography>
                        )}
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
        
        {/* Location Detection */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Location-Based Currency Detection
              </Typography>
              
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Test automatic currency detection based on your location:
              </Typography>
              
              <LocationCurrencyDetector 
                autoDetect={false}
                showDialog={true}
              />
            </CardContent>
          </Card>
        </Grid>
        
        {/* Testing Instructions */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Testing Instructions
              </Typography>
              
              <Typography variant="body2" paragraph>
                1. <strong>Currency Synchronization:</strong> Change currency using the selector above and watch all prices update instantly.
              </Typography>
              
              <Typography variant="body2" paragraph>
                2. <strong>Cross-Tab Sync:</strong> Open this page in multiple tabs and change currency in one tab - all tabs will sync.
              </Typography>
              
              <Typography variant="body2" paragraph>
                3. <strong>Location Detection:</strong> Click "Detect Local Currency" to test location-based currency suggestions.
              </Typography>
              
              <Typography variant="body2" paragraph>
                4. <strong>Persistence:</strong> Refresh the page - your currency selection should persist.
              </Typography>
              
              <Typography variant="body2" paragraph>
                5. <strong>Price Conversion:</strong> All prices automatically convert from USD to your selected currency.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default CurrencyDemo;