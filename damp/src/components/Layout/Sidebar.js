import React from 'react';
import { Drawer, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import { Home, Restaurant, Book, Person } from '@mui/icons-material';
import { Link } from 'react-router-dom';

const Sidebar = ({ open, onClose }) => {
  const menuItems = [
    { text: 'Home', icon: <Home />, path: '/' },
    { text: 'Meal Planner', icon: <Restaurant />, path: '/meal-planner' },
    { text: 'Recipes', icon: <Book />, path: '/recipes' },
    { text: 'Profile', icon: <Person />, path: '/profile' },
  ];

  return (
    <Drawer anchor="left" open={open} onClose={onClose}>
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} component={Link} to={item.path} onClick={onClose}>
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;
