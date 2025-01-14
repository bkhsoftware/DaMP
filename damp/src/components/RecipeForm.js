// src/components/RecipeForm.js
import React, { useState, useEffect, useRef } from 'react';
import {
  TextField,
  Button,
  Grid,
  Typography,
  Paper,
  Box,
  Chip,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Alert,
  FormControl,
  FormLabel,
  FormHelperText,
  Select,
  MenuItem,
  InputAdornment,
  Divider
} from '@mui/material';
import {
  Delete as DeleteIcon,
  Add as AddIcon,
  DragIndicator
} from '@mui/icons-material';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';

const CUISINE_TYPES = [
  'Italian', 'Chinese', 'Japanese', 'Mexican', 'Indian',
  'American', 'Mediterranean', 'Thai', 'French', 'Greek'
];

const DIFFICULTY_LEVELS = ['Easy', 'Medium', 'Hard'];

const validateField = (name, value) => {
  switch (name) {
    case 'title':
      if (!value.trim()) return 'Recipe title is required';
      return '';
    case 'prepTime':
      if (!value) return 'Preparation time is required';
      if (value < 0) return 'Preparation time cannot be negative';
      return '';
    case 'servings':
      if (!value) return 'Number of servings is required';
      if (value < 1) return 'Must have at least one serving';
      return '';
    default:
      return '';
  }
};

