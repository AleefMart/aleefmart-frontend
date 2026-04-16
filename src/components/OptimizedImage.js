import Image from 'next/image';
import { useState } from 'react';
import { Skeleton, Box } from '@mui/material';

const OptimizedImage = ({ 
  src, 
  alt, 
  width, 
  height, 
  priority = false,
  objectFit = 'cover',
  borderRadius = 0,
  ...props 
}) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Fallback image
  const fallbackSrc = '/static/placeholder.png';

  return (
    <Box 
      sx={{ 
        position: 'relative', 
        width: width || '100%', 
        height: height || '100%',
        borderRadius: borderRadius,
        overflow: 'hidden',
      }}
    >
      {loading && !error && (
        <Skeleton 
          variant="rectangular" 
          width="100%" 
          height="100%"
          animation="wave"
          sx={{ 
            position: 'absolute', 
            top: 0, 
            left: 0,
            borderRadius: borderRadius,
          }}
        />
      )}
      <Image
        src={error ? fallbackSrc : src}
        alt={alt || 'Image'}
        width={width}
        height={height}
        priority={priority}
        loading={priority ? 'eager' : 'lazy'}
        onLoadingComplete={() => setLoading(false)}
        onError={() => {
          setError(true);
          setLoading(false);
        }}
        style={{
          objectFit: objectFit,
          opacity: loading ? 0 : 1,
          transition: 'opacity 0.3s ease-in-out',
          width: '100%',
          height: '100%',
        }}
        {...props}
      />
    </Box>
  );
};

export default OptimizedImage;
