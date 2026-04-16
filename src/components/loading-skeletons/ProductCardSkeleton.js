import { Card, CardContent, Skeleton, Stack } from '@mui/material';

const ProductCardSkeleton = ({ count = 1 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <Card key={index} sx={{ height: '100%' }}>
          <Skeleton 
            variant="rectangular" 
            height={200} 
            sx={{ borderRadius: '12px 12px 0 0' }}
            animation="wave"
          />
          <CardContent>
            <Stack spacing={1}>
              <Skeleton variant="text" width="80%" height={24} animation="wave" />
              <Skeleton variant="text" width="60%" height={20} animation="wave" />
              <Stack direction="row" spacing={1} mt={1}>
                <Skeleton variant="text" width="40%" height={28} animation="wave" />
                <Skeleton variant="text" width="30%" height={28} animation="wave" />
              </Stack>
              <Skeleton 
                variant="rectangular" 
                height={40} 
                sx={{ borderRadius: '8px', mt: 2 }}
                animation="wave"
              />
            </Stack>
          </CardContent>
        </Card>
      ))}
    </>
  );
};

export default ProductCardSkeleton;
