// src/components/NetworkStatus.js
import React, { useState, useEffect } from 'react';
import { Snackbar, Alert } from '@mui/material';
import { Wifi, WifiOff } from '@mui/icons-material';

const NetworkStatus = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showOfflineNotice, setShowOfflineNotice] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowOfflineNotice(false);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowOfflineNotice(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <Snackbar
      open={showOfflineNotice}
      autoHideDuration={6000}
      onClose={() => setShowOfflineNotice(false)}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
    >
      <Alert
        severity={isOnline ? 'success' : 'warning'}
        icon={isOnline ? <Wifi /> : <WifiOff />}
        onClose={() => setShowOfflineNotice(false)}
      >
        {isOnline
          ? 'You are back online! Syncing changes...'
          : 'You are offline. Changes will be saved locally.'}
      </Alert>
    </Snackbar>
  );
};

export default NetworkStatus;
