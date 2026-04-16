/**
 * Transition utilities for consistent animations across the app
 */

export const transitions = {
  default: 'all 0.2s ease-in-out',
  fast: 'all 0.15s ease-in-out',
  slow: 'all 0.3s ease-in-out',
  spring: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
};

export const hoverEffect = {
  transition: transitions.default,
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: 3,
  },
  '&:active': {
    transform: 'translateY(0)',
  },
};

export const fadeIn = {
  animation: 'fadeIn 0.3s ease-in-out',
  '@keyframes fadeIn': {
    from: { opacity: 0 },
    to: { opacity: 1 },
  },
};

export const slideUp = {
  animation: 'slideUp 0.3s ease-in-out',
  '@keyframes slideUp': {
    from: { 
      opacity: 0,
      transform: 'translateY(20px)',
    },
    to: { 
      opacity: 1,
      transform: 'translateY(0)',
    },
  },
};

export const slideDown = {
  animation: 'slideDown 0.3s ease-in-out',
  '@keyframes slideDown': {
    from: { 
      opacity: 0,
      transform: 'translateY(-20px)',
    },
    to: { 
      opacity: 1,
      transform: 'translateY(0)',
    },
  },
};

export const scaleIn = {
  animation: 'scaleIn 0.2s ease-in-out',
  '@keyframes scaleIn': {
    from: { 
      opacity: 0,
      transform: 'scale(0.95)',
    },
    to: { 
      opacity: 1,
      transform: 'scale(1)',
    },
  },
};

export const pulse = {
  animation: 'pulse 2s ease-in-out infinite',
  '@keyframes pulse': {
    '0%, 100%': { opacity: 1 },
    '50%': { opacity: 0.5 },
  },
};

export const shimmer = {
  animation: 'shimmer 1.5s ease-in-out infinite',
  background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
  backgroundSize: '200% 100%',
  '@keyframes shimmer': {
    '0%': { backgroundPosition: '200% 0' },
    '100%': { backgroundPosition: '-200% 0' },
  },
};
