const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '2mb' }));
app.use(bodyParser.urlencoded({ extended: true }));

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',          // change if needed
  password: '',          // your MySQL password
  database: 'codesprint_db'
});

db.connect(err => {
  if (err) throw err;
  console.log('✅ MySQL connected');
});

// POST route to save team
app.post('/register', (req, res) => {
  const { teamName, teamSize, members } = req.body;

  const sql = 'INSERT INTO teams (team_name, team_size, member_data) VALUES (?, ?, ?)';
  db.query(sql, [teamName, teamSize, JSON.stringify(members)], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Database error' });
    }
    res.json({ message: 'Registration successful!' });
  });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
