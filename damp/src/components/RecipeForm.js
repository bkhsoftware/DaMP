import React, { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  Button,
  Grid,
  Typography,
  Paper,
  Chip,
  Autocomplete,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Alert,
  useTheme,
} from '@mui/material';
import { Delete, Add, DragIndicator } from '@mui/icons-material';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';

const CUISINE_TYPES = [
  'Italian',
  'Chinese',
  'Japanese',
  'Mexican',
  'Indian',
  'American',
  'Mediterranean',
  'Thai',
  'French',
  'Greek',
];

const DIFFICULTY_LEVELS = ['Easy', 'Medium', 'Hard'];

const MEAL_TYPES = [
  'Breakfast',
  'Lunch',
  'Dinner',
  'Snack',
  'Dessert',
  'Appetizer',
];

const RecipeForm = ({ initialData, onSubmit, onCancel, isEditing = false }) => {
  const theme = useTheme();
  const sectionColors = theme.palette.sections.recipes;
  
  // Style objects for consistent theming
  const styles = {
    textField: {
      '& .MuiOutlinedInput-root': {
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
          borderColor: sectionColors.primary,
        },
        '&:hover .MuiOutlinedInput-notchedOutline': {
          borderColor: sectionColors.secondary,
        },
      },
      '& .MuiInputLabel-root.Mui-focused': {
        color: sectionColors.primary,
      }
    },
    select: {
      '& .MuiOutlinedInput-root': {
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
          borderColor: sectionColors.primary,
        }
      },
      '& .MuiInputLabel-root.Mui-focused': {
        color: sectionColors.primary,
      }
    },
    button: {
      contained: {
        backgroundColor: `${sectionColors.primary} !important`,
        color: '#fff',
        '&:hover': {
          backgroundColor: `${sectionColors.secondary} !important`,
        }
      },
      text: {
        color: sectionColors.primary,
        '&:hover': {
          color: sectionColors.secondary,
          backgroundColor: 'transparent'
        }
      }
    },
    chip: {
      root: {
        backgroundColor: sectionColors.primary,
        color: '#fff',
      },
      outlined: {
        color: sectionColors.primary,
        borderColor: sectionColors.primary,
      }
    }
  };

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    prepTime: '',
    cookTime: '',
    servings: '',
    difficulty: '',
    cuisine: '',
    mealType: '',
    ingredients: [],
    instructions: [],
    tags: [],
    notes: '',
    imageUrl: '',
    ...initialData,
  });

  const [errors, setErrors] = useState({});
  const [newIngredient, setNewIngredient] = useState({ item: '', amount: '', unit: '' });
  const [newInstruction, setNewInstruction] = useState('');
  const [newTag, setNewTag] = useState('');

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title) newErrors.title = 'Title is required';
    if (!formData.prepTime) newErrors.prepTime = 'Preparation time is required';
    if (!formData.cookTime) newErrors.cookTime = 'Cooking time is required';
    if (!formData.servings) newErrors.servings = 'Number of servings is required';
    if (!formData.difficulty) newErrors.difficulty = 'Difficulty level is required';
    if (formData.ingredients.length === 0) {
      newErrors.ingredients = 'At least one ingredient is required';
    }
    if (formData.instructions.length === 0) {
      newErrors.instructions = 'At least one instruction is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when field is edited
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleAddIngredient = () => {
    if (newIngredient.item && newIngredient.amount) {
      setFormData((prev) => ({
        ...prev,
        ingredients: [...prev.ingredients, { ...newIngredient }],
      }));
      setNewIngredient({ item: '', amount: '', unit: '' });
      setErrors((prev) => ({ ...prev, ingredients: undefined }));
    }
  };

  const handleRemoveIngredient = (index) => {
    setFormData((prev) => ({
      ...prev,
      ingredients: prev.ingredients.filter((_, i) => i !== index),
    }));
  };

  const handleAddInstruction = () => {
    if (newInstruction.trim()) {
      setFormData((prev) => ({
        ...prev,
        instructions: [...prev.instructions, newInstruction.trim()],
      }));
      setNewInstruction('');
      setErrors((prev) => ({ ...prev, instructions: undefined }));
    }
  };

  const handleRemoveInstruction = (index) => {
    setFormData((prev) => ({
      ...prev,
      instructions: prev.instructions.filter((_, i) => i !== index),
    }));
  };

  const handleAddTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()],
      }));
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }));
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(formData.instructions);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setFormData((prev) => ({
      ...prev,
      instructions: items,
    }));
  };

  return (
    <Paper className="p-6">
      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          {/* Basic Information */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Recipe Title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              error={!!errors.title}
              helperText={errors.title}
              required
              sx={styles.textField}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              multiline
              rows={3}
              sx={styles.textField}
            />
          </Grid>

          {/* Times and Servings */}
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="Prep Time (minutes)"
              name="prepTime"
              type="number"
              value={formData.prepTime}
              onChange={handleInputChange}
              error={!!errors.prepTime}
              helperText={errors.prepTime}
              required
              sx={styles.textField}
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="Cook Time (minutes)"
              name="cookTime"
              type="number"
              value={formData.cookTime}
              onChange={handleInputChange}
              error={!!errors.cookTime}
              helperText={errors.cookTime}
              required
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="Servings"
              name="servings"
              type="number"
              value={formData.servings}
              onChange={handleInputChange}
              error={!!errors.servings}
              helperText={errors.servings}
              required
            />
          </Grid>

          {/* Categories */}
          <Grid item xs={12} sm={4}>
            <FormControl fullWidth required error={!!errors.difficulty} sx={styles.select}>
              <InputLabel>Difficulty</InputLabel>
              <Select
                name="difficulty"
                value={formData.difficulty}
                onChange={handleInputChange}
                label="Difficulty"
              >
                {DIFFICULTY_LEVELS.map((level) => (
                  <MenuItem key={level} value={level}>{level}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={4}>
            <FormControl fullWidth>
              <InputLabel>Cuisine</InputLabel>
              <Select
                name="cuisine"
                value={formData.cuisine}
                onChange={handleInputChange}
                label="Cuisine"
              >
                {CUISINE_TYPES.map((cuisine) => (
                  <MenuItem key={cuisine} value={cuisine}>
                    {cuisine}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={4}>
            <FormControl fullWidth>
              <InputLabel>Meal Type</InputLabel>
              <Select
                name="mealType"
                value={formData.mealType}
                onChange={handleInputChange}
                label="Meal Type"
              >
                {MEAL_TYPES.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Ingredients */}
          <Grid item xs={12}>
            <Typography variant="h6" gutterBottom>
              Ingredients
            </Typography>
            {errors.ingredients && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {errors.ingredients}
              </Alert>
            )}
            <Grid container spacing={2} sx={{ mb: 2 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Ingredient"
                  value={newIngredient.item}
                  onChange={(e) =>
                    setNewIngredient((prev) => ({ ...prev, item: e.target.value }))
                  }
                />
              </Grid>
              <Grid item xs={12} sm={3}>
                <TextField
                  fullWidth
                  label="Amount"
                  value={newIngredient.amount}
                  onChange={(e) =>
                    setNewIngredient((prev) => ({ ...prev, amount: e.target.value }))
                  }
                />
              </Grid>
              <Grid item xs={12} sm={3}>
                <TextField
                  fullWidth
                  label="Unit"
                  value={newIngredient.unit}
                  onChange={(e) =>
                    setNewIngredient((prev) => ({ ...prev, unit: e.target.value }))
                  }
                />
              </Grid>
            </Grid>
            <Button
              variant="outlined"
              onClick={handleAddIngredient}
              startIcon={<Add />}
              disabled={!newIngredient.item || !newIngredient.amount}
            >
              Add Ingredient
            </Button>

            <List>
              {formData.ingredients.map((ingredient, index) => (
                <ListItem key={index} divider>
                  <ListItemText
                    primary={ingredient.item}
                    secondary={`${ingredient.amount} ${ingredient.unit}`}
                  />
                  <ListItemSecondaryAction>
                    <IconButton
                      edge="end"
                      aria-label="delete"
                      onClick={() => handleRemoveIngredient(index)}
                    >
                      <Delete />
                    </IconButton>
                  </ListItemSecondaryAction>
                </ListItem>
              ))}
            </List>
          </Grid>

          {/* Instructions */}
          <Grid item xs={12}>
            <Typography variant="h6" gutterBottom>
              Instructions
            </Typography>
            {errors.instructions && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {errors.instructions}
              </Alert>
            )}
            <Box sx={{ mb: 2 }}>
              <TextField
                fullWidth
                label="New Instruction"
                value={newInstruction}
                onChange={(e) => setNewInstruction(e.target.value)}
                multiline
                rows={2}
              />
              <Button
                variant="outlined"
                onClick={handleAddInstruction}
                startIcon={<Add />}
                disabled={!newInstruction.trim()}
                sx={{ mt: 1 }}
              >
                Add Instruction
              </Button>
            </Box>

            <DragDropContext onDragEnd={onDragEnd}>
              <Droppable droppableId="instructions">
                {(provided) => (
                  <List {...provided.droppableProps} ref={provided.innerRef}>
                    {formData.instructions.map((instruction, index) => (
                      <Draggable
                        key={index}
                        draggableId={`instruction-${index}`}
                        index={index}
                      >
                        {(provided) => (
                          <ListItem
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            divider
                          >
                            <Box {...provided.dragHandleProps} sx={{ mr: 2 }}>
                              <DragIndicator />
                            </Box>
                            <ListItemText
                              primary={`${index + 1}. ${instruction}`}
                            />
                            <ListItemSecondaryAction>
                              <IconButton
                                edge="end"
                                aria-label="delete"
                                onClick={() => handleRemoveInstruction(index)}
                              >
                                <Delete />
                              </IconButton>
                            </ListItemSecondaryAction>
                          </ListItem>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </List>
                )}
              </Droppable>
            </DragDropContext>
          </Grid>

          {/* Tags */}
          <Grid item xs={12}>
            <Box mb={2}>
              <TextField
                label="Add Tag"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                sx={styles.textField}
              />
              <Button
                variant="contained"
                onClick={handleAddTag}
                startIcon={<Add />}
                disabled={!newTag.trim()}
                sx={{ ...styles.button.contained, ml: 1 }}
              >
                Add Tag
              </Button>
            </Box>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {formData.tags.map((tag) => (
                <Chip
                  key={tag}
                  label={tag}
                  onDelete={() => handleRemoveTag(tag)}
                  sx={styles.chip.root}
                />
              ))}
            </Box>
          </Grid>

          {/* Notes */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Notes"
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              multiline
              rows={3}
            />
          </Grid>

          {/* Submit Buttons */}
          <Grid item xs={12} sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
            <Button
              onClick={onCancel}
              sx={styles.button.text}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              sx={styles.button.contained}
            >
              {isEditing ? 'Update Recipe' : 'Create Recipe'}
            </Button>
          </Grid>
        </Grid>
      </form>
    </Paper>
  );
};

export default RecipeForm;
