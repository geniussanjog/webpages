
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const db = require('../config/db');

// Add publication
router.post('/', auth, (req, res) => {
  const { title, authors, journal_name, publication_year, doi } = req.body;
  const faculty_id = req.user.id;

  db.query('INSERT INTO publications (faculty_id, title, authors, journal_name, publication_year, doi) VALUES (?, ?, ?, ?, ?, ?)', [faculty_id, title, authors, journal_name, publication_year, doi], (err, result) => {
    if (err) throw err;
    res.status(201).json({ msg: 'Publication added' });
  });
});

// Get publications
router.get('/', auth, (req, res) => {
    const faculty_id = req.user.id;
    db.query('SELECT * FROM publications WHERE faculty_id = ?', [faculty_id], (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

// Update publication
router.put('/:id', auth, (req, res) => {
    const { title, authors, journal_name, publication_year, doi } = req.body;
    const faculty_id = req.user.id;
    db.query('UPDATE publications SET ? WHERE id = ? AND faculty_id = ?', [{ title, authors, journal_name, publication_year, doi }, req.params.id, faculty_id], (err, result) => {
        if (err) throw err;
        res.json({ msg: 'Publication updated' });
    });
});

// Delete publication
router.delete('/:id', auth, (req, res) => {
    const faculty_id = req.user.id;
    db.query('DELETE FROM publications WHERE id = ? AND faculty_id = ?', [req.params.id, faculty_id], (err, result) => {
        if (err) throw err;
        res.json({ msg: 'Publication deleted' });
    });
});

module.exports = router;