const RecipeForm = ({ initialData, onSubmit, onCancel, isEditing = false }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    prepTime: '',
    cookTime: '',
    servings: '',
    difficulty: 'Medium',
    cuisine: '',
    ingredients: [],
    instructions: [],
    tags: [],
    notes: '',
    ...initialData
  });

  const [formErrors, setFormErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [newIngredient, setNewIngredient] = useState({ item: '', amount: '', unit: '' });
  const [newInstruction, setNewInstruction] = useState('');
  const [newTag, setNewTag] = useState('');

  // Refs for focus management
  const titleInputRef = useRef(null);
  const errorSummaryRef = useRef(null);
  const ingredientInputRef = useRef(null);
  const instructionInputRef = useRef(null);

  // Set initial focus
  useEffect(() => {
    titleInputRef.current?.focus();
  }, []);

  // Handle error summary focus
  useEffect(() => {
    if (Object.keys(formErrors).length > 0) {
      errorSummaryRef.current?.focus();
    }
  }, [formErrors]);

  const validateForm = () => {
    const errors = {};
    
    // Validate required fields
    ['title', 'prepTime', 'servings'].forEach(field => {
      const error = validateField(field, formData[field]);
      if (error) errors[field] = error;
    });

    // Validate ingredients
    if (formData.ingredients.length === 0) {
      errors.ingredients = 'At least one ingredient is required';
    }

    // Validate instructions
    if (formData.instructions.length === 0) {
      errors.instructions = 'At least one instruction is required';
    }

    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const error = validateField(name, value);
      setFormErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    
    const error = validateField(name, formData[name]);
    setFormErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleAddIngredient = () => {
    if (newIngredient.item && newIngredient.amount) {
      setFormData(prev => ({
        ...prev,
        ingredients: [...prev.ingredients, { ...newIngredient }]
      }));
      setNewIngredient({ item: '', amount: '', unit: '' });
      ingredientInputRef.current?.focus();
      
      // Clear ingredient error if present
      if (formErrors.ingredients) {
        setFormErrors(prev => ({ ...prev, ingredients: undefined }));
      }

      // Announce to screen readers
      announceChange(`Added ingredient: ${newIngredient.amount} ${newIngredient.unit} ${newIngredient.item}`);
    }
  };

  const handleRemoveIngredient = (index) => {
    const removedIngredient = formData.ingredients[index];
    setFormData(prev => ({
      ...prev,
      ingredients: prev.ingredients.filter((_, i) => i !== index)
    }));
    announceChange(`Removed ingredient: ${removedIngredient.item}`);
  };

  const handleAddInstruction = () => {
    if (newInstruction.trim()) {
      setFormData(prev => ({
        ...prev,
        instructions: [...prev.instructions, newInstruction.trim()]
      }));
      setNewInstruction('');
      instructionInputRef.current?.focus();
      
      // Clear instruction error if present
      if (formErrors.instructions) {
        setFormErrors(prev => ({ ...prev, instructions: undefined }));
      }

      announceChange('Added new instruction step');
    }
  };

  const handleRemoveInstruction = (index) => {
    setFormData(prev => ({
      ...prev,
      instructions: prev.instructions.filter((_, i) => i !== index)
    }));
    announceChange('Removed instruction step');
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(formData.instructions);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setFormData(prev => ({ ...prev, instructions: items }));
    announceChange('Reordered instructions');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const errors = validateForm();
    setFormErrors(errors);
    setTouched({
      title: true,
      prepTime: true,
      servings: true,
    });

    if (Object.keys(errors).length === 0) {
      await onSubmit(formData);
    } else {
      errorSummaryRef.current?.focus();
    }
  };

  // Live region for announcements
  const announceChange = (message) => {
    const announcer = document.getElementById('recipe-form-announcer');
    if (announcer) {
      announcer.textContent = message;
    }
  };

  const hasErrors = Object.keys(formErrors).length > 0;

  return (
    <Paper 
      component="form"
      onSubmit={handleSubmit}
      sx={{ p: 3 }}
      aria-label={isEditing ? 'Edit recipe form' : 'New recipe form'}
    >
      {/* Live region for announcements */}
      <div
        id="recipe-form-announcer"
        aria-live="polite"
        aria-atomic="true"
        className="visually-hidden"
      />

      {/* Error Summary */}
      {hasErrors && (
        <Alert 
          severity="error" 
          ref={errorSummaryRef}
          tabIndex={-1}
          sx={{ mb: 3 }}
          role="alert"
        >
          <Typography variant="h6">Please correct the following errors:</Typography>
          <ul>
            {Object.entries(formErrors).map(([field, error]) => (
              <li key={field}>
                <Link href={`#${field}`}>{error}</Link>
              </li>
            ))}
          </ul>
        </Alert>
      )}

      {/* Basic Information */}
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <FormControl 
            fullWidth 
            error={touched.title && !!formErrors.title}
          >
            <FormLabel htmlFor="title">Recipe Title</FormLabel>
            <TextField
              id="title"
              name="title"
              inputRef={titleInputRef}
              value={formData.title}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.title && !!formErrors.title}
              aria-required="true"
              aria-invalid={touched.title && !!formErrors.title}
              aria-describedby={formErrors.title ? 'title-error' : undefined}
              fullWidth
            />
            {formErrors.title && (
              <FormHelperText id="title-error" error>
                {formErrors.title}
              </FormHelperText>
            )}
          </FormControl>
        </Grid>

        {/* Continue with other fields using similar patterns... */}
        {/* Times and Servings */}
        <Grid item xs={12} sm={4}>
          <FormControl 
            fullWidth 
            error={touched.prepTime && !!formErrors.prepTime}
          >
            <FormLabel htmlFor="prepTime">Preparation Time (minutes)</FormLabel>
            <TextField
              id="prepTime"
              name="prepTime"
              type="number"
              value={formData.prepTime}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.prepTime && !!formErrors.prepTime}
              aria-required="true"
              aria-invalid={touched.prepTime && !!formErrors.prepTime}
              fullWidth
            />
          </FormControl>
        </Grid>

        {/* Add similar FormControl wrappers for other fields... */}

        {/* Ingredients Section */}
        <Grid item xs={12}>
          <Typography variant="h6" gutterBottom>
            Ingredients
          </Typography>
          
          <Box 
            mb={2}
            role="region"
            aria-labelledby="ingredients-header"
          >
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Ingredient"
                  value={newIngredient.item}
                  onChange={(e) => setNewIngredient(prev => ({ ...prev, item: e.target.value }))}
                  inputRef={ingredientInputRef}
                  aria-label="New ingredient name"
                />
              </Grid>
              <Grid item xs={12} sm={3}>
                <TextField
                  fullWidth
                  label="Amount"
                  value={newIngredient.amount}
                  onChange={(e) => setNewIngredient(prev => ({ ...prev, amount: e.target.value }))}
                  aria-label="New ingredient amount"
                />
              </Grid>
              <Grid item xs={12} sm={3}>
                <TextField
                  fullWidth
                  label="Unit"
                  value={newIngredient.unit}
                  onChange={(e) => setNewIngredient(prev => ({ ...prev, unit: e.target.value }))}
                  aria-label="New ingredient unit"
                />
              </Grid>
            </Grid>
            
            <Button
              variant="outlined"
              onClick={handleAddIngredient}
              startIcon={<AddIcon />}
              disabled={!newIngredient.item || !newIngredient.amount}
              sx={{ mt: 1 }}
              aria-label="Add ingredient to list"
            >
              Add Ingredient
            </Button>
          </Box>

          <List aria-label="Current ingredients">
            {formData.ingredients.map((ingredient, index) => (
              <ListItem key={index} divider>
                <ListItemText
                  primary={`${ingredient.amount} ${ingredient.unit} ${ingredient.item}`}
                />
                <ListItemSecondaryAction>
                  <IconButton
                    edge="end"
                    aria-label={`Remove ${ingredient.item}`}
                    onClick={() => handleRemoveIngredient(index)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
        </Grid>

        {/* Instructions Section with drag and drop */}
        <Grid item xs={12}>
          <Typography variant="h6" gutterBottom id="instructions-header">
            Instructions
          </Typography>
          
          <Box mb={2}>
            <TextField
              fullWidth
              label="New Instruction"
              value={newInstruction}
              onChange={(e) => setNewInstruction(e.target.value)}
              inputRef={instructionInputRef}
              multiline
              rows={2}
              aria-label="New instruction step"
            />
            <Button
              variant="outlined"
              onClick={handleAddInstruction}
              startIcon={<AddIcon />}
              disabled={!newInstruction.trim()}
              sx={{ mt: 1 }}
              aria-label="Add instruction step"
            >
              Add Instruction
            </Button>
          </Box>

          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="instructions">
              {(provided) => (
                <List
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  aria-label="Current instructions"
                >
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
                            <DragIndicator aria-label={`Drag handle for step ${index + 1}`} />
                          </Box>
                          <ListItemText
                            primary={`Step ${index + 1}: ${instruction}`}
                          />
                          <ListItemSecondaryAction>
                            <IconButton
                              edge="end"
                              aria-label={`Remove step ${index + 1}`}
                              onClick={() => handleRemoveInstruction(index)}
                            >
                              <DeleteIcon />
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

        {/* Submit Buttons */}
        <Grid item xs={12} sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
          <Button
            onClick={onCancel}
            aria-label="Cancel form"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={hasErrors}
            aria-label={isEditing ? 'Save recipe changes' : 'Create new recipe'}
          >
            {isEditing ? 'Update Recipe' : 'Create Recipe'}
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default RecipeForm;
