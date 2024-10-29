// scripts/initDb.js
const { Pool } = require('pg');
const bcrypt = require('bcrypt');
require('dotenv').config();

if (!process.env.DATABASE_URL) {
  console.error('ERROR: DATABASE_URL is not set in .env file');
  process.exit(1);
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? {
    rejectUnauthorized: true
  } : false
});

async function testConnection() {
  try {
    const client = await pool.connect();
    console.log('Successfully connected to the database');
    client.release();
    return true;
  } catch (err) {
    console.error('Failed to connect to the database:', err.message);
    console.error('Please check your DATABASE_URL and ensure PostgreSQL is running');
    return false;
  }
}

async function createTestUser() {
  let client;
  try {
    if (!await testConnection()) {
      process.exit(1);
    }

    client = await pool.connect();
    
    // Check if test user already exists
    const existingUser = await client.query('SELECT id FROM users WHERE email = $1', ['test@example.com']);
    
    if (existingUser.rows.length === 0) {
      // Start a transaction
      await client.query('BEGIN');

      // Create test user
      const hashedPassword = await bcrypt.hash('test123', 10);
      const userResult = await client.query(
        'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id',
        ['testuser', 'test@example.com', hashedPassword]
      );
      
      const userId = userResult.rows[0].id;

      // Create user profile
      await client.query(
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
      await client.query(
        'INSERT INTO user_settings (user_id) VALUES ($1)',
        [userId]
      );

      // Commit transaction
      await client.query('COMMIT');

      console.log('Test user created successfully:');
      console.log('Email: test@example.com');
      console.log('Password: test123');
    } else {
      console.log('Test user already exists with id:', existingUser.rows[0].id);
      
      // Let's verify the test user has all required related records
      const userId = existingUser.rows[0].id;
      
      const profileExists = await client.query('SELECT id FROM user_profiles WHERE user_id = $1', [userId]);
      if (profileExists.rows.length === 0) {
        console.log('Creating missing user profile...');
        await client.query(
          'INSERT INTO user_profiles (user_id, first_name, last_name, dietary_preferences, health_goals) VALUES ($1, $2, $3, $4, $5)',
          [
            userId,
            'Test',
            'User',
            JSON.stringify({ vegetarian: false, allergies: [] }),
            JSON.stringify({ target_weight: null, activity_level: 'moderate' })
          ]
        );
      }

      const settingsExists = await client.query('SELECT id FROM user_settings WHERE user_id = $1', [userId]);
      if (settingsExists.rows.length === 0) {
        console.log('Creating missing user settings...');
        await client.query('INSERT INTO user_settings (user_id) VALUES ($1)', [userId]);
      }
    }

  } catch (err) {
    if (client) {
      await client.query('ROLLBACK');
    }
    console.error('Error creating test user:', err);
    throw err;
  } finally {
    if (client) {
      client.release();
    }
    await pool.end();
  }
}

// Run the initialization
createTestUser().catch(err => {
  console.error('Failed to create test user:', err);
  process.exit(1);
});
