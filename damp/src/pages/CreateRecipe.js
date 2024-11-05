// src/pages/CreateRecipe.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Container, Typography } from '@mui/material';
import RecipeForm from '../components/RecipeForm';
import { createRecipeAsync } from '../store/slices/recipesSlice';

const CreateRecipe = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (recipeData) => {
    try {
      await dispatch(createRecipeAsync(recipeData)).unwrap();
      navigate('/recipes');
    } catch (error) {
      console.error('Failed to create recipe:', error);
    }
  };

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" gutterBottom>
        Create New Recipe
      </Typography>
      <RecipeForm onSubmit={handleSubmit} />
    </Container>
  );
};

export default CreateRecipe;
