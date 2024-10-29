// src/pages/ShoppingList.js
import React, { useState } from 'react';
import { Box, Paper, Typography, List, ListItem, ListItemIcon, ListItemText, ListItemSecondaryAction, Checkbox, IconButton, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions, FormControl, InputLabel, Select, MenuItem, Grid, Divider, useTheme } from '@mui/material';
import { Delete, Edit, Add, Share, Print, Sort, FilterList } from '@mui/icons-material';

const categories = [
  'Fruits',
  'Vegetables',
  'Dairy',
  'Meat',
  'Pantry',
  'Other'
];

const ShoppingList = () => {
  const theme = useTheme();
  const [items, setItems] = useState([
    { id: 1, name: 'Apples', quantity: '2 kg', category: 'Fruits', checked: true },
    { id: 2, name: 'Spinach', quantity: '1 bunch', category: 'Vegetables', checked: true },
    { id: 3, name: 'Almond Milk', quantity: '1 liter', category: 'Dairy', checked: false },
    { id: 4, name: 'Chicken', quantity: '1.5 kg', category: 'Meat', checked: false },
    { id: 5, name: 'Olive Oil', quantity: '500 ml', category: 'Pantry', checked: true }
  ]);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [newItem, setNewItem] = useState({ name: '', quantity: '', category: '' });
  const [sortByCategory, setSortByCategory] = useState(false);

  const handleToggle = (id) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const handleEdit = (item) => {
    setEditItem(item);
    setNewItem(item);
    setDialogOpen(true);
  };

  const handleDelete = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const handleAddItem = () => {
    setEditItem(null);
    setNewItem({ name: '', quantity: '', category: '' });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editItem) {
      setItems(items.map(item =>
        item.id === editItem.id ? { ...newItem, id: item.id } : item
      ));
    } else {
      setItems([...items, { ...newItem, id: Date.now(), checked: false }]);
    }
    setDialogOpen(false);
  };

  const handleRemoveChecked = () => {
    setItems(items.filter(item => !item.checked));
  };

  const handleSelectAll = () => {
    const allChecked = items.every(item => item.checked);
    setItems(items.map(item => ({ ...item, checked: !allChecked })));
  };

  const handleShare = () => {
    // Implement share functionality
    console.log('Share list');
  };

  const handlePrint = () => {
    window.print();
  };

  const sortedItems = sortByCategory
    ? [...items].sort((a, b) => a.category.localeCompare(b.category))
    : items;

  return (
    <Box>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={2} alignItems="center" sx={{ mb: 3 }}>
          <Grid item xs>
            <Typography variant="h5">Shopping List</Typography>
          </Grid>
          <Grid item>
            <Button startIcon={<Share />} onClick={handleShare}>
              Share
            </Button>
            <Button startIcon={<Print />} onClick={handlePrint}>
              Print
            </Button>
          </Grid>
        </Grid>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleAddItem}
            >
              Add Item
            </Button>
          </Grid>
          <Grid item>
            <Button
              variant="outlined"
              startIcon={<Delete />}
              onClick={handleRemoveChecked}
            >
              Remove Checked
            </Button>
          </Grid>
          <Grid item>
            <Button
              variant="outlined"
              startIcon={<Sort />}
              onClick={() => setSortByCategory(!sortByCategory)}
            >
              {sortByCategory ? 'Sort by Added' : 'Sort by Category'}
            </Button>
          </Grid>
        </Grid>

        <List>
          {sortedItems.map((item) => (
            <React.Fragment key={item.id}>
              {sortByCategory && sortedItems.indexOf(item) === 0 || 
               (sortByCategory && item.category !== sortedItems[sortedItems.indexOf(item) - 1].category) ? (
                <ListItem>
                  <Typography variant="subtitle1" color="primary">
                    {item.category}
                  </Typography>
                </ListItem>
              ) : null}
              <ListItem
                sx={{
                  bgcolor: item.checked ? 'action.hover' : 'background.paper',
                  borderRadius: 1,
                  mb: 1,
                }}
              >
                <ListItemIcon>
                  <Checkbox
                    edge="start"
                    checked={item.checked}
                    onChange={() => handleToggle(item.id)}
                  />
                </ListItemIcon>
                <ListItemText
                  primary={item.name}
                  secondary={`${item.quantity} - ${item.category}`}
                  sx={{
                    textDecoration: item.checked ? 'line-through' : 'none',
                  }}
                />
                <ListItemSecondaryAction>
                  <IconButton edge="end" onClick={() => handleEdit(item)}>
                    <Edit />
                  </IconButton>
                  <IconButton edge="end" onClick={() => handleDelete(item.id)}>
                    <Delete />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
            </React.Fragment>
          ))}
        </List>
      </Paper>

      {/* Add/Edit Item Dialog */}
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
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Quantity"
                value={newItem.quantity}
                onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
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
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button 
            onClick={handleSave}
            variant="contained"
            disabled={!newItem.name || !newItem.quantity || !newItem.category}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ShoppingList;
