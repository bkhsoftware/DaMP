// src/pages/RecipeSearch.js
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Grid, 
  TextField, 
  Button, 
  Select, 
  MenuItem, 
  FormControl, 
  InputLabel,
  Card,
  CardContent,
  Box,
  Typography,
  Slider,
  Chip,
  InputAdornment,
  IconButton
} from '@mui/material';
import { Search, Clear, Add } from '@mui/icons-material';
import { alpha } from '@mui/material/styles';
import { useSelector, useDispatch } from 'react-redux';
import { fetchRecipesAsync } from '../store/slices/recipesSlice';
import RecipeCard from '../components/RecipeCard';
import { useTheme } from '@mui/material/styles';

const RecipeSearch = () => {
  const theme = useTheme();
  const sectionColors = theme.palette.sections.recipes;
  
  const buttonStyles = {
    contained: {
      backgroundColor: `${sectionColors.primary} !important`,
      color: '#fff',
      '&:hover': {
        backgroundColor: `${sectionColors.secondary} !important`,
      }
    },
    outlined: {
      color: `${sectionColors.primary} !important`,
      borderColor: `${sectionColors.primary} !important`,
      '&:hover': {
        color: `${sectionColors.secondary} !important`,
        borderColor: `${sectionColors.secondary} !important`,
        backgroundColor: 'transparent !important'
      }
    },
    text: {
      color: `${sectionColors.primary} !important`,
      '&:hover': {
        color: `${sectionColors.secondary} !important`,
        backgroundColor: 'transparent !important'
      }
    }
  };

  const formControlStyles = {
    '& .MuiOutlinedInput-root': {
      '&.Mui-focused fieldset': {
        borderColor: sectionColors.primary
      }
    },
    '& .MuiInputLabel-root.Mui-focused': {
      color: sectionColors.primary
    },
    '& .MuiSlider-root': {
      color: sectionColors.primary,
      '& .MuiSlider-thumb:hover': {
        boxShadow: `0px 0px 0px 8px ${alpha(sectionColors.primary, 0.16)}`
      },
      '& .MuiSlider-thumb.Mui-active': {
        boxShadow: `0px 0px 0px 14px ${alpha(sectionColors.primary, 0.16)}`
      }
    }
  };

  const navigate = useNavigate();
  const location = useLocation();

  const dispatch = useDispatch();
  const { list: recipes, status, error } = useSelector((state) => state.recipes);

  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [prepTime, setPrepTime] = useState([0, 120]);
  const [rating, setRating] = useState(0);
  const [ingredients, setIngredients] = useState([]);
  const [currentIngredient, setCurrentIngredient] = useState('');

  // Sample data
  const categories = ['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Dessert'];
  const cuisines = ['Italian', 'Indian', 'Chinese', 'Mexican', 'Japanese', 'Thai'];

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchRecipesAsync());
    }
  }, [status, dispatch]);

  const handleAddIngredient = () => {
    if (currentIngredient && !ingredients.includes(currentIngredient)) {
      setIngredients([...ingredients, currentIngredient]);
      setCurrentIngredient('');
    }
  };

  const handleRemoveIngredient = (ingredient) => {
    setIngredients(ingredients.filter(i => i !== ingredient));
  };

  const handleSearch = () => {
    // Implement search with filters
    console.log({
      searchTerm,
      category,
      cuisine,
      prepTime,
      rating,
      ingredients
    });
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setCategory('');
    setCuisine('');
    setPrepTime([0, 120]);
    setRating(0);
    setIngredients([]);
  };

  return (
    <Grid container spacing={3}>
      {/* Search Bar */}
      <Grid item xs={12}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h5">Recipes</Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => navigate('/recipes/new', { state: { from: location.pathname } })}
            sx={buttonStyles.contained}
          >
            Create Recipe
          </Button>
        </Box>
      </Grid>

      <Grid item xs={12}>
        <TextField
          fullWidth
          label="Search recipes"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={formControlStyles}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton 
                  onClick={handleSearch}
                  sx={{ color: sectionColors.primary }}
                >
                  <Search />
                </IconButton>
              </InputAdornment>
            )
          }}
        />
      </Grid>

      {/* Filters Card */}
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6">Advanced Filters</Typography>
              <Button 
                startIcon={<Clear />}
                onClick={handleClearFilters}
                sx={buttonStyles.text}
              >
                Clear Filters
              </Button>
            </Box>
            
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth sx={formControlStyles}>
                  <InputLabel>Category</InputLabel>
                  <Select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    label="Category"
                  >
                    {categories.map(cat => (
                      <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth sx={formControlStyles}>
                  <InputLabel>Cuisine</InputLabel>
                  <Select
                    value={cuisine}
                    onChange={(e) => setCuisine(e.target.value)}
                    label="Cuisine"
                  >
                    {cuisines.map(cui => (
                      <MenuItem key={cui} value={cui}>{cui}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                <Typography gutterBottom>Preparation Time (minutes)</Typography>
                <Slider
                  value={prepTime}
                  onChange={(e, newValue) => setPrepTime(newValue)}
                  valueLabelDisplay="auto"
                  min={0}
                  max={120}
                  sx={formControlStyles['& .MuiSlider-root']}
                />
              </Grid>

              <Grid item xs={12}>
                <Box mb={2}>
                  <TextField
                    fullWidth
                    label="Add Ingredient"
                    value={currentIngredient}
                    onChange={(e) => setCurrentIngredient(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddIngredient()}
                    sx={formControlStyles}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <Button 
                            onClick={handleAddIngredient}
                            sx={buttonStyles.text}
                          >
                            Add
                          </Button>
                        </InputAdornment>
                      )
                    }}
                  />
                </Box>
                <Box display="flex" flexWrap="wrap" gap={1}>
                  {ingredients.map((ingredient) => (
                    <Chip
                      key={ingredient}
                      label={ingredient}
                      onDelete={() => handleRemoveIngredient(ingredient)}
                      sx={{
                        bgcolor: sectionColors.primary,
                        color: 'white',
                        '& .MuiChip-deleteIcon': {
                          color: 'white',
                          '&:hover': {
                            color: alpha('#fff', 0.7)
                          }
                        }
                      }}
                    />
                  ))}
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* Recipe Results */}
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom>Results</Typography>
        <Grid container spacing={2}>
          {recipes.map((recipe) => (
            <Grid item xs={12} sm={6} md={4} key={recipe.id}>
              <RecipeCard {...recipe} sectionColors={sectionColors} />
            </Grid>
          ))}
        </Grid>
      </Grid>
    </Grid>
  );
};

export default RecipeSearch;
