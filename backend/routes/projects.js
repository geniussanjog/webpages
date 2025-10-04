
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const db = require('../config/db');

// Add project
router.post('/', auth, (req, res) => {
  const { title, funding_agency, amount, start_date, end_date, status } = req.body;
  const faculty_id = req.user.id;

  db.query('INSERT INTO projects (faculty_id, title, funding_agency, amount, start_date, end_date, status) VALUES (?, ?, ?, ?, ?, ?, ?)', [faculty_id, title, funding_agency, amount, start_date, end_date, status], (err, result) => {
    if (err) throw err;
    res.status(201).json({ msg: 'Project added' });
  });
});

// Get projects
router.get('/', auth, (req, res) => {
    const faculty_id = req.user.id;
    db.query('SELECT * FROM projects WHERE faculty_id = ?', [faculty_id], (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

// Update project
router.put('/:id', auth, (req, res) => {
    const { title, funding_agency, amount, start_date, end_date, status } = req.body;
    const faculty_id = req.user.id;
    db.query('UPDATE projects SET ? WHERE id = ? AND faculty_id = ?', [{ title, funding_agency, amount, start_date, end_date, status }, req.params.id, faculty_id], (err, result) => {
        if (err) throw err;
        res.json({ msg: 'Project updated' });
    });
});

// Delete project
router.delete('/:id', auth, (req, res) => {
    const faculty_id = req.user.id;
    db.query('DELETE FROM projects WHERE id = ? AND faculty_id = ?', [req.params.id, faculty_id], (err, result) => {
        if (err) throw err;
        res.json({ msg: 'Project deleted' });
    });
});

module.exports = router;
