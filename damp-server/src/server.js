// src/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { Pool } = require('pg');
const Joi = require('joi');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(helmet());
app.use(express.json());

// Database connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the DaMP API' });
});

// Sync endpoint
app.get('/api/sync/version', (req, res) => {
  // For now, just return a static version. In the future, this would be dynamic.
  res.json({ version: '1.0', lastUpdated: new Date().toISOString() });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

const foodSchema = Joi.object({
  fdc_id: Joi.number().integer().optional(),
  description: Joi.string().required(),
  food_category: Joi.string().optional(),
  data_type: Joi.string().optional(),
  publication_date: Joi.date().optional()
});

// Middleware for food validation
function validateFood(req, res, next) {
  const { error } = foodSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
}

// Foods endpoint
app.get('/api/foods', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM Foods LIMIT 100');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred while fetching foods' });
  }
});

app.post('/api/foods', validateFood, async (req, res) => {
  try {
    const { fdc_id, description, food_category, data_type, publication_date } = req.body;
    const { rows } = await pool.query(
      'INSERT INTO Foods (fdc_id, description, food_category, data_type, publication_date) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [fdc_id, description, food_category, data_type, publication_date]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred while creating the food' });
  }
});

// Update a food
app.put('/api/foods/:id', validateFood, async (req, res) => {
  try {
    const { id } = req.params;
    const { fdc_id, description, food_category, data_type, publication_date } = req.body;
    const { rows } = await pool.query(
      'UPDATE Foods SET fdc_id = $1, description = $2, food_category = $3, data_type = $4, publication_date = $5 WHERE id = $6 RETURNING *',
      [fdc_id, description, food_category, data_type, publication_date, id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Food not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred while updating the food' });
  }
});

// Delete a food
app.delete('/api/foods/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { rowCount } = await pool.query('DELETE FROM Foods WHERE id = $1', [id]);
    if (rowCount === 0) {
      return res.status(404).json({ error: 'Food not found' });
    }
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred while deleting the food' });
  }
});

const categorySchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().allow('').optional()
});

function validateCategory(req, res, next) {
  const { error } = categorySchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
}

// Categories endpoint
app.get('/api/categories', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM Categories');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred while fetching categories' });
  }
});


// Create a new category
app.post('/api/categories', validateCategory, async (req, res) => {
  try {
    const { name, description } = req.body;
    const { rows } = await pool.query(
      'INSERT INTO Categories (name, description) VALUES ($1, $2) RETURNING *',
      [name, description]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred while creating the category' });
  }
});

// Update a category
app.put('/api/categories/:id', validateCategory, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    const { rows } = await pool.query(
      'UPDATE Categories SET name = $1, description = $2 WHERE id = $3 RETURNING *',
      [name, description, id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Category not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred while updating the category' });
  }
});

// Delete a category
app.delete('/api/categories/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { rowCount } = await pool.query('DELETE FROM Categories WHERE id = $1', [id]);
    if (rowCount === 0) {
      return res.status(404).json({ error: 'Category not found' });
    }
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred while deleting the category' });
  }
});

const nutrientSchema = Joi.object({
  food_id: Joi.number().integer().required(),
  nutrient_id: Joi.number().integer().required(),
  nutrient_name: Joi.string().required(),
  nutrient_value: Joi.number().required(),
  unit_name: Joi.string().required()
});

function validateNutrient(req, res, next) {
  const { error } = nutrientSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
}

// GET all nutrients for a food
app.get('/api/nutrients/:foodId', async (req, res) => {
  try {
    const { foodId } = req.params;
    const { rows } = await pool.query('SELECT * FROM Nutrients WHERE food_id = $1', [foodId]);
    res.json(rows);
  } catch (err) {
    console.error('Detailed error:', err);
    res.status(500).json({ error: 'An error occurred while fetching nutrients', details: err.message });
  }
});

// POST a new nutrient
app.post('/api/nutrients', validateNutrient, async (req, res) => {
  try {
    const { food_id, nutrient_id, nutrient_name, nutrient_value, unit_name } = req.body;
    const { rows } = await pool.query(
      'INSERT INTO Nutrients (food_id, nutrient_id, nutrient_name, nutrient_value, unit_name) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [food_id, nutrient_id, nutrient_name, nutrient_value, unit_name]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error('Detailed error:', err);
    res.status(500).json({ error: 'An error occurred while creating the nutrient', details: err.message });
  }
});

// PUT (update) a nutrient
app.put('/api/nutrients/:id', validateNutrient, async (req, res) => {
  try {
    const { id } = req.params;
    const { food_id, nutrient_id, nutrient_name, nutrient_value, unit_name } = req.body;
    const { rows } = await pool.query(
      'UPDATE Nutrients SET food_id = $1, nutrient_id = $2, nutrient_name = $3, nutrient_value = $4, unit_name = $5 WHERE id = $6 RETURNING *',
      [food_id, nutrient_id, nutrient_name, nutrient_value, unit_name, id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Nutrient not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error('Detailed error:', err);
    res.status(500).json({ error: 'An error occurred while updating the nutrient', details: err.message });
  }
});

// DELETE a nutrient
app.delete('/api/nutrients/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { rowCount } = await pool.query('DELETE FROM Nutrients WHERE id = $1', [id]);
    if (rowCount === 0) {
      return res.status(404).json({ error: 'Nutrient not found' });
    }
    res.status(204).send();
  } catch (err) {
    console.error('Detailed error:', err);
    res.status(500).json({ error: 'An error occurred while deleting the nutrient', details: err.message });
  }
});

const foodCategorySchema = Joi.object({
  food_id: Joi.number().integer().required(),
  category_id: Joi.number().integer().required()
});

function validateFoodCategory(req, res, next) {
  const { error } = foodCategorySchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
}

// Associate a food with a category
app.post('/api/food-categories', validateFoodCategory, async (req, res) => {
  try {
    const { food_id, category_id } = req.body;
    const { rows } = await pool.query(
      'INSERT INTO food_categories (food_id, category_id) VALUES ($1, $2) RETURNING *',
      [food_id, category_id]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred while associating the food with the category' });
  }
});

// Get all categories for a food
app.get('/api/foods/:id/categories', async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await pool.query(
      'SELECT c.* FROM categories c JOIN food_categories fc ON c.id = fc.category_id WHERE fc.food_id = $1',
      [id]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred while fetching categories for the food' });
  }
});

// Get all foods in a category
app.get('/api/categories/:id/foods', async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await pool.query(
      'SELECT f.* FROM foods f JOIN food_categories fc ON f.id = fc.food_id WHERE fc.category_id = $1',
      [id]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred while fetching foods in the category' });
  }
});

// Remove a food from a category
app.delete('/api/food-categories', validateFoodCategory, async (req, res) => {
  try {
    const { food_id, category_id } = req.body;
    const { rowCount } = await pool.query(
      'DELETE FROM food_categories WHERE food_id = $1 AND category_id = $2',
      [food_id, category_id]
    );
    if (rowCount === 0) {
      return res.status(404).json({ error: 'Association not found' });
    }
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred while removing the food from the category' });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'An unexpected error occurred',
    message: process.env.NODE_ENV === 'production' ? null : err.message
  });
});
