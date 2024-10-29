// scripts/initDb.js
const { Pool } = require('pg');
const bcrypt = require('bcrypt');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

async function initializeDatabase() {
  try {
    // Create a test user with hashed password
    const hashedPassword = await bcrypt.hash('test123', 10);
    const userResult = await pool.query(
      'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id',
      ['testuser', 'test@example.com', hashedPassword]
    );
    
    const userId = userResult.rows[0].id;

    // Create user profile
    await pool.query(
      'INSERT INTO user_profiles (user_id, first_name, last_name, dietary_preferences, health_goals) VALUES ($1, $2, $3, $4, $5)',
      [
        userId,
        'Test',
        'User',
        JSON.stringify({ vegetarian: false, allergies: [] }),
        JSON.stringify({ target_weight: null, activity_level: 'moderate' })
      ]
    );

    // Create user settings
    await pool.query(
      'INSERT INTO user_settings (user_id) VALUES ($1)',
      [userId]
    );

    console.log('Database initialized successfully!');
    console.log('Test user created:');
    console.log('Email: test@example.com');
    console.log('Password: test123');

  } catch (err) {
    console.error('Error initializing database:', err);
  } finally {
    await pool.end();
  }
}

initializeDatabase();
