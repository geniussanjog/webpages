
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const db = require('../config/db');

// Add workshop
router.post('/', auth, (req, res) => {
  const { title, role, organizer, location, workshop_date } = req.body;
  const faculty_id = req.user.id;

  db.query('INSERT INTO workshops (faculty_id, title, role, organizer, location, workshop_date) VALUES (?, ?, ?, ?, ?, ?)', [faculty_id, title, role, organizer, location, workshop_date], (err, result) => {
    if (err) throw err;
    res.status(201).json({ msg: 'Workshop added' });
  });
});

// Get workshops
router.get('/', auth, (req, res) => {
    const faculty_id = req.user.id;
    db.query('SELECT * FROM workshops WHERE faculty_id = ?', [faculty_id], (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

// Update workshop
router.put('/:id', auth, (req, res) => {
    const { title, role, organizer } = req.body;
    const faculty_id = req.user.id;
    db.query('UPDATE workshops SET ? WHERE id = ? AND faculty_id = ?', [{ title, role, organizer }, req.params.id, faculty_id], (err, result) => {
        if (err) throw err;
        res.json({ msg: 'Workshop updated' });
    });
});

// Delete workshop
router.delete('/:id', auth, (req, res) => {
    const faculty_id = req.user.id;
    db.query('DELETE FROM workshops WHERE id = ? AND faculty_id = ?', [req.params.id, faculty_id], (err, result) => {
        if (err) throw err;
        res.json({ msg: 'Workshop deleted' });
    });
});

module.exports = router;
