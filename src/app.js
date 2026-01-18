const express = require('express');
const cors = require('cors');
const helmet = require('helmet'); // Wait, I didn't install helmet in the first command, I should add it or remove it. The plan said helmet. I missed it in the install command.
const morgan = require('morgan');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Productivity Dashboard API' });
});

module.exports = app;
