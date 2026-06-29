const express = require('express');
const router = express.Router();
const axios = require('axios');

const API_KEY = process.env.FOOTBALL_API_KEY;
const BASE_URL = 'https://v3.football.api-sports.io';

const headers = {
  'x-apisports-key': API_KEY
};

// Get live matches
router.get('/live', async (req, res) => {
  try {
    const response = await axios.get(`${BASE_URL}/fixtures?live=all`, { headers });
    res.json(response.data);
  } catch (err) {
    res.json({ error: err.message });
  }
});

// Get standings for Premier League (league id 39)
router.get('/standings', async (req, res) => {
  try {
    const response = await axios.get(`${BASE_URL}/standings?league=39&season=2024`, { headers });
    res.json(response.data);
  } catch (err) {
    res.json({ error: err.message });
  }
});

// Get today's matches
router.get('/today', async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const response = await axios.get(`${BASE_URL}/fixtures?date=${today}`, { headers });
    res.json(response.data);
  } catch (err) {
    res.json({ error: err.message });
  }
});

module.exports = router;