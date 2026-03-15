const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const db = require('../models/db');

router.post('/register', async (req, res) => {
  const { username, password, role } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  db.query('INSERT INTO users (username, password, role) VALUES (?,?,?)',
    [username, hashed, role || 'employee'], (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: ' تم التسجيل بنجاح!' });
    });
});

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  db.query('SELECT * FROM users WHERE username = ?', [username], async (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length > 0) {
      const match = await bcrypt.compare(password, results[0].password);
      if (match) {
        res.json({ 
          message: ' تم تسجيل الدخول بنجاح', 
          role: results[0].role,
          userId: results[0].id
        });
      } else {
        res.status(401).json({ message: 'كلمة المرور غير صحيحة' });
      }
    } else {
      res.status(401).json({ message: ' المستخدم غير موجود' });
    }
  });
});

module.exports = router;