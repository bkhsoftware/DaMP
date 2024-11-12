import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Container, Typography, Button, Box } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import RecipeForm from '../components/RecipeForm';
import { createRecipeAsync } from '../store/slices/recipesSlice';

const CreateRecipe = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  
  // Get the return path from state or default to /recipes
  const returnPath = location.state?.from || '/recipes';

  const handleSubmit = async (recipeData) => {
    try {
      await dispatch(createRecipeAsync(recipeData)).unwrap();
      navigate(returnPath);
    } catch (error) {
      console.error('Failed to create recipe:', error);
    }
  };

  const handleClose = () => {
    navigate(returnPath);
  };

  return (
    <Container maxWidth="lg">
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Create New Recipe</Typography>
        <Button
          startIcon={<ArrowBack />}
          onClick={handleClose}
        >
          Back to {returnPath === '/meal-planner' ? 'Meal Planner' : 'Recipes'}
        </Button>
      </Box>
      <RecipeForm onSubmit={handleSubmit} onCancel={handleClose} />
    </Container>
  );
};

export default CreateRecipe;
