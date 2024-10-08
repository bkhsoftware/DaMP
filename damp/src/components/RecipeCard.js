// src/components/RecipeCard.js
import React from 'react';
import { Card, CardContent, CardMedia, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

const RecipeCard = ({ id, title, image, description, time, rating }) => {
  return (
    <Card>
      <CardMedia
        component="img"
        height="140"
        image={image}
        alt={title}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Time: {time} minutes | Rating: {rating}/5
        </Typography>
        <Button component={Link} to={`/recipe/${id}`} variant="contained" size="small">
          View Recipe
        </Button>
      </CardContent>
    </Card>
  );
};

export default RecipeCard;
