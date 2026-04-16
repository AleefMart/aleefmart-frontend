import { Card, CardContent, Skeleton, Stack } from '@mui/material';

const StoreCardSkeleton = ({ count = 1 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <Card key={index} sx={{ height: '100%' }}>
          <Skeleton 
            variant="rectangular" 
            height={150} 
            animation="wave"
          />
          <CardContent>
            <Stack spacing={1.5}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Skeleton 
                  variant="circular" 
                  width={60} 
                  height={60} 
                  animation="wave"
                />
                <Stack flex={1} spacing={0.5}>
                  <Skeleton variant="text" width="70%" height={24} animation="wave" />
                  <Skeleton variant="text" width="50%" height={20} animation="wave" />
                </Stack>
              </Stack>
              <Skeleton variant="text" width="100%" animation="wave" />
              <Skeleton variant="text" width="80%" animation="wave" />
              <Stack direction="row" spacing={1} mt={1}>
                <Skeleton variant="rectangular" width={80} height={24} sx={{ borderRadius: '4px' }} animation="wave" />
                <Skeleton variant="rectangular" width={80} height={24} sx={{ borderRadius: '4px' }} animation="wave" />
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      ))}
    </>
  );
};

export default StoreCardSkeleton;
