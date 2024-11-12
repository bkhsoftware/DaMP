// src/pages/ShoppingList.js
import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Paper, 
  Typography, 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText, 
  ListItemSecondaryAction, 
  Checkbox, 
  IconButton, 
  Button, 
  TextField, 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem, 
  Grid, 
  Divider, 
  useTheme,
  Chip,
  Alert,
  Snackbar,
} from '@mui/material';
import { 
  Delete, 
  Edit, 
  Add, 
  Share, 
  Print, 
  Sort, 
  FilterList,
  SaveAlt,
  Refresh,
} from '@mui/icons-material';
import { useSelector } from 'react-redux';

const categories = [
  'Fruits',
  'Vegetables',
  'Dairy',
  'Meat & Seafood',
  'Grains & Bread',
  'Pantry',
  'Frozen',
  'Other'
];

// Helper to extract shopping items from meal plan
const extractShoppingItems = (mealPlan) => {
  const items = new Map(); // Use Map to combine duplicate ingredients

  Object.values(mealPlan.meals).forEach(meal => {
    meal.foods.forEach(food => {
      const key = food.name.toLowerCase();
      if (items.has(key)) {
        const existingItem = items.get(key);
        // Combine quantities if possible
        if (existingItem.unit === food.servingSize.split(' ')[1]) {
          existingItem.quantity += parseFloat(food.servingSize.split(' ')[0]);
        } else {
          existingItem.additionalQuantities.push(food.servingSize);
        }
      } else {
        const [quantity, unit] = food.servingSize.split(' ');
        items.set(key, {
          id: Date.now() + Math.random(),
          name: food.name,
          quantity: parseFloat(quantity),
          unit: unit,
          category: food.category || 'Other',
          checked: false,
          additionalQuantities: [],
          fromMealPlan: true
        });
      }
    });
  });

  return Array.from(items.values());
};

