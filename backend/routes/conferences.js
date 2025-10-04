
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const db = require('../config/db');

// Add conference
router.post('/', auth, (req, res) => {
  const { conference_name, paper_title, location, conference_date } = req.body;
  const faculty_id = req.user.id;

  db.query('INSERT INTO conferences (faculty_id, conference_name, paper_title, location, conference_date) VALUES (?, ?, ?, ?, ?)', [faculty_id, conference_name, paper_title, location, conference_date], (err, result) => {
    if (err) throw err;
    res.status(201).json({ msg: 'Conference added' });
  });
});

// Get conferences
router.get('/', auth, (req, res) => {
    const faculty_id = req.user.id;
    db.query('SELECT * FROM conferences WHERE faculty_id = ?', [faculty_id], (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

// Update conference
router.put('/:id', auth, (req, res) => {
    const { conference_name, paper_title, location } = req.body;
    const faculty_id = req.user.id;
    db.query('UPDATE conferences SET ? WHERE id = ? AND faculty_id = ?', [{ conference_name, paper_title, location }, req.params.id, faculty_id], (err, result) => {
        if (err) throw err;
        res.json({ msg: 'Conference updated' });
    });
});

// Delete conference
router.delete('/:id', auth, (req, res) => {
    const faculty_id = req.user.id;
    db.query('DELETE FROM conferences WHERE id = ? AND faculty_id = ?', [req.params.id, faculty_id], (err, result) => {
        if (err) throw err;
        res.json({ msg: 'Conference deleted' });
    });
});

module.exports = router;
