import React from 'react';
import { Card, CardContent, Box, Skeleton, Grid } from '@mui/material';

// Individual meal card skeleton
const MealCardSkeleton = () => {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Skeleton width={120} height={32} />
          <Box display="flex" gap={1}>
            <Skeleton variant="circular" width={24} height={24} />
            <Skeleton variant="circular" width={24} height={24} />
          </Box>
        </Box>

        {/* Food items */}
        {[...Array(3)].map((_, index) => (
          <Box key={index} mb={1}>
            <Skeleton width={`${85 - (index * 10)}%`} height={20} />
          </Box>
        ))}

        {/* Nutrition info */}
        <Box mt={2}>
          <Grid container spacing={2}>
            {[...Array(4)].map((_, index) => (
              <Grid item xs={3} key={index}>
                <Skeleton width={40} height={16} sx={{ mb: 0.5 }} />
                <Skeleton width={30} height={20} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </CardContent>
    </Card>
  );
};

// Full meal planner skeleton
const MealPlannerSkeleton = () => {
  return (
    <Grid container spacing={3}>
      {/* Header */}
      <Grid item xs={12}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Box>
            <Skeleton width={200} height={40} sx={{ mb: 1 }} />
            <Skeleton width={150} height={24} />
          </Box>
          <Skeleton variant="rounded" width={180} height={40} />
        </Box>
      </Grid>

      {/* Status Bar */}
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Skeleton width={120} height={24} />
              <Box display="flex" gap={2}>
                <Skeleton variant="rounded" width={100} height={36} />
                <Skeleton variant="rounded" width={100} height={36} />
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* Nutrition Summary */}
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Skeleton width={180} height={32} sx={{ mb: 3 }} />
            {[...Array(4)].map((_, index) => (
              <Box key={index} mb={2}>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Skeleton width={100} height={20} />
                  <Skeleton width={60} height={20} />
                </Box>
                <Skeleton variant="rounded" width="100%" height={8} />
              </Box>
            ))}
          </CardContent>
        </Card>
      </Grid>

      {/* Meals Grid */}
      <Grid item xs={12} md={6}>
        <MealCardSkeleton />
        <MealCardSkeleton />
      </Grid>
      <Grid item xs={12} md={6}>
        <MealCardSkeleton />
        <MealCardSkeleton />
      </Grid>
    </Grid>
  );
};

export default MealPlannerSkeleton;
export { MealCardSkeleton };