const ShoppingList = ({ mealPlan = null, embedded = false }) => {
  const theme = useTheme();
  const sectionColors = theme.palette.sections.shoppingList;

  // Define button styles using the section colors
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

  // Style objects for consistent theming
  const styles = {
    buttons: {
      contained: {
        bgcolor: sectionColors.primary,
        color: 'white',
        '&:hover': {
          bgcolor: sectionColors.secondary,
        },
        '&:active': {
          bgcolor: sectionColors.secondary,
        },
        '&.Mui-focused': {
          bgcolor: sectionColors.secondary,
        }
      },
      outlined: {
        color: sectionColors.primary,
        borderColor: sectionColors.primary,
        '&:hover': {
          color: sectionColors.secondary,
          borderColor: sectionColors.secondary,
          bgcolor: 'transparent',
        },
        '&:active': {
          color: sectionColors.secondary,
          borderColor: sectionColors.secondary,
        },
        '&.Mui-focused': {
          color: sectionColors.secondary,
          borderColor: sectionColors.secondary,
        }
      },
      text: {
        color: sectionColors.primary,
        '&:hover': {
          color: sectionColors.secondary,
          bgcolor: 'transparent',
        },
        '&:active': {
          color: sectionColors.secondary,
        },
        '&.Mui-focused': {
          color: sectionColors.secondary,
        }
      }
    },
    formControls: {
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
    iconButton: {
      color: sectionColors.primary,
      '&:hover': {
        color: sectionColors.secondary,
      }
    },
    checkbox: {
      '&.Mui-checked': {
        color: sectionColors.primary,
      },
      '&:hover': {
        color: sectionColors.secondary,
      }
    }
  };

  const [items, setItems] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [newItem, setNewItem] = useState({ name: '', quantity: '', unit: '', category: '' });
  const [sortType, setSortType] = useState('added');
  const [filterCategory, setFilterCategory] = useState('all');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });

  // Load initial items or items from meal plan
  useEffect(() => {
    // If we're passed a meal plan, extract items from it
    if (mealPlan) {
      const mealPlanItems = extractShoppingItems(mealPlan);
      // Merge with existing non-meal-plan items
      const existingItems = items.filter(item => !item.fromMealPlan);
      setItems([...existingItems, ...mealPlanItems]);
      setSnackbar({
        open: true,
        message: 'Shopping list updated from meal plan',
        severity: 'success'
      });
    }
  }, [mealPlan]);

  const handleToggle = (id) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const handleEdit = (item) => {
    setEditItem(item);
    setNewItem({
      name: item.name,
      quantity: item.quantity,
      unit: item.unit || '',
      category: item.category
    });
    setDialogOpen(true);
  };

  const handleDelete = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const handleAddItem = () => {
    setEditItem(null);
    setNewItem({ name: '', quantity: '', unit: '', category: 'Other' });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editItem) {
      setItems(items.map(item =>
        item.id === editItem.id ? { 
          ...item, 
          name: newItem.name,
          quantity: newItem.quantity,
          unit: newItem.unit,
          category: newItem.category
        } : item
      ));
    } else {
      setItems([...items, { 
        ...newItem, 
        id: Date.now(), 
        checked: false,
        additionalQuantities: [],
        fromMealPlan: false
      }]);
    }
    setDialogOpen(false);
  };

  const handleRemoveChecked = () => {
    setItems(items.filter(item => !item.checked));
  };

  const handleShare = () => {
    // TODO: Implement share functionality
    setSnackbar({
      open: true,
      message: 'Sharing functionality coming soon!',
      severity: 'info'
    });
  };

  const handlePrint = () => {
    window.print();
  };

  // Get sorted and filtered items
  const getFilteredAndSortedItems = () => {
    let filteredItems = filterCategory === 'all' 
      ? items 
      : items.filter(item => item.category === filterCategory);

    return filteredItems.sort((a, b) => {
      switch (sortType) {
        case 'category':
          return a.category.localeCompare(b.category);
        case 'name':
          return a.name.localeCompare(b.name);
        case 'status':
          return a.checked === b.checked ? 0 : a.checked ? 1 : -1;
        default: // 'added'
          return 0; // maintain current order
      }
    });
  };

  const sortedItems = getFilteredAndSortedItems();

  return (
    <Box>
      {!embedded && (
        <Typography variant="h4" gutterBottom>
          Shopping List
        </Typography>
      )}

      <Paper sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={2} alignItems="center" sx={{ mb: 3 }}>
          <Grid item xs>
            <Box display="flex" gap={1}>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={handleAddItem}
                sx={buttonStyles.contained}
              >
                Add Item
              </Button>
              <Button
                variant="outlined"
                startIcon={<Share />}
                onClick={handleShare}
                sx={buttonStyles.outlined}
              >
                Share
              </Button>
              <Button
                variant="outlined"
                startIcon={<Print />}
                onClick={handlePrint}
                sx={buttonStyles.outlined}
              >
                Print
              </Button>
            </Box>
          </Grid>
          <Grid item>
            <FormControl sx={{ minWidth: 120, mr: 1, ...styles.formControls }}>
              <InputLabel>Sort By</InputLabel>
              <Select
                value={sortType}
                label="Sort By"
                onChange={(e) => setSortType(e.target.value)}
                size="small"
              >
                <MenuItem value="added">Added</MenuItem>
                <MenuItem value="category">Category</MenuItem>
                <MenuItem value="name">Name</MenuItem>
                <MenuItem value="status">Status</MenuItem>
              </Select>
            </FormControl>
            <FormControl sx={{ minWidth: 120, ...styles.formControls }}>
              <InputLabel>Category</InputLabel>
              <Select
                value={filterCategory}
                label="Category"
                onChange={(e) => setFilterCategory(e.target.value)}
                size="small"
              >
                <MenuItem value="all">All</MenuItem>
                {categories.map(category => (
                  <MenuItem key={category} value={category}>{category}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="body2" color="text.secondary">
            {items.filter(item => item.checked).length} of {items.length} items checked
          </Typography>
          <Button
            size="small"
            startIcon={<Delete />}
            onClick={handleRemoveChecked}
            disabled={!items.some(item => item.checked)}
            sx={buttonStyles.text}
          >
            Remove Checked
          </Button>
        </Box>

        <List>
          {sortedItems.map((item) => (
            <React.Fragment key={item.id}>
              {sortType === 'category' && sortedItems.indexOf(item) === 0 || 
               (sortType === 'category' && item.category !== sortedItems[sortedItems.indexOf(item) - 1].category) ? (
                <ListItem>
                  <Typography variant="subtitle1" sx={{ color: sectionColors.primary }}>
                    {item.category}
                  </Typography>
                </ListItem>
              ) : null}
              <ListItem
                sx={{
                  bgcolor: item.checked ? 'action.hover' : 'background.paper',
                  borderRadius: 1,
                  mb: 1,
                  '&:hover': {
                    bgcolor: 'action.hover',
                  },
                }}
              >
                <ListItemIcon>
                  <Checkbox
                    edge="start"
                    checked={item.checked}
                    onChange={() => handleToggle(item.id)}
                    sx={styles.checkbox}
                  />
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Box display="flex" alignItems="center" gap={1}>
                      {item.name}
                      {item.fromMealPlan && (
                        <Chip 
                          label="From Meal Plan" 
                          size="small" 
                          sx={{
                            bgcolor: sectionColors.primary,
                            color: 'white',
                          }}
                        />
                      )}
                    </Box>
                  }
                  secondary={
                    <Box>
                      {item.quantity} {item.unit}
                      {item.additionalQuantities?.map((qty, i) => (
                        <Chip
                          key={i}
                          label={qty}
                          size="small"
                          sx={{ ml: 1 }}
                        />
                      ))}
                    </Box>
                  }
                  sx={{
                    textDecoration: item.checked ? 'line-through' : 'none',
                  }}
                />
                <ListItemSecondaryAction>
                  <IconButton 
                    edge="end" 
                    onClick={() => handleEdit(item)}
                    sx={styles.iconButton}
                  >
                    <Edit />
                  </IconButton>
                  <IconButton 
                    edge="end" 
                    onClick={() => handleDelete(item.id)}
                    sx={styles.iconButton}
                  >
                    <Delete />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
            </React.Fragment>
          ))}
        </List>
      </Paper>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
        <DialogTitle>
          {editItem ? 'Edit Item' : 'Add New Item'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Item Name"
                value={newItem.name}
                onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                sx={styles.formControls}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Quantity"
                value={newItem.quantity}
                onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
                sx={styles.formControls}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Unit"
                value={newItem.unit}
                onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })}
                sx={styles.formControls}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth sx={styles.formControls}>
                <InputLabel>Category</InputLabel>
                <Select
                  value={newItem.category}
                  label="Category"
                  onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                >
                  {categories.map((category) => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button 
            onClick={() => setDialogOpen(false)} 
            sx={buttonStyles.text}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleSave}
            variant="contained"
            disabled={!newItem.name || !newItem.quantity}
            sx={buttonStyles.contained}
          >
            {editItem ? 'Save' : 'Add'}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert 
          onClose={() => setSnackbar({ ...snackbar, open: false })} 
          severity={snackbar.severity}
          sx={{
            ...(snackbar.severity === 'success' && {
              bgcolor: sectionColors.primary,
              color: 'white',
            }),
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ShoppingList;
