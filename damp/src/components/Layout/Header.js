// src/components/Layout/Header.js
import React, { useState } from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  IconButton, 
  useTheme, 
  useMediaQuery, 
  Box, 
  Menu, 
  MenuItem, 
  Avatar, 
  Divider,
  ListItemIcon,
} from '@mui/material';
import LogoSvg from './LogoSvg';
import {
  Menu as MenuIcon,
  AccountCircle,
  Settings,
  ExitToApp,
  Info,
  PersonOutline,
  Help,
  Feedback,
} from '@mui/icons-material';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logoutAsync } from '../../store/slices/authSlice';

const Header = ({ onMenuClick }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { profile } = useSelector((state) => state.userProfile);

  const [anchorEl, setAnchorEl] = useState(null);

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

  const handleNavigate = (path) => {
    handleMenuClose();
    navigate(path);
  };

  // Get current section colors for theming
  const getCurrentSection = (path) => {
    if (path === '/') return 'home';
    const section = path.split('/')[1];
    return section || 'home';
  };

  const currentSection = getCurrentSection(location.pathname);
  const sectionColors = theme.palette.sections[currentSection];

  const menuItems = [
    {
      icon: <PersonOutline />,
      text: 'Profile',
      onClick: () => handleNavigate('/profile'),
      divider: false
    },
    {
      icon: <Settings />,
      text: 'Settings',
      onClick: () => handleNavigate('/settings'),
      divider: false
    },
    {
      icon: <Help />,
      text: 'Help Center',
      onClick: () => handleNavigate('/help'),
      divider: false
    },
    {
      icon: <Feedback />,
      text: 'About & Feedback',
      onClick: () => handleNavigate('/about-feedback'),
      divider: true
    },
    {
      icon: <ExitToApp />,
      text: 'Logout',
      onClick: handleLogout,
      divider: false
    }
  ];

  return (
    <AppBar 
      position="fixed" 
      elevation={0} 
      sx={{
        bgcolor: '#f3e5f5',
        borderBottom: 1,
        borderColor: 'rgba(0, 0, 0, 0.12)',
        color: 'text.primary'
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
              sx={{ 
                color: 'text.primary',
                ml: 2
              }}
            >
              {user?.avatar ? (
                <Avatar 
                  src={user.avatar} 
                  alt={user.name}
                  sx={{ 
                    width: 32, 
                    height: 32,
                    border: `2px solid ${theme.palette.sections.profile.primary}`
                  }}
                />
              ) : (
                <AccountCircle />
              )}
            </IconButton>

            <Menu
              id="menu-appbar"
              anchorEl={anchorEl}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
            >
              {user && (
                <Box sx={{ px: 2, py: 1 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                    {profile?.fullName || profile?.username || user.email}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {profile?.email || user.email}
                  </Typography>
                </Box>
              )}
              <Divider />
              {menuItems.map((item, index) => [
                <MenuItem key={item.text} onClick={item.onClick}>
                  <ListItemIcon sx={{ color: theme.palette.sections.profile.primary }}>
                    {item.icon}
                  </ListItemIcon>
                  {item.text}
                </MenuItem>,
                item.divider && <Divider key={`divider-${index}`} />
              ]).flat().filter(Boolean)}
            </Menu>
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
