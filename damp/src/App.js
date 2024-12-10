// src/App.js
import React, { useState, useEffect, Suspense } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Box, CssBaseline, ThemeProvider, CircularProgress } from '@mui/material';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Sidebar from './components/Layout/Sidebar';
import { routes, getRouteElement } from './routes';
import NotFound from './pages/NotFound';
import theme from './styles/theme';
import { initializeDatabase } from './db';
import ServiceWorkerWrapper from './serviceWorkerRegistration';
import NetworkStatus from './components/NetworkStatus';
import { DatabaseProvider } from './contexts/DatabaseContext';

// Loading fallback component
const MainLoadingFallback = () => (
  <Box
    display="flex"
    justifyContent="center"
    alignItems="center"
    minHeight="calc(100vh - 64px)" // Account for header height
    width="100%"
  >
    <CircularProgress />
  </Box>
);

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  useEffect(() => {
    initializeDatabase();
  }, []);

  return (
    <DatabaseProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            minHeight: '100vh',
            bgcolor: 'background.default'
          }}>
            <Header onMenuClick={toggleSidebar} />
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            
            <Box 
              component="main" 
              sx={{ 
                flexGrow: 1, 
                p: { xs: 2, sm: 3 },
                mt: '64px', // Height of AppBar
                width: '100%',
                maxWidth: 'lg',
                mx: 'auto'
              }}
            >
              <Suspense fallback={<MainLoadingFallback />}>
                <Routes>
                  {routes.map((route) => (
                    <Route
                      key={route.path}
                      path={route.path}
                      element={
                        <Suspense fallback={route.skeleton || <MainLoadingFallback />}>
                          {route.element}
                        </Suspense>
                      }
                    />
                  ))}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </Box>
            
            <Footer />
          </Box>
        </Router>
        <ServiceWorkerWrapper />
        <NetworkStatus />
      </ThemeProvider>
    </DatabaseProvider>
  );
}

export default App;
