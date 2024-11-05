// src/pages/EditRecipe.js
import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Typography, CircularProgress } from '@mui/material';
import RecipeForm from '../components/RecipeForm';
import { fetchRecipeByIdAsync, updateRecipeAsync } from '../store/slices/recipesSlice';

const EditRecipe = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentRecipe, status } = useSelector((state) => state.recipes);

  useEffect(() => {
    dispatch(fetchRecipeByIdAsync(id));
  }, [dispatch, id]);

  const handleSubmit = async (recipeData) => {
    try {
      await dispatch(updateRecipeAsync({ id, ...recipeData })).unwrap();
      navigate('/recipes');
    } catch (error) {
      console.error('Failed to update recipe:', error);
    }
  };

  if (status === 'loading') {
    return <CircularProgress />;
  }

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" gutterBottom>
        Edit Recipe
      </Typography>
      {currentRecipe && (
        <RecipeForm 
          initialData={currentRecipe} 
          onSubmit={handleSubmit} 
          isEditing={true} 
        />
      )}
    </Container>
  );
};

export default EditRecipe;
