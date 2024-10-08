// src/components/MealItem.js
import React from 'react';
import { Card, CardContent, Typography, Button, Box } from '@mui/material';

const MealItem = ({ title, ingredients, nutritionalInfo, onAddToGrocery, onEdit, onRemove }) => {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6">{title}</Typography>
        <Typography variant="body2">Ingredients: {ingredients.join(', ')}</Typography>
        <Typography variant="body2">Calories: {nutritionalInfo.calories} | Protein: {nutritionalInfo.protein}g</Typography>
        <Box mt={2}>
          <Button onClick={onAddToGrocery} variant="outlined" size="small">Add to Grocery List</Button>
          <Button onClick={onEdit} variant="outlined" size="small">Edit</Button>
          <Button onClick={onRemove} variant="outlined" size="small" color="error">Remove</Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default MealItem;
