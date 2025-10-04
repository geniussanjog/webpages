
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const auth = require('../middleware/authMiddleware');
const db = require('../config/db');

// Register
router.post('/register', (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ msg: 'Please enter all fields' });
  }

  db.query('SELECT email FROM faculties WHERE email = ?', [email], async (err, results) => {
    if (err) throw err;

    if (results.length > 0) {
      return res.status(400).json({ msg: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    db.query('INSERT INTO faculties SET ?', { name, email, password: hashedPassword }, (err, result) => {
      if (err) throw err;
      res.status(201).json({ msg: 'User registered' });
    });
  });
});

// Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ msg: 'Please enter all fields' });
  }

  db.query('SELECT * FROM faculties WHERE email = ?', [email], async (err, results) => {
    if (err) throw err;

    if (results.length === 0) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    const user = results[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    const payload = {
      user: {
        id: user.id,
      },
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: 3600 },
      (err, token) => {
        if (err) throw err;
        res.json({ token });
      }
    );
  });
});

module.exports = router;

// @route   GET api/auth/user
// @desc    Get user data
// @access  Private
router.get('/user', auth, async (req, res) => {
  try {
    const query = `
      SELECT 
        f.*,
        COUNT(DISTINCT p.id) as publication_count,
        COUNT(DISTINCT pr.id) as project_count,
        COUNT(DISTINCT c.id) as conference_count,
        COUNT(DISTINCT w.id) as workshop_count
      FROM faculties f
      LEFT JOIN publications p ON f.id = p.faculty_id
      LEFT JOIN projects pr ON f.id = pr.faculty_id
      LEFT JOIN conferences c ON f.id = c.faculty_id
      LEFT JOIN workshops w ON f.id = w.faculty_id
      WHERE f.id = ?
      GROUP BY f.id;
    `;
    const [rows] = await db.promise().query(query, [req.user.id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});
