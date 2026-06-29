const express = require('express');
const router = express.Router();
const db = require('../config/db');
const bcrypt = require('bcryptjs');

// Register route
router.post('/register', async (req, res) => {
  const { username, email, password } = req.body;
  
  // Encrypt password
  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = 'INSERT INTO users (username, email, password) VALUES (?, ?, ?)';
  db.query(sql, [username, email, hashedPassword], (err, result) => {
    if (err) {
      res.json({ error: err.message });
    } else {
      res.json({ message: 'User registered successfully! ✅' });
    }
  });
});

// Get all users
router.get('/users', (req, res) => {
  db.query('SELECT id, username, email, created_at FROM users', (err, results) => {
    if (err) {
      res.json({ error: err.message });
    } else {
      res.json(results);
    }
  });
});

module.exports = router;