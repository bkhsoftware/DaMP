// src/components/RouteTransition.js
import React from 'react';
import { useLocation } from 'react-router-dom';
import { Box, LinearProgress, Fade } from '@mui/material';

const RouteTransition = ({ children }) => {
  const location = useLocation();
  const [isLoading, setIsLoading] = React.useState(true);
  const [prevLocation, setPrevLocation] = React.useState(location);

  React.useEffect(() => {
    if (location !== prevLocation) {
      setIsLoading(true);
      setPrevLocation(location);
    }
  }, [location, prevLocation]);

  React.useEffect(() => {
    if (isLoading) {
      // Simulate minimum loading time for better UX
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  return (
    <>
      {isLoading && (
        <Box 
          sx={{ 
            position: 'fixed', 
            top: 64, // Height of AppBar
            left: 0, 
            right: 0, 
            zIndex: (theme) => theme.zIndex.appBar + 1 
          }}
        >
          <LinearProgress />
        </Box>
      )}
      <Fade in={!isLoading} timeout={300}>
        <Box sx={{ visibility: isLoading ? 'hidden' : 'visible' }}>
          {children}
        </Box>
      </Fade>
    </>
  );
};

export default RouteTransition;
