import React from 'react';
import { Box, Button, Container, Typography, Stack } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import RefreshIcon from '@mui/icons-material/Refresh';
import HomeIcon from '@mui/icons-material/Home';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false, 
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    this.setState({ errorInfo });
    
    // You can log to error reporting service here
    // Example: logErrorToService(error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    window.location.reload();
  };

  handleGoHome = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <Container maxWidth="sm">
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '100vh',
              textAlign: 'center',
              gap: 3,
              py: 4,
            }}
          >
            <ErrorOutlineIcon 
              sx={{ 
                fontSize: { xs: 60, md: 80 }, 
                color: 'error.main',
                animation: 'pulse 2s ease-in-out infinite',
                '@keyframes pulse': {
                  '0%, 100%': { opacity: 1 },
                  '50%': { opacity: 0.5 },
                },
              }} 
            />
            
            <Stack spacing={2} alignItems="center">
              <Typography 
                variant="h4" 
                fontWeight={600}
                sx={{ fontSize: { xs: '1.5rem', md: '2rem' } }}
              >
                Oops! Something went wrong
              </Typography>
              
              <Typography 
                variant="body1" 
                color="text.secondary"
                sx={{ maxWidth: '400px' }}
              >
                We're sorry for the inconvenience. The page encountered an error and couldn't be displayed.
              </Typography>
            </Stack>

            {process.env.NODE_ENV === 'development' && this.state.error && (
              <Box
                sx={{
                  mt: 2,
                  p: 2,
                  backgroundColor: 'error.light',
                  borderRadius: '8px',
                  maxWidth: '100%',
                  overflow: 'auto',
                }}
              >
                <Typography 
                  variant="caption" 
                  component="pre"
                  sx={{ 
                    textAlign: 'left',
                    fontSize: '0.75rem',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                  }}
                >
                  {this.state.error.toString()}
                </Typography>
              </Box>
            )}

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} mt={2}>
              <Button 
                variant="contained" 
                size="large"
                startIcon={<RefreshIcon />}
                onClick={this.handleReset}
                sx={{ minWidth: '150px' }}
              >
                Refresh Page
              </Button>
              
              <Button 
                variant="outlined" 
                size="large"
                startIcon={<HomeIcon />}
                onClick={this.handleGoHome}
                sx={{ minWidth: '150px' }}
              >
                Go to Homepage
              </Button>
            </Stack>
          </Box>
        </Container>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
