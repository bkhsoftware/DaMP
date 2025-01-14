// src/components/Layout/Sidebar.js
import React, { useEffect, useRef } from 'react';
import { 
  Drawer, 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText,
  ListItemButton,
  Box,
  Typography,
  Divider,
  useTheme
} from '@mui/material';
import { 
  Home, 
  Restaurant, 
  MenuBook, 
  Person, 
  ShoppingCart,
  Timeline,
  Settings,
  Info
} from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ open, onClose }) => {
  const theme = useTheme();
  const location = useLocation();
  const firstButtonRef = useRef(null);

  // Handle initial focus when drawer opens
  useEffect(() => {
    if (open && firstButtonRef.current) {
      firstButtonRef.current.focus();
    }
  }, [open]);

  const menuItems = [
    { text: 'Home', icon: <Home />, path: '/', section: 'home' },
    { text: 'Meal Planner', icon: <Restaurant />, path: '/meal-planner', section: 'mealPlanner' },
    { text: 'Recipes', icon: <MenuBook />, path: '/recipes', section: 'recipes' },
    { text: 'Shopping List', icon: <ShoppingCart />, path: '/shopping', section: 'shoppingList' },
    { text: 'Nutrition', icon: <Timeline />, path: '/nutrition', section: 'nutrition' },
    { text: 'Profile', icon: <Person />, path: '/profile', section: 'profile' },
  ];

  const getColorForSection = (section, isSelected) => {
    try {
      return isSelected && theme.palette.sections?.[section]?.primary 
        ? theme.palette.sections[section].primary 
        : theme.palette.text.primary;
    } catch (e) {
      return theme.palette.text.primary;
    }
  };

  const handleKeyDown = (event) => {
    switch (event.key) {
      case 'Escape':
        onClose();
        break;
      case 'Tab':
        if (event.shiftKey && document.activeElement === firstButtonRef.current) {
          // If shift+tab on first item, close drawer
          onClose();
        }
        break;
      default:
        break;
    }
  };

  return (
    <Drawer 
      anchor="left" 
      open={open} 
      onClose={onClose}
      aria-label="Main navigation drawer"
      role="navigation"
      onKeyDown={handleKeyDown}
      sx={{
        '& .MuiDrawer-paper': {
          width: 280,
          boxSizing: 'border-box',
        },
      }}
    >
      <Box 
        sx={{ p: 2 }}
        role="banner"
      >
        <Typography 
          variant="h6" 
          sx={{ fontWeight: 700, letterSpacing: 1 }}
          tabIndex="-1" // Skip in tab order since it's just a header
        >
          DaMP
        </Typography>
      </Box>
      <Divider role="presentation" />
      
      <List 
        sx={{ flex: 1 }}
        role="menu"
        aria-label="Main navigation menu"
      >
        {menuItems.map((item, index) => {
          const isSelected = location.pathname === item.path;
          const textColor = getColorForSection(item.section, isSelected);
          
          return (
            <ListItem 
              key={item.text} 
              disablePadding
              role="none"
            >
              <ListItemButton
                component={Link}
                to={item.path}
                onClick={onClose}
                selected={isSelected}
                ref={index === 0 ? firstButtonRef : null}
                role="menuitem"
                aria-current={isSelected ? 'page' : undefined}
                aria-label={`${item.text}${isSelected ? ' (current page)' : ''}`}
                sx={{
                  borderRadius: 1,
                  mx: 1,
                  '&.Mui-selected': {
                    backgroundColor: `${textColor}20`,
                    '&:hover': {
                      backgroundColor: `${textColor}30`,
                    },
                  },
                  '&:hover': {
                    backgroundColor: `${textColor}10`,
                  },
                }}
              >
                <ListItemIcon 
                  sx={{ 
                    color: textColor,
                    minWidth: 40 
                  }}
                  aria-hidden="true"
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText 
                  primary={item.text} 
                  sx={{
                    color: textColor,
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
      
      <Divider role="presentation" />
      
      <List aria-label="Additional options">
        <ListItem disablePadding role="none">
          <ListItemButton
            component={Link}
            to="/settings"
            onClick={onClose}
            sx={{ mx: 1 }}
            role="menuitem"
          >
            <ListItemIcon sx={{ minWidth: 40 }} aria-hidden="true">
              <Settings />
            </ListItemIcon>
            <ListItemText primary="Settings" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding role="none">
          <ListItemButton
            component={Link}
            to="/about-feedback"
            onClick={onClose}
            sx={{ mx: 1 }}
            role="menuitem"
          >
            <ListItemIcon sx={{ minWidth: 40 }} aria-hidden="true">
              <Info />
            </ListItemIcon>
            <ListItemText primary="About & Feedback" />
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Sidebar;
