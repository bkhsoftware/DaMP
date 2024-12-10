// src/pages/RecipeSearch.js
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FixedSizeGrid } from 'react-window';
import AutoSizer from 'react-virtualized-auto-sizer';
import InfiniteScroll from 'react-infinite-scroll-component';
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
  IconButton,
  CircularProgress,
  Skeleton
} from '@mui/material';
import { Search, Clear, Add } from '@mui/icons-material';
import { alpha } from '@mui/material/styles';
import { useSelector, useDispatch } from 'react-redux';
import { fetchRecipesAsync } from '../store/slices/recipesSlice';
import RecipeCard from '../components/RecipeCard';
import { useTheme } from '@mui/material/styles';
import { 
  selectFilteredAndSortedRecipes, 
  selectRecipeStatus, 
  selectRecipeError 
} from '../store/selectors/recipeSelectors';
import { usePagination } from '../hooks/usePagination';
import VirtualizedGrid from '../components/VirtualizedGrid';
import RecipeSearchLoading from './RecipeSearchLoading';

const RecipeSearch = () => {
  const [filters, setFilters] = useState({
    category: '',
    cuisine: '',
    searchTerm: '',
    sortBy: '',
    direction: 'asc'
  });
  const [page, setPage] = useState(1);
  const ITEMS_PER_PAGE = 12;
  const CARD_WIDTH = 350; // Approximate width of a recipe card
  const CARD_HEIGHT = 400; // Approximate height of a recipe card
  const GAP = 16; // Gap between cards

  const recipes = useSelector(state => 
    selectFilteredAndSortedRecipes(state, filters)
  );
  const status = useSelector(selectRecipeStatus);
  const error = useSelector(selectRecipeError);

  const {
    paginatedItems: displayedRecipes,
    hasMore,
    loadMore,
    reset: resetPagination
  } = usePagination(recipes);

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

  // Reset pagination when filters change
  useEffect(() => {
    resetPagination();
  }, [filters, resetPagination]);

  const renderRecipeCard = useCallback((recipe) => (
    <RecipeCard key={recipe.id} {...recipe} />
  ), []);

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

  const RecipeGridWithVirtualization = useCallback(
    ({ width }) => {
      const columnCount = Math.floor((width + GAP) / (CARD_WIDTH + GAP));
      const rowCount = Math.ceil(recipes.length / columnCount);

      const Cell = ({ columnIndex, rowIndex, style }) => {
        const index = rowIndex * columnCount + columnIndex;
        if (index >= recipes.length) return null;

        const recipe = recipes[index];
        
        return (
          <Box
            style={{
              ...style,
              padding: GAP / 2,
            }}
          >
            <RecipeCard {...recipe} />
          </Box>
        );
      };

      return (
        <FixedSizeGrid
          columnCount={columnCount}
          columnWidth={CARD_WIDTH + GAP}
          height={800} // You might want to adjust this
          rowCount={rowCount}
          rowHeight={CARD_HEIGHT + GAP}
          width={width}
        >
          {Cell}
        </FixedSizeGrid>
      );
    },
    [recipes]
  );

  if (status === 'loading') {
    return <RecipeSearchLoading />;
  }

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
        {status === 'loading' && recipes.length === 0 ? (
          <Box display="flex" justifyContent="center" p={4}>
            <CircularProgress />
          </Box>
        ) : (
          <Box height="800px">
            <InfiniteScroll
              dataLength={displayedRecipes.length}
              next={loadMore}
              hasMore={hasMore}
              loader={
                <Box display="flex" justifyContent="center" p={2}>
                  <CircularProgress />
                </Box>
              }
              endMessage={
                <Box textAlign="center" p={2} color="text.secondary">
                  No more recipes to load.
                </Box>
              }
              scrollThreshold={0.9}
            >
              <VirtualizedGrid
                items={displayedRecipes}
                renderItem={renderRecipeCard}
              />
            </InfiniteScroll>
          </Box>
        )}
      </Grid>
    </Grid>
  );
};

export default RecipeSearch;
