
const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET /api/public/department
router.get('/department', (req, res) => {
  db.query('SELECT * FROM faculties', (err, faculties) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Server Error');
    }

    const facultyData = [];
    let processedCount = 0;

    faculties.forEach((faculty) => {
      db.query('SELECT COUNT(*) as count FROM publications WHERE faculty_id = ?', [faculty.id], (err, publications) => {
        if (err) throw err;
        db.query('SELECT COUNT(*) as count FROM projects WHERE faculty_id = ?', [faculty.id], (err, projects) => {
          if (err) throw err;
          db.query('SELECT COUNT(*) as count FROM conferences WHERE faculty_id = ?', [faculty.id], (err, conferences) => {
            if (err) throw err;
            db.query('SELECT COUNT(*) as count FROM workshops WHERE faculty_id = ?', [faculty.id], (err, workshops) => {
              if (err) throw err;

              const data = {
                ...faculty,
                publication_count: publications[0].count,
                project_count: projects[0].count,
                conference_count: conferences[0].count,
                workshop_count: workshops[0].count,
              };

              console.log(data);
              facultyData.push(data);
              processedCount++;

              if (processedCount === faculties.length) {
                res.json(facultyData);
              }
            });
          });
        });
      });
    });
  });
});

// GET /api/public/faculty/:id
router.get('/faculty/:id', (req, res) => {
  const facultyId = req.params.id;
  const query = `
    SELECT 
      f.id, 
      f.name, 
      f.email, 
      f.department,
      p.title as publication_title,
      p.journal_name as publication_journal_name,
      p.publication_year as publication_publication_year,
      pr.title as project_title,
      pr.funding_agency as project_funding_agency,
      pr.amount as project_amount,
      c.conference_name as conference_name,
      c.paper_title as conference_paper_title,
      c.location as conference_location,
      w.title as workshop_title,
      w.role as workshop_role,
      w.organizer as workshop_organizer
    FROM faculties f
    LEFT JOIN publications p ON f.id = p.faculty_id
    LEFT JOIN projects pr ON f.id = pr.faculty_id
    LEFT JOIN conferences c ON f.id = c.faculty_id
    LEFT JOIN workshops w ON f.id = w.faculty_id
    WHERE f.id = ?;
  `;

  db.query(query, [facultyId], (err, results) => {
    if (err) throw err;

    if (results.length === 0) {
      return res.status(404).json({ msg: 'Faculty not found' });
    }

    const faculty = {
      id: results[0].id,
      name: results[0].name,
      email: results[0].email,
      department: results[0].department,
      publications: [],
      projects: [],
      conferences: [],
      workshops: [],
    };

    results.forEach(row => {
      if (row.publication_title) {
        const publication = {
            title: row.publication_title,
            journal: row.publication_journal,
            year: row.publication_year
        };
        if (!faculty.publications.find(p => p.title === publication.title)) {
            faculty.publications.push(publication);
        }
      }
      if (row.project_title) {
        const project = {
            title: row.project_title,
            sponsor: row.project_sponsor,
            amount: row.project_amount
        };
        if (!faculty.projects.find(p => p.title === project.title)) {
            faculty.projects.push(project);
        }
      }
      if (row.conference_name) {
        const conference = {
            name: row.conference_name,
            paper: row.conference_paper_title,
            location: row.conference_location
        };
        if (!faculty.conferences.find(c => c.name === conference.name)) {
            faculty.conferences.push(conference);
        }
      }
      if (row.workshop_title) {
        const workshop = {
            title: row.workshop_title,
            role: row.workshop_role,
            organizer: row.workshop_organizer
        };
        if (!faculty.workshops.find(w => w.title === workshop.title)) {
            faculty.workshops.push(workshop);
        }
      }
    });

    res.json(faculty);
  });
});

module.exports = router;
