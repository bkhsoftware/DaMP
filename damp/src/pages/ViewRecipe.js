// src/pages/ViewRecipe.js
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Card, CardContent, CardMedia, Typography, List, ListItem, Divider, Rating, Box, TextField, Button, Chip, CircularProgress, Paper, Grid, IconButton, useTheme } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { Timer, Restaurant, LocalDining, Favorite, FavoriteBorder, Share, Print, ShoppingCart } from '@mui/icons-material';
import { fetchRecipeByIdAsync } from '../store/slices/recipesSlice';
import { useNavigate } from 'react-router-dom';

const ViewRecipe = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const theme = useTheme();
  const { currentRecipe, status, error } = useSelector((state) => state.recipes);
  const [newReview, setNewReview] = useState({ rating: 0, comment: '' });
  const [isFavorite, setIsFavorite] = useState(false);
  
  useEffect(() => {
    dispatch(fetchRecipeByIdAsync(id));
  }, [dispatch, id]);

  const handleAddToShoppingList = () => {
    // Implement shopping list functionality
    console.log('Add to shopping list');
  };

  const handleShare = () => {
    // Implement share functionality
    console.log('Share recipe');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSubmitReview = () => {
    // Implement review submission
    console.log('Submit review:', newReview);
    setNewReview({ rating: 0, comment: '' });
  };

  const handleClose = () => {
    navigate('/recipes');
  };

  if (status === 'loading') {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  if (status === 'failed') {
    return (
      <Paper sx={{ p: 3, bgcolor: 'error.light', color: 'error.contrastText' }}>
        <Typography>Error: {error}</Typography>
      </Paper>
    );
  }

  // Using dummy data until we have real data
  const recipe = {
    id: 1,
    title: 'Pasta Carbonara',
    image: '/path/to/image',
    preparationTime: 30,
    servings: 4,
    difficulty: 'Medium',
    tags: ['Italian', 'Pasta', 'Main Course'],
    ingredients: [
      { item: 'Spaghetti', amount: '400g' },
      { item: 'Eggs', amount: '4 large' },
      { item: 'Pecorino cheese', amount: '100g' },
      { item: 'Guanciale', amount: '150g' },
      { item: 'Black pepper', amount: 'to taste' }
    ],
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
      fiber: 2,
      sugar: 1
    },
    reviews: [
      { user: 'User1', rating: 5, comment: 'Great recipe!', date: '2024-01-15' },
      { user: 'User2', rating: 4, comment: 'Delicious, but a bit too rich for me.', date: '2024-01-14' },
    ],
  };

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card>
          <CardMedia
            component="img"
            height="400"
            image={recipe.image}
            alt={recipe.title}
            sx={{ objectFit: 'cover' }}
          />
          <CardContent>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h4" component="h1">{recipe.title}</Typography>
              <Button
                onClick={handleClose}
                startIcon={<ArrowBack />}
                sx={{ mb: 2 }}
              >
                Back to Recipes
              </Button>
              <Box>
                <IconButton onClick={() => setIsFavorite(!isFavorite)}>
                  {isFavorite ? <Favorite color="error" /> : <FavoriteBorder />}
                </IconButton>
                <IconButton onClick={handleShare}>
                  <Share />
                </IconButton>
                <IconButton onClick={handlePrint}>
                  <Print />
                </IconButton>
              </Box>
            </Box>

            <Box display="flex" gap={2} mb={3}>
              {recipe.tags.map((tag) => (
                <Chip key={tag} label={tag} />
              ))}
            </Box>

            <Grid container spacing={3} mb={3}>
              <Grid item xs={6} sm={3}>
                <Box display="flex" alignItems="center" gap={1}>
                  <Timer />
                  <Typography>{recipe.preparationTime} min</Typography>
                </Box>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Box display="flex" alignItems="center" gap={1}>
                  <Restaurant />
                  <Typography>{recipe.servings} servings</Typography>
                </Box>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Box display="flex" alignItems="center" gap={1}>
                  <LocalDining />
                  <Typography>{recipe.difficulty}</Typography>
                </Box>
              </Grid>
            </Grid>

            <Button
              variant="contained"
              startIcon={<ShoppingCart />}
              onClick={handleAddToShoppingList}
              sx={{ mb: 3 }}
              fullWidth
            >
              Add Ingredients to Shopping List
            </Button>

            <Typography variant="h5" gutterBottom>Ingredients</Typography>
            <List>
              {recipe.ingredients.map((ingredient, index) => (
                <ListItem key={index} sx={{ py: 1 }}>
                  <Typography>
                    <strong>{ingredient.amount}</strong> {ingredient.item}
                  </Typography>
                </ListItem>
              ))}
            </List>

            <Typography variant="h5" gutterBottom>Instructions</Typography>
            <List>
              {recipe.instructions.map((step, index) => (
                <ListItem key={index} sx={{ py: 1 }}>
                  <Typography>
                    <strong>{index + 1}.</strong> {step}
                  </Typography>
                </ListItem>
              ))}
            </List>

            <Typography variant="h5" gutterBottom>Nutrition Information</Typography>
            <Grid container spacing={2} sx={{ mb: 3 }}>
              {Object.entries(recipe.nutritionInfo).map(([key, value]) => (
                <Grid item xs={6} sm={4} md={2} key={key}>
                  <Paper elevation={1} sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h6">{value}</Typography>
                    <Typography variant="caption" textTransform="capitalize">{key}</Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>

            <Divider sx={{ my: 4 }} />

            <Typography variant="h5" gutterBottom>Reviews</Typography>
            {recipe.reviews.map((review, index) => (
              <Paper key={index} sx={{ p: 2, mb: 2 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="subtitle1">{review.user}</Typography>
                  <Typography variant="caption">{review.date}</Typography>
                </Box>
                <Rating value={review.rating} readOnly />
                <Typography variant="body2">{review.comment}</Typography>
              </Paper>
            ))}

            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" gutterBottom>Add Your Review</Typography>
              <Rating 
                value={newReview.rating}
                onChange={(event, newValue) => {
                  setNewReview(prev => ({ ...prev, rating: newValue }));
                }}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                multiline
                rows={4}
                label="Your Comment"
                value={newReview.comment}
                onChange={(e) => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
                sx={{ mb: 2 }}
              />
              <Button 
                variant="contained" 
                onClick={handleSubmitReview}
                disabled={!newReview.rating || !newReview.comment}
              >
                Submit Review
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default ViewRecipe;
