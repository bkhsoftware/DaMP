// src/App.js
import React, { useState, useEffect, Suspense } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { 
  Box, 
  CssBaseline, 
  ThemeProvider, 
  CircularProgress, 
  Container,
  VisuallyHidden 
} from '@mui/material';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Sidebar from './components/Layout/Sidebar';
import { routes } from './routes';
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
    role="alert"
    aria-live="polite"
  >
    <CircularProgress aria-label="Loading content" />
  </Box>
);

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const mainContentRef = React.useRef(null);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Handle database initialization
  useEffect(() => {
    const init = async () => {
      try {
        await initializeDatabase();
        setIsLoading(false);
      } catch (error) {
        console.error('Failed to initialize database:', error);
        setIsLoading(false);
      }
    };
    init();
  }, []);

  // Handle skip link focus management
  const handleSkipLinkClick = (event) => {
    event.preventDefault();
    mainContentRef.current?.focus();
    mainContentRef.current?.scrollIntoView();
  };

  return (
    <DatabaseProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          {/* Announce route changes to screen readers */}
          <RouteAnnouncer />
          
          <Box 
            sx={{ 
              display: 'flex', 
              flexDirection: 'column', 
              minHeight: '100vh',
              bgcolor: 'background.default'
            }}
          >
            {/* Skip link */}
            <VisuallyHidden>
              <a 
                href="#main-content"
                onClick={handleSkipLinkClick}
                onKeyDown={(e) => e.key === 'Enter' && handleSkipLinkClick(e)}
                sx={{
                  position: 'absolute',
                  left: '-9999px',
                  zIndex: 9999,
                  padding: 2,
                  bgcolor: 'background.paper',
                  '&:focus': {
                    left: '50%',
                    transform: 'translateX(-50%)',
                    top: '8px',
                  }
                }}
              >
                Skip to main content
              </a>
            </VisuallyHidden>

            <Header onMenuClick={toggleSidebar} />
            
            <Sidebar 
              open={sidebarOpen} 
              onClose={() => setSidebarOpen(false)} 
            />
            
            {/* Main content area */}
            <Container
              component="main"
              id="main-content"
              ref={mainContentRef}
              tabIndex={-1}
              sx={{ 
                flexGrow: 1, 
                p: { xs: 2, sm: 3 },
                mt: '64px', // Height of AppBar
                outline: 'none', // Remove focus outline while keeping focusable
              }}
              role="main"
              aria-label="Main content"
            >
              {isLoading ? (
                <MainLoadingFallback />
              ) : (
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
              )}
            </Container>
            
            <Footer />
          </Box>
        </Router>
        <ServiceWorkerWrapper />
        <NetworkStatus />
      </ThemeProvider>
    </DatabaseProvider>
  );
}

// Route change announcer for screen readers
const RouteAnnouncer = () => {
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    // Announce route changes
    const handleRouteChange = () => {
      const pageTitle = document.title || 'Page changed';
      setAnnouncement(`Navigated to ${pageTitle}`);
    };

    // Listen for route changes
    window.addEventListener('popstate', handleRouteChange);
    return () => window.removeEventListener('popstate', handleRouteChange);
  }, []);

  return (
    <VisuallyHidden aria-live="polite" aria-atomic="true">
      {announcement}
    </VisuallyHidden>
  );
};

export default App;
