// Currency Components - Complete Multi-Currency System
export { default as CurrencyProvider } from './CurrencyProvider';
export { default as CurrencySynchronizer } from './CurrencySynchronizer';
export { default as CurrencySelector } from './CurrencySelector';
export { default as Price } from './Price';
export { default as LocationCurrencyDetector } from './LocationCurrencyDetector';
export { default as CurrencyLocationBanner } from './CurrencyLocationBanner';

// Higher-Order Components and Hooks
export { withCurrency, useCurrencyUpdate } from './withCurrency';

// Context
export { CurrencyContextProvider, useCurrencyContext } from '../contexts/CurrencyContext';

// Hooks
export { useCurrency } from '../hooks/useCurrency';

// Usage Examples:
/*
// 1. Basic Setup (in _app.js):
import { CurrencyProvider, CurrencySynchronizer } from 'components/currency-selector';

function MyApp({ Component, pageProps }) {
  return (
    <CurrencyProvider enableLocationDetection={true}>
      <CurrencySynchronizer />
      <Component {...pageProps} />
    </CurrencyProvider>
  );
}

// 2. Currency Selector in Header:
import { CurrencySelector } from 'components/currency-selector';

function Header() {
  return (
    <div>
      <CurrencySelector 
        showExchangeRate={true} 
        size="small" 
        variant="outlined" 
      />
    </div>
  );
}

// 3. Price Display:
import { Price } from 'components/currency-selector';

function ProductCard({ product }) {
  return (
    <div>
      <h3>{product.name}</h3>
      <Price 
        amount={product.price} 
        baseCurrency="USD" 
        variant="h6" 
        fontWeight="bold" 
      />
    </div>
  );
}

// 4. Location-based Currency Detection:
import { LocationCurrencyDetector, CurrencyLocationBanner } from 'components/currency-selector';

function App() {
  return (
    <div>
      <CurrencyLocationBanner position="top" autoHide={true} />
      <LocationCurrencyDetector autoDetect={true} showDialog={true} />
      {/* Your app content */}
    </div>
  );
}

// 5. Using Currency Hook:
import { useCurrency } from 'components/currency-selector';

function MyComponent() {
  const { 
    currentCurrency, 
    formatPrice, 
    changeCurrency, 
    convertToCurrentCurrency 
  } = useCurrency();
  
  return (
    <div>
      <p>Current: {currentCurrency?.currency_code}</p>
      <p>Price: {formatPrice(100)}</p>
      <button onClick={() => changeCurrency('EUR')}>
        Switch to EUR
      </button>
    </div>
  );
}

// 6. Higher-Order Component:
import { withCurrency } from 'components/currency-selector';

const MyComponent = ({ currency, formatPrice }) => (
  <div>Price: {formatPrice(100)}</div>
);

export default withCurrency(MyComponent);

// 7. Force Update Hook:
import { useCurrencyUpdate } from 'components/currency-selector';

function MyComponent() {
  const updateKey = useCurrencyUpdate(); // Forces re-render on currency change
  
  return (
    <div key={updateKey}>
      {/* Component content that needs to update */}
    </div>
  );
}
*/