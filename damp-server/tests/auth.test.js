// tests/auth.test.js
const request = require('supertest');
const { Pool } = require('pg');
const bcrypt = require('bcrypt');
require('dotenv').config();

const app = require('../src/server');

// Create a separate pool for tests
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? {
    rejectUnauthorized: true
  } : false
});

describe('Authentication', () => {
  let testUserId;
  let server;

  beforeAll(async () => {
    // Create a test user
    const hashedPassword = await bcrypt.hash('test123', 10);
    const result = await pool.query(
      'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id',
      ['testuser_temp', 'test_temp@example.com', hashedPassword]
    );
    testUserId = result.rows[0].id;

    // Also verify our existing test user
    const existingTestUser = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      ['test@example.com']
    );
    console.log('Existing test user:', existingTestUser.rows[0]);
  });

  afterAll(async () => {
    // Clean up test user
    await pool.query('DELETE FROM users WHERE id = $1', [testUserId]);
    await pool.end();
  });

  describe('POST /api/login', () => {
    it('should successfully log in with correct credentials', async () => {
      const response = await request(app)
        .post('/api/login')
        .send({
          email: 'test_temp@example.com',
          password: 'test123'
        });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('token');
    });

    // Test existing test user
    it('should successfully log in with existing test user', async () => {
      const response = await request(app)
        .post('/api/login')
        .send({
          email: 'test@example.com',
          password: 'test123'
        });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('token');
    });

    it('should fail with incorrect password', async () => {
      const response = await request(app)
        .post('/api/login')
        .send({
          email: 'test_temp@example.com',
          password: 'wrongpassword'
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });

    it('should fail with non-existent email', async () => {
      const response = await request(app)
        .post('/api/login')
        .send({
          email: 'nonexistent@example.com',
          password: 'test123'
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });
  });
});
