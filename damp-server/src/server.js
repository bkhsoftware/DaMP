// src/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { Pool } = require('pg');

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

// Nutrients endpoint
app.get('/api/nutrients/:foodId', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM Nutrients WHERE food_id = $1', [req.params.foodId]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred while fetching nutrients' });
  }
});

// Sync endpoint
app.get('/api/sync/version', (req, res) => {
  // For now, just return a static version. In the future, this would be dynamic.
  res.json({ version: '1.0', lastUpdated: new Date().toISOString() });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
