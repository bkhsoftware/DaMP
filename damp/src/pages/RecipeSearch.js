// src/pages/RecipeSearch.js
import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Grid, TextField, Button, Select, MenuItem, FormControl, InputLabel } from '@mui/material';
import RecipeCard from '../components/RecipeCard';
import { fetchRecipesAsync } from '../store/slices/recipesSlice';

const RecipeSearch = () => {
  const dispatch = useDispatch();
  const { list: recipes, status, error } = useSelector((state) => state.recipes);

  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [cuisine, setCuisine] = useState('');
  

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchRecipesAsync());
    }
  }, [status, dispatch]);

  if (status === 'loading') {
    return <div>Loading...</div>;
  }

  if (status === 'failed') {
    return <div>Error: {error}</div>;
  }

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <TextField
          fullWidth
          label="Search recipes"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </Grid>
      <Grid item xs={6}>
        <FormControl fullWidth>
          <InputLabel>Category</InputLabel>
          <Select value={category} onChange={(e) => setCategory(e.target.value)}>
            <MenuItem value="breakfast">Breakfast</MenuItem>
            <MenuItem value="lunch">Lunch</MenuItem>
            <MenuItem value="dinner">Dinner</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={6}>
        <FormControl fullWidth>
          <InputLabel>Cuisine</InputLabel>
          <Select value={cuisine} onChange={(e) => setCuisine(e.target.value)}>
            <MenuItem value="italian">Italian</MenuItem>
            <MenuItem value="indian">Indian</MenuItem>
            <MenuItem value="mexican">Mexican</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12}>
        <Button variant="contained" color="primary">Search</Button>
      </Grid>
      {recipes.map((recipe) => (
        <Grid item xs={12} sm={6} md={4} key={recipe.id}>
          <RecipeCard {...recipe} />
        </Grid>
      ))}
    </Grid>
  );
};

export default RecipeSearch;
