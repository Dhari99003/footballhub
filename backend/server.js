const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

const footballRoutes = require('./routes/football');
app.use('/api/football', footballRoutes);

const tournamentRoutes = require('./routes/tournament');
app.use('/api/tournament', tournamentRoutes);

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'FootballHub Backend is running! ⚽' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});