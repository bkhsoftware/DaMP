// src/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { Pool } = require('pg');
const Joi = require('joi');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const nodemailer = require('nodemailer');

const app = express();
const port = process.env.PORT || 3000;

const FRONTEND_URL_ = 'http://localhost:3001';

// Middleware
const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:3001',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));
app.use(helmet());
app.use(express.json());

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'An unexpected error occurred',
    message: process.env.NODE_ENV === 'production' ? null : err.message
  });
});

// Database connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

/* TODO: Once you have your SSL certificate and are ready for production, replace the above with this
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? {
    rejectUnauthorized: true,
    ca: fs.readFileSync('/path/to/server-ca.pem').toString(),
    key: fs.readFileSync('/path/to/client-key.pem').toString(),
    cert: fs.readFileSync('/path/to/client-cert.pem').toString(),
  } : undefined
});*/

const debugLog = (message, data = {}) => {
  if (process.env.NODE_ENV !== 'production') {
    console.log(`[DEBUG] ${message}`, data);
  }
};

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the DaMP API' });
});

// Sync endpoint
app.get('/api/sync/version', (req, res) => {
  // For now, just return a static version. In the future, this would be dynamic.
  res.json({ version: '1.0', lastUpdated: new Date().toISOString() });
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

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


// TODO: Extend Joi validation to all endpoints
/*
const mealPlanSchema = Joi.object({
  plan: Joi.object().required()
});

function validateMealPlan(req, res, next) {
  const { error } = mealPlanSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  next();
}

app.post('/api/meal-plan', validateMealPlan, async (req, res) => {
  // ...
});*/

// User registration
app.post('/api/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const { rows } = await pool.query(
      'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id, username, email',
      [username, email, hashedPassword]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred during registration' });
  }
});

// User login
app.post('/api/login', async (req, res) => {
  try {
    debugLog('Login attempt', { email: req.body.email });
    
    const { email, password } = req.body;
    
    // Log the query we're about to execute
    debugLog('Executing user query', { email });
    
    const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    debugLog('Query results', { rowCount: rows.length });
    
    if (rows.length === 0) {
      debugLog('No user found with email', { email });
      return res.status(400).json({ error: 'Invalid email or password' });
    }
    
    debugLog('User found, comparing passwords');
    const validPassword = await bcrypt.compare(password, rows[0].password);
    debugLog('Password comparison result', { validPassword });
    
    if (!validPassword) {
      debugLog('Invalid password');
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { userId: rows[0].id },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );
    debugLog('Login successful, token generated');

    res.json({ 
      token,
      user: {
        id: rows[0].id,
        username: rows[0].username,
        email: rows[0].email
      }
    });
  } catch (err) {
    debugLog('Login error:', err);
    console.error('Login error:', err);
    res.status(500).json({ error: 'An error occurred during login' });
  }
});

// Foods endpoint
app.get('/api/foods', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const { rows, rowCount } = await pool.query('SELECT * FROM Foods LIMIT $1 OFFSET $2', [limit, offset]);
    res.json({
      foods: rows,
      currentPage: page,
      totalPages: Math.ceil(rowCount / limit)
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred while fetching foods' });
  }
});

// Meal Plan
app.get('/api/meal-plan', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM meal_plans WHERE user_id = $1', [req.user.id]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred while fetching meal plan' });
  }
});

app.post('/api/meal-plan', async (req, res) => {
  try {
    const { plan } = req.body;
    const { rows } = await pool.query(
      'INSERT INTO meal_plans (user_id, plan) VALUES ($1, $2) RETURNING *',
      [req.user.id, plan]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred while creating meal plan' });
  }
});

// Shopping List
app.get('/api/shopping-list', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM shopping_lists WHERE user_id = $1', [req.user.id]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred while fetching shopping list' });
  }
});

app.post('/api/shopping-list', async (req, res) => {
  try {
    const { items } = req.body;
    const { rows } = await pool.query(
      'INSERT INTO shopping_lists (user_id, items) VALUES ($1, $2) RETURNING *',
      [req.user.id, items]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred while creating shopping list' });
  }
});

// User Profile
app.get('/api/user-profile', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT id, username, email FROM users WHERE id = $1', [req.user.id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred while fetching user profile' });
  }
});

app.put('/api/user-profile', async (req, res) => {
  try {
    const { username, email } = req.body;
    const { rows } = await pool.query(
      'UPDATE users SET username = $1, email = $2 WHERE id = $3 RETURNING id, username, email',
      [username, email, req.user.id]
    );
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred while updating user profile' });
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

app.post('/api/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    
    // Check if user exists
    const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Email not found' });
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour from now

    // Store reset token in database
    await pool.query(
      'UPDATE users SET reset_token = $1, reset_token_expiry = $2 WHERE email = $3',
      [resetToken, resetTokenExpiry, email]
    );

    // Send email with reset link
    const resetLink = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;
    
    // Configure email transport (use your preferred email service)
    const transporter = nodemailer.createTransport({
      // Configure your email provider here
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Password Reset Request',
      html: `
        <p>You requested a password reset.</p>
        <p>Click this <a href="${resetLink}">link</a> to reset your password.</p>
        <p>This link will expire in 1 hour.</p>
      `
    });

    res.json({ message: 'Password reset email sent' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error processing password reset request' });
  }
});

app.get('/api/reset-password/:token/validate', async (req, res) => {
  try {
    const { token } = req.params;
    
    // Check if token exists and is valid
    const { rows } = await pool.query(
      'SELECT * FROM users WHERE reset_token = $1 AND reset_token_expiry > NOW()',
      [token]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid or expired reset token' });
    }

    res.json({ valid: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error validating reset token' });
  }
});

app.post('/api/reset-password/:token', async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;
    
    // Check if token exists and is valid
    const { rows } = await pool.query(
      'SELECT * FROM users WHERE reset_token = $1 AND reset_token_expiry > NOW()',
      [token]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid or expired reset token' });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Update password and clear reset token
    await pool.query(
      'UPDATE users SET password = $1, reset_token = NULL, reset_token_expiry = NULL WHERE reset_token = $2',
      [hashedPassword, token]
    );

    res.json({ message: 'Password reset successful' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error resetting password' });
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

module.exports = app;
