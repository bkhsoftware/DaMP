import React, { useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Typography, Button, Box, CircularProgress } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import RecipeForm from '../components/RecipeForm';
import { fetchRecipeByIdAsync, updateRecipeAsync } from '../store/slices/recipesSlice';

const EditRecipe = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { currentRecipe, status } = useSelector((state) => state.recipes);
  
  // Get the return path from state or default to /recipes
  const returnPath = location.state?.from || '/recipes';

  useEffect(() => {
    dispatch(fetchRecipeByIdAsync(id));
  }, [dispatch, id]);

  const handleSubmit = async (recipeData) => {
    try {
      await dispatch(updateRecipeAsync({ id, ...recipeData })).unwrap();
      navigate(returnPath);
    } catch (error) {
      console.error('Failed to update recipe:', error);
    }
  };

  const handleClose = () => {
    navigate(returnPath);
  };

  if (status === 'loading') {
    return <CircularProgress />;
  }

  return (
    <Container maxWidth="lg">
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Edit Recipe</Typography>
        <Button
          startIcon={<ArrowBack />}
          onClick={handleClose}
        >
          Back to {returnPath === '/meal-planner' ? 'Meal Planner' : 'Recipes'}
        </Button>
      </Box>
      {currentRecipe && (
        <RecipeForm 
          initialData={currentRecipe} 
          onSubmit={handleSubmit} 
          onCancel={handleClose}
          isEditing={true} 
        />
      )}
    </Container>
  );
};

export default EditRecipe;
