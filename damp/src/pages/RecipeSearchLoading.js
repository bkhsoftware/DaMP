import React from 'react';
import { Grid, Box, Skeleton } from '@mui/material';
import RecipeCardSkeleton from '../components/RecipeCardSkeleton';

const RecipeSearchLoading = () => {
  return (
    <Grid container spacing={3}>
      {/* Header Section */}
      <Grid item xs={12}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Skeleton variant="rounded" width={200} height={40} />
          <Skeleton variant="rounded" width={150} height={40} />
        </Box>
      </Grid>

      {/* Search Bar */}
      <Grid item xs={12}>
        <Skeleton variant="rounded" width="100%" height={56} />
      </Grid>

      {/* Filters Card */}
      <Grid item xs={12}>
        <Box p={3} bgcolor="background.paper" borderRadius={1}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Skeleton width={120} height={32} />
            <Skeleton width={100} height={32} />
          </Box>
          
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Skeleton variant="rounded" width="100%" height={56} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Skeleton variant="rounded" width="100%" height={56} />
            </Grid>
            <Grid item xs={12}>
              <Skeleton variant="rounded" width="100%" height={56} />
            </Grid>
          </Grid>
        </Box>
      </Grid>

      {/* Recipe Grid */}
      <Grid item xs={12}>
        <Grid container spacing={3}>
          {[...Array(12)].map((_, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <RecipeCardSkeleton />
            </Grid>
          ))}
        </Grid>
      </Grid>
    </Grid>
  );
};

export default RecipeSearchLoading;
