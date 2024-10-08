// src/pages/ViewRecipe.js
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Card, CardContent, CardMedia, Typography, List, ListItem, Divider, Rating, Box } from '@mui/material';
import { fetchRecipeByIdAsync } from '../store/slices/recipesSlice';


const ViewRecipe = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentRecipe, status, error } = useSelector((state) => state.recipes);
  
  useEffect(() => {
    dispatch(fetchRecipeByIdAsync(id));
  }, [dispatch, id]);

  if (status === 'loading') {
    return <div>Loading...</div>;
  }

  if (status === 'failed') {
    return <div>Error: {error}</div>;
  }

  if (!currentRecipe) {
    return <div>No recipe found</div>;
  }

  // Dummy data for demonstration
  const recipe = {
    id: 1,
    title: 'Pasta Carbonara',
    image: '/path/to/image',
    ingredients: ['Spaghetti', 'Eggs', 'Pecorino cheese', 'Guanciale', 'Black pepper'],
    instructions: [
      'Cook pasta in salted water.',
      'Fry guanciale until crispy.',
      'Mix eggs, cheese, and pepper in a bowl.',
      'Toss hot pasta with egg mixture and guanciale.',
    ],
    nutritionInfo: {
      calories: 200,
      fat: 10,
      carbs: 30,
      protein: 5,
    },
    reviews: [
      { user: 'User1', rating: 5, comment: 'Great recipe!' },
      { user: 'User2', rating: 4, comment: 'Delicious, but a bit too rich for me.' },
    ],
  };

  return (
    <Card>
      <CardMedia
        component="img"
        height="300"
        image={recipe.image}
        alt={recipe.title}
      />
      <CardContent>
        <Typography variant="h4" gutterBottom>{recipe.title}</Typography>
        
        <Typography variant="h6">Ingredients:</Typography>
        <List>
          {recipe.ingredients.map((ingredient, index) => (
            <ListItem key={index}>{ingredient}</ListItem>
          ))}
        </List>

        <Typography variant="h6">Instructions:</Typography>
        <List>
          {recipe.instructions.map((step, index) => (
            <ListItem key={index}>{`${index + 1}. ${step}`}</ListItem>
          ))}
        </List>

        <Typography variant="h6">Nutrition Information:</Typography>
        <Typography>
          Calories: {recipe.nutritionInfo.calories} kcal | 
          Fat: {recipe.nutritionInfo.fat}g | 
          Carbs: {recipe.nutritionInfo.carbs}g | 
          Protein: {recipe.nutritionInfo.protein}g
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Typography variant="h6">Reviews:</Typography>
        {recipe.reviews.map((review, index) => (
          <Box key={index} mb={2}>
            <Typography variant="subtitle1">{review.user}</Typography>
            <Rating value={review.rating} readOnly />
            <Typography variant="body2">{review.comment}</Typography>
          </Box>
        ))}
      </CardContent>
    </Card>
  );
};

export default ViewRecipe;
