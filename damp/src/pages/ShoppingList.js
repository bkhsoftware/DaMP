// src/pages/ShoppingList.js
import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { List, ListItem, ListItemText, Checkbox, IconButton, TextField, Button, Grid, CircularProgress, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { fetchShoppingListAsync, updateShoppingListAsync } from '../store/slices/shoppingListSlice';

const ShoppingList = () => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.shoppingList);
  const [newItem, setNewItem] = React.useState('');

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchShoppingListAsync());
    }
  }, [status, dispatch]);

  const handleToggle = (id) => {
    const updatedItems = items.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    );
    dispatch(updateShoppingListAsync(updatedItems));
  };

  const handleDelete = (id) => {
    const updatedItems = items.filter(item => item.id !== id);
    dispatch(updateShoppingListAsync(updatedItems));
  };

  const handleAddItem = () => {
    if (newItem.trim() !== '') {
      const updatedItems = [...items, { id: Date.now(), name: newItem, quantity: '', category: '', checked: false }];
      dispatch(updateShoppingListAsync(updatedItems));
      setNewItem('');
    }
  };

  if (status === 'loading') {
    return <CircularProgress />;
  }

  if (status === 'failed') {
    return <Typography color="error">Error: {error}</Typography>;
  }

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <TextField
          fullWidth
          label="Add new item"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
        />
        <Button onClick={handleAddItem} variant="contained" color="primary">
          Add Item
        </Button>
      </Grid>
      <Grid item xs={12}>
        <List>
          {items.map((item) => (
            <ListItem key={item.id} secondaryAction={
              <IconButton edge="end" aria-label="delete" onClick={() => handleDelete(item.id)}>
                <DeleteIcon />
              </IconButton>
            }>
              <Checkbox
                edge="start"
                checked={item.checked}
                onChange={() => handleToggle(item.id)}
              />
              <ListItemText
                primary={item.name}
                secondary={`${item.quantity} - ${item.category}`}
              />
            </ListItem>
          ))}
        </List>
      </Grid>
    </Grid>
  );
};

export default ShoppingList;
