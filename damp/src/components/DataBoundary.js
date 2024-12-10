import React, { Suspense } from 'react';
import { Box, CircularProgress } from '@mui/material';

const DataBoundary = ({ children, skeleton }) => {
  return (
    <Suspense
      fallback={
        skeleton || (
          <Box display="flex" justifyContent="center" p={4}>
            <CircularProgress />
          </Box>
        )
      }
    >
      {children}
    </Suspense>
  );
};

export default DataBoundary;
