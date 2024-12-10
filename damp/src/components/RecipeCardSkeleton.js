import React from 'react';
import { Card, CardContent, Box, Skeleton } from '@mui/material';

const RecipeCardSkeleton = () => {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Skeleton 
        variant="rectangular" 
        width="100%" 
        height={140}
        sx={{ bgcolor: 'grey.100' }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Skeleton width="80%" height={32} sx={{ mb: 1 }} />
        
        {/* Tags/Chips */}
        <Box display="flex" gap={1} mb={2}>
          <Skeleton variant="rounded" width={60} height={24} />
          <Skeleton variant="rounded" width={80} height={24} />
        </Box>

        {/* Description */}
        <Skeleton width="100%" height={20} sx={{ mb: 1 }} />
        <Skeleton width="90%" height={20} sx={{ mb: 2 }} />

        {/* Details */}
        <Box display="flex" alignItems="center" mb={2}>
          <Skeleton variant="circular" width={20} height={20} sx={{ mr: 1 }} />
          <Skeleton width={60} height={20} />
          <Skeleton variant="circular" width={20} height={20} sx={{ ml: 2, mr: 1 }} />
          <Skeleton width={60} height={20} />
        </Box>

        {/* Rating */}
        <Box display="flex" alignItems="center" mb={2}>
          <Skeleton width={120} height={24} />
          <Skeleton width={40} height={20} sx={{ ml: 1 }} />
        </Box>

        {/* Button */}
        <Skeleton 
          variant="rounded" 
          width="100%" 
          height={36}
          sx={{ mt: 'auto' }}
        />
      </CardContent>
    </Card>
  );
};

export default RecipeCardSkeleton;
