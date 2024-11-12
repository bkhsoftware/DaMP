import React from 'react';
import { Card, CardContent, CardMedia, Typography, Button, Rating, Box, Chip, useTheme } from '@mui/material';
import { Link } from 'react-router-dom';
import { AccessTime, Restaurant } from '@mui/icons-material';

const RecipeCard = ({ id, title, image, description, time, rating, difficulty, cuisine, sectionColors }) => {
  const theme = useTheme();
  // Use passed sectionColors or default to recipes section colors
  const colors = sectionColors || theme.palette.sections.recipes;

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia
        component="img"
        height="140"
        image={image || '/api/placeholder/400/140'}
        alt={title}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h6" component="h2">
          {title}
        </Typography>
        
        <Box display="flex" gap={1} mb={1}>
          {cuisine && (
            <Chip 
              label={cuisine} 
              size="small" 
              sx={{ 
                bgcolor: colors.primary,
                color: 'white',
              }}
            />
          )}
          {difficulty && (
            <Chip 
              label={difficulty} 
              size="small" 
              variant="outlined"
              sx={{ 
                borderColor: colors.primary,
                color: colors.primary,
              }}
            />
          )}
        </Box>

        <Typography variant="body2" color="text.secondary" paragraph>
          {description}
        </Typography>

        <Box display="flex" alignItems="center" mb={1}>
          <AccessTime sx={{ fontSize: 20, color: colors.primary, mr: 0.5 }} />
          <Typography variant="body2" color="text.secondary">
            {time} min
          </Typography>
          <Restaurant sx={{ fontSize: 20, color: colors.primary, ml: 2, mr: 0.5 }} />
          <Typography variant="body2" color="text.secondary">
            {difficulty}
          </Typography>
        </Box>

        {rating && (
          <Box display="flex" alignItems="center" mb={2}>
            <Rating 
              value={rating} 
              readOnly 
              size="small"
              sx={{
                '& .MuiRating-iconFilled': {
                  color: colors.primary,
                },
              }}
            />
            <Typography variant="body2" color="text.secondary" ml={1}>
              {rating}/5
            </Typography>
          </Box>
        )}

        <Button 
          component={Link} 
          to={`/recipe/${id}`}
          variant="contained"
          fullWidth
          sx={{
            backgroundColor: `${colors.primary} !important`,
            color: '#fff',
            '&:hover': {
              backgroundColor: `${colors.secondary} !important`,
            }
          }}
        >
          View Recipe
        </Button>
      </CardContent>
    </Card>
  );
};

export default RecipeCard;
