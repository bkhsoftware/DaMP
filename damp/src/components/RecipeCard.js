// src/components/RecipeCard.js
import React from 'react';
import { 
  Card, 
  CardContent, 
  CardMedia, 
  Typography, 
  Button, 
  Rating, 
  Box, 
  Chip, 
  useTheme 
} from '@mui/material';
import { Link } from 'react-router-dom';
import { AccessTime, Restaurant } from '@mui/icons-material';

const RecipeCard = ({ 
  id, 
  title, 
  image, 
  description, 
  time, 
  rating, 
  difficulty, 
  cuisine, 
  sectionColors 
}) => {
  const theme = useTheme();
  // Use passed sectionColors or default to recipes section colors
  const colors = sectionColors || theme.palette.sections.recipes;

  return (
    <Card 
      role="article"
      aria-labelledby={`recipe-title-${id}`}
      sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}
    >
      <CardMedia
        component="img"
        height="140"
        image={image || '/api/placeholder/400/140'}
        alt={title}
        aria-hidden={!image} // Hide placeholder images from screen readers
        data-testid="recipe-image"
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography 
          variant="h6" 
          component="h2" 
          id={`recipe-title-${id}`}
          gutterBottom
        >
          {title}
        </Typography>
        
        <Box display="flex" gap={1} mb={1}>
          {cuisine && (
            <Chip 
              label={cuisine}
              role="status"
              aria-label={`Cuisine type: ${cuisine}`}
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
              role="status"
              aria-label={`Difficulty level: ${difficulty}`}
              size="small" 
              variant="outlined"
              sx={{ 
                borderColor: colors.primary,
                color: colors.primary,
              }}
            />
          )}
        </Box>

        <Typography 
          variant="body2" 
          color="text.secondary" 
          paragraph
          aria-label="Recipe description"
        >
          {description}
        </Typography>

        <Box 
          display="flex" 
          alignItems="center" 
          gap={2}
          aria-label="Recipe details"
        >
          <Box display="flex" alignItems="center">
            <AccessTime 
              sx={{ 
                fontSize: 20, 
                color: colors.primary, 
                mr: 0.5 
              }} 
              aria-hidden="true" 
            />
            <Typography 
              variant="body2" 
              color="text.secondary"
              aria-label="Preparation time"
            >
              {time} min
            </Typography>
          </Box>
          <Restaurant 
            sx={{ 
              fontSize: 20, 
              color: colors.primary, 
              ml: 2, 
              mr: 0.5 
            }}
            aria-hidden="true"
          />
          <Typography 
            variant="body2" 
            color="text.secondary"
            aria-label="Difficulty level"
          >
            {difficulty}
          </Typography>
        </Box>

        {rating && (
          <Box 
            display="flex" 
            alignItems="center" 
            mb={2}
            aria-label={`Rating: ${rating} out of 5 stars`}
          >
            <Rating 
              value={rating} 
              readOnly 
              size="small"
              aria-label={`Recipe rated ${rating} out of 5 stars`}
              sx={{
                '& .MuiRating-iconFilled': {
                  color: colors.primary,
                },
              }}
            />
            <Typography 
              variant="body2" 
              color="text.secondary" 
              ml={1}
              aria-hidden="true" // Screen readers already have the rating from the Rating component
            >
              {rating}/5
            </Typography>
          </Box>
        )}

        <Button 
          component={Link} 
          to={`/recipe/${id}`}
          variant="contained"
          fullWidth
          aria-label={`View full recipe for ${title}`}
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
