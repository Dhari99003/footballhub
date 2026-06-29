const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Create tournament
router.post('/create', (req, res) => {
  const { name, location, start_date, end_date } = req.body;
  const sql = 'INSERT INTO tournaments (name, location, start_date, end_date) VALUES (?, ?, ?, ?)';
  db.query(sql, [name, location, start_date, end_date], (err, result) => {
    if (err) return res.json({ error: err.message });
    res.json({ message: 'Tournament created! ✅', id: result.insertId });
  });
});

// Get all tournaments
router.get('/all', (req, res) => {
  db.query('SELECT * FROM tournaments', (err, results) => {
    if (err) return res.json({ error: err.message });
    res.json(results);
  });
});

// Register team to tournament
router.post('/team/add', (req, res) => {
  const { name, coach, tournament_id } = req.body;
  const sql = 'INSERT INTO teams (name, coach, tournament_id) VALUES (?, ?, ?)';
  db.query(sql, [name, coach, tournament_id], (err, result) => {
    if (err) return res.json({ error: err.message });
    res.json({ message: 'Team registered! ✅', id: result.insertId });
  });
});

// Get all teams
router.get('/teams', (req, res) => {
  db.query('SELECT teams.*, tournaments.name as tournament_name FROM teams LEFT JOIN tournaments ON teams.tournament_id = tournaments.id', (err, results) => {
    if (err) return res.json({ error: err.message });
    res.json(results);
  });
});

// Register player
router.post('/player/add', (req, res) => {
  const { name, position, age, jersey_number, team_id } = req.body;
  const sql = 'INSERT INTO players (name, position, age, jersey_number, team_id) VALUES (?, ?, ?, ?, ?)';
  db.query(sql, [name, position, age, jersey_number, team_id], (err, result) => {
    if (err) return res.json({ error: err.message });
    res.json({ message: 'Player registered! ✅', id: result.insertId });
  });
});

// Get all players
router.get('/players', (req, res) => {
  db.query('SELECT players.*, teams.name as team_name FROM players LEFT JOIN teams ON players.team_id = teams.id', (err, results) => {
    if (err) return res.json({ error: err.message });
    res.json(results);
  });
});

// Schedule a match
router.post('/match/add', (req, res) => {
  const { home_team_id, away_team_id, tournament_id, match_date } = req.body;
  const sql = 'INSERT INTO local_matches (home_team_id, away_team_id, tournament_id, match_date) VALUES (?, ?, ?, ?)';
  db.query(sql, [home_team_id, away_team_id, tournament_id, match_date], (err, result) => {
    if (err) return res.json({ error: err.message });
    res.json({ message: 'Match scheduled! ✅', id: result.insertId });
  });
});

// Get all matches
router.get('/matches', (req, res) => {
  const sql = `SELECT local_matches.*, 
    t1.name as home_team, t2.name as away_team,
    tournaments.name as tournament_name
    FROM local_matches 
    LEFT JOIN teams t1 ON local_matches.home_team_id = t1.id
    LEFT JOIN teams t2 ON local_matches.away_team_id = t2.id
    LEFT JOIN tournaments ON local_matches.tournament_id = tournaments.id`;
  db.query(sql, (err, results) => {
    if (err) return res.json({ error: err.message });
    res.json(results);
  });
});

module.exports = router;