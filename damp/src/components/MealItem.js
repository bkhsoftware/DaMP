// src/components/MealItem.js
import React from 'react';
import { Card, CardContent, Typography, Button, Box, Grid, Divider, Chip } from '@mui/material';

const MealItem = ({ title, ingredients, nutritionalInfo, onAddToGrocery, onEdit, onRemove }) => {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>{title}</Typography>
        
        {/* Foods/Ingredients Section */}
        <Box mb={2}>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            Foods:
          </Typography>
          <Grid container spacing={1}>
            {ingredients?.map((food, index) => (
              <Grid item key={index}>
                <Chip
                  label={`${food.name} (${food.servingSize})`}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              </Grid>
            ))}
          </Grid>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Nutritional Information */}
        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid item xs={3}>
            <Typography variant="subtitle2" color="text.secondary">Calories</Typography>
            <Typography variant="body1">{Math.round(nutritionalInfo?.calories || 0)} kcal</Typography>
          </Grid>
          <Grid item xs={3}>
            <Typography variant="subtitle2" color="text.secondary">Protein</Typography>
            <Typography variant="body1">{Math.round(nutritionalInfo?.protein || 0)}g</Typography>
          </Grid>
          <Grid item xs={3}>
            <Typography variant="subtitle2" color="text.secondary">Carbs</Typography>
            <Typography variant="body1">{Math.round(nutritionalInfo?.carbs || 0)}g</Typography>
          </Grid>
          <Grid item xs={3}>
            <Typography variant="subtitle2" color="text.secondary">Fat</Typography>
            <Typography variant="body1">{Math.round(nutritionalInfo?.fat || 0)}g</Typography>
          </Grid>
        </Grid>

        {/* Action Buttons */}
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button 
            onClick={onAddToGrocery} 
            variant="outlined" 
            size="small"
            color="primary"
          >
            Add to Grocery List
          </Button>
          <Button 
            onClick={onEdit} 
            variant="outlined" 
            size="small"
            color="secondary"
          >
            Edit
          </Button>
          <Button 
            onClick={onRemove} 
            variant="outlined" 
            size="small" 
            color="error"
          >
            Remove
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default MealItem;
