// src/components/Layout/Header.js
import React from 'react';
import { AppBar, Toolbar, Typography, Button, IconButton, useTheme, useMediaQuery, Box, Menu, MenuItem, Avatar } from '@mui/material';
import LogoSvg from './LogoSvg';
import {
  Menu as MenuIcon,
  AccountCircle,
  ExitToApp
} from '@mui/icons-material';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logoutAsync } from '../../store/slices/authSlice';

const Header = ({ onMenuClick }) => {
  const theme = useTheme();
  
  // Colors from the logotype
  const logoColors = {
    diet: '#5fd3bc',  // teal
    and: '#ff7f2a',   // orange
    meal: '#e6e6e6',  // light grey
    planner: '#ff8080' // pinkish
  };

  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    await dispatch(logoutAsync());
    handleMenuClose();
    navigate('/login');
  };

  const handleProfile = () => {
    handleMenuClose();
    navigate('/profile');
  };

  // Get current section for theming
  const getCurrentSection = (path) => {
    if (path === '/') return 'home';
    const section = path.split('/')[1];
    return section || 'home';
  };

  const currentSection = getCurrentSection(location.pathname);

  return (
    <AppBar 
      position="fixed" 
      elevation={0} 
      sx={{
        bgcolor: '#f3e5f5', // Complementary lavender
        borderBottom: 1,
        borderColor: 'rgba(0, 0, 0, 0.12)',
        color: 'text.primary' // This ensures good contrast for other text
      }}
    >
      <Toolbar>
        <IconButton
          size="large"
          edge="start"
          color="inherit"
          aria-label="menu"
          onClick={onMenuClick}
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>

        <Box display="flex" alignItems="center" component={Link} to="/" sx={{ 
          textDecoration: 'none',
          color: 'inherit',
          mr: 3
        }}>
          <LogoSvg width={80} height={80} />
          <Box sx={{ ml: 1, display: 'flex', flexDirection: 'column' }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.2, color: 'grey' }}>
              Diet and Meal Planner
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.8, color: 'text.primary' }}>
              Making healthy eating easier
            </Typography>
          </Box>
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        {isAuthenticated ? (
          <>
            {!isMobile && (
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button 
                  component={Link} 
                  to="/meal-planner"
                  sx={{ 
                    color: 'text.primary',
                    '&:hover': {
                      color: theme.palette.sections.mealPlanner.primary 
                    }
                  }}
                >
                  Meal Planner
                </Button>
                <Button 
                  component={Link} 
                  to="/recipes"
                  sx={{ 
                    color: 'text.primary',
                    '&:hover': {
                      color: theme.palette.sections.recipes.primary 
                    }
                  }}
                >
                  Recipes
                </Button>
                <Button 
                  component={Link} 
                  to="/shopping"
                  sx={{ 
                    color: 'text.primary',
                    '&:hover': {
                      color: theme.palette.sections.shoppingList.primary 
                    }
                  }}
                >
                  Shopping List
                </Button>
              </Box>
            )}
            
            <IconButton
              size="large"
              edge="end"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleProfileMenuOpen}
              sx={{ color: 'text.primary' }}
            >
              {user?.avatar ? (
                <Avatar src={user.avatar} alt={user.name} />
              ) : (
                <AccountCircle />
              )}
            </IconButton>
          </>
        ) : (
          <Button 
            component={Link} 
            to="/login"
            sx={{ color: 'text.primary' }}
          >
            Login
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;
