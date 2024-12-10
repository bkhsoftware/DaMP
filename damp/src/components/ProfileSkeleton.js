import React from 'react';
import { 
  Grid, 
  Card, 
  CardContent, 
  Box, 
  Skeleton, 
  Avatar,
  Typography,
  Divider
} from '@mui/material';

const ProfileSkeleton = () => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            {/* Header with title and edit button */}
            <Box display="flex" justifyContent="space-between" alignItems="flex-start">
              <Skeleton width={120} height={40} />
              <Skeleton variant="rounded" width={120} height={36} />
            </Box>

            {/* Profile Avatar Section */}
            <Box 
              display="flex" 
              flexDirection="column" 
              alignItems="center" 
              gap={2} 
              my={4}
            >
              <Box position="relative">
                <Skeleton variant="circular" width={120} height={120} />
              </Box>
              <Skeleton width={150} height={32} />
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Form Fields */}
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <Skeleton variant="rounded" height={56} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Skeleton variant="rounded" height={56} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Skeleton variant="rounded" height={56} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Skeleton variant="rounded" height={56} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Skeleton variant="rounded" height={56} />
              </Grid>

              {/* Health Goals Section */}
              <Grid item xs={12}>
                <Box sx={{ mb: 2 }}>
                  <Skeleton width={140} height={32} sx={{ mb: 2 }} />
                  <Box display="flex" flexWrap="wrap" gap={1}>
                    {[...Array(5)].map((_, index) => (
                      <Skeleton
                        key={index}
                        variant="rounded"
                        width={index % 2 ? 120 : 150}
                        height={32}
                      />
                    ))}
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default ProfileSkeleton;
