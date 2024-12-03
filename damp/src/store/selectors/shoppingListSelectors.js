// src/store/selectors/shoppingListSelectors.js
import { createSelector } from '@reduxjs/toolkit';

// Basic selectors
export const selectShoppingListState = (state) => state.shoppingList;
export const selectShoppingItems = (state) => state.shoppingList.items;
export const selectShoppingListStatus = (state) => state.shoppingList.status;
export const selectShoppingListError = (state) => state.shoppingList.error;

// Select items by category
export const selectItemsByCategory = createSelector(
  [selectShoppingItems, (state, category) => category],
  (items, category) => 
    category ? items.filter(item => item.category === category) : items
);

// Select checked/unchecked items
export const selectItemsByCheckStatus = createSelector(
  [selectShoppingItems, (state, checked) => checked],
  (items, checked) => items.filter(item => item.checked === checked)
);

// Select items statistics
export const selectShoppingListStats = createSelector(
  [selectShoppingItems],
  (items) => ({
    total: items.length,
    checked: items.filter(item => item.checked).length,
    unchecked: items.filter(item => !item.checked).length,
    categoryCounts: items.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + 1;
      return acc;
    }, {})
  })
);

// Select categorized and sorted items
export const selectCategorizedItems = createSelector(
  [selectShoppingItems],
  (items) => {
    const categorized = items.reduce((acc, item) => {
      const category = item.category || 'Other';
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(item);
      return acc;
    }, {});

    // Sort items within each category
    Object.keys(categorized).forEach(category => {
      categorized[category].sort((a, b) => a.name.localeCompare(b.name));
    });

    return categorized;
  }
);

// Select filtered and sorted items
export const selectFilteredAndSortedItems = createSelector(
  [
    selectShoppingItems,
    (state, { filterCategory, filterChecked, sortType, searchTerm }) => 
      ({ filterCategory, filterChecked, sortType, searchTerm })
  ],
  (items, { filterCategory, filterChecked, sortType, searchTerm }) => {
    let filteredItems = [...items];

    // Apply category filter
    if (filterCategory && filterCategory !== 'all') {
      filteredItems = filteredItems.filter(item => item.category === filterCategory);
    }

    // Apply checked status filter
    if (filterChecked !== undefined) {
      filteredItems = filteredItems.filter(item => item.checked === filterChecked);
    }

    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filteredItems = filteredItems.filter(item => 
        item.name.toLowerCase().includes(term)
      );
    }

    // Apply sorting
    switch (sortType) {
      case 'name':
        filteredItems.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'category':
        filteredItems.sort((a, b) => a.category.localeCompare(b.category));
        break;
      case 'status':
        filteredItems.sort((a, b) => {
          if (a.checked === b.checked) return 0;
          return a.checked ? 1 : -1;
        });
        break;
      case 'added':
        // Assuming items have a createdAt property
        filteredItems.sort((a, b) => 
          new Date(b.createdAt) - new Date(a.createdAt)
        );
        break;
      default:
        // Keep original order
        break;
    }

    return filteredItems;
  }
);

// Select combined items by name (merge duplicates)
export const selectCombinedItems = createSelector(
  [selectShoppingItems],
  (items) => {
    const combinedMap = new Map();

    items.forEach(item => {
      const key = item.name.toLowerCase();
      if (combinedMap.has(key)) {
        const existing = combinedMap.get(key);
        if (existing.unit === item.unit) {
          existing.quantity += item.quantity;
        } else {
          existing.additionalQuantities.push(`${item.quantity} ${item.unit}`);
        }
        // Merge checked status (if any item is unchecked, the combined item is unchecked)
        existing.checked = existing.checked && item.checked;
      } else {
        combinedMap.set(key, {
          ...item,
          additionalQuantities: []
        });
      }
    });

    return Array.from(combinedMap.values());
  }
);

// Select items ready for export (e.g., for printing or sharing)
export const selectExportableItems = createSelector(
  [selectCategorizedItems],
  (categorizedItems) => {
    const exportFormat = {};
    
    Object.entries(categorizedItems).forEach(([category, items]) => {
      exportFormat[category] = items.map(item => ({
        name: item.name,
        quantity: item.quantity,
        unit: item.unit,
        notes: item.notes,
        checked: item.checked
      }));
    });

    return exportFormat;
  }
);
