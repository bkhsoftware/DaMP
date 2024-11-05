// src/App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Box, CssBaseline, ThemeProvider } from '@mui/material';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Sidebar from './components/Layout/Sidebar';
import { routes, getRouteElement } from './routes';
import RouteTransition from './components/RouteTransition';
import NotFound from './pages/NotFound';
import theme from './styles/theme';
import { initializeDatabase } from './db';
import ServiceWorkerWrapper from './serviceWorkerRegistration';
import NetworkStatus from './components/NetworkStatus';
import { DatabaseProvider } from './contexts/DatabaseContext';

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
              <RouteTransition>
                <Routes>
                  {routes.map((route) => (
                    <Route
                      key={route.path}
                      path={route.path}
                      element={getRouteElement(route)}
                    />
                  ))}
                  {/* 404 route must be last */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </RouteTransition>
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
