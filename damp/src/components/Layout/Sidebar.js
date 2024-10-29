// src/components/Layout/Sidebar.js
import React from 'react';
import { 
  Drawer, 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText,
  ListItemButton,
  Box,
  Typography,
  Divider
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
import { useTheme } from '@mui/material/styles';

const Sidebar = ({ open, onClose }) => {
  const theme = useTheme();
  const location = useLocation();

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

  return (
    <Drawer 
      anchor="left" 
      open={open} 
      onClose={onClose}
      sx={{
        '& .MuiDrawer-paper': {
          width: 280,
          boxSizing: 'border-box',
        },
      }}
    >
      <Box sx={{ p: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: 1 }}>
          DaMP
        </Typography>
      </Box>
      <Divider />
      <List sx={{ flex: 1 }}>
        {menuItems.map((item) => {
          const isSelected = location.pathname === item.path;
          const textColor = getColorForSection(item.section, isSelected);
          
          return (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                component={Link}
                to={item.path}
                onClick={onClose}
                selected={isSelected}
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
                <ListItemIcon sx={{ 
                  color: textColor,
                  minWidth: 40 
                }}>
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
      <Divider />
      <List>
        <ListItem disablePadding>
          <ListItemButton
            component={Link}
            to="/settings"
            onClick={onClose}
            sx={{ mx: 1 }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              <Settings />
            </ListItemIcon>
            <ListItemText primary="Settings" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton
            component={Link}
            to="/about-feedback"
            onClick={onClose}
            sx={{ mx: 1 }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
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
