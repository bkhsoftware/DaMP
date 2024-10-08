// src/App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Box, IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Sidebar from './components/Layout/Sidebar';
import Home from './pages/Home';
import MealPlanner from './pages/MealPlanner';
import RecipeSearch from './pages/RecipeSearch';
import ShoppingList from './pages/ShoppingList';
import UserProfile from './pages/UserProfile';
import ViewRecipe from './pages/ViewRecipe';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <Router>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header />
        <IconButton
          color="inherit"
          aria-label="open drawer"
          onClick={toggleSidebar}
          edge="start"
          sx={{ m: 2 }}
        >
          <MenuIcon />
        </IconButton>
        <Sidebar open={sidebarOpen} onClose={toggleSidebar} />
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/meal-planner" element={<MealPlanner />} />
            <Route path="/recipe-search" element={<RecipeSearch />} />
            <Route path="/shopping-list" element={<ShoppingList />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/recipe/:id" element={<ViewRecipe />} />
          </Routes>
        </Box>
        <Footer />
      </Box>
    </Router>
  );
}

export default App;
