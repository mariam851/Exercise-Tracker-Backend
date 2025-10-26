const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();
const { v4: uuidv4 } = require('uuid');

// Middleware
app.use(cors());
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: false }));

// In-memory database
const users = [];

// Serve homepage
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/index.html');
});

// Create new user
app.post('/api/users', (req, res) => {
  const username = req.body.username;
  if (!username) return res.json({ error: 'Username is required' });

  const user = {
    _id: uuidv4(),
    username,
    log: []
  };

  users.push(user);

  res.json({ username: user.username, _id: user._id });
});

// Get all users
app.get('/api/users', (req, res) => {
  res.json(users.map(u => ({ username: u.username, _id: u._id })));
});

// Add exercise
app.post('/api/users/:_id/exercises', (req, res) => {
  const user = users.find(u => u._id === req.params._id);
  if (!user) return res.json({ error: 'User not found' });

  const { description, duration, date } = req.body;
  if (!description || !duration) return res.json({ error: 'Description and duration are required' });

  const exerciseDate = date ? new Date(date) : new Date();
  const exercise = {
    description,
    duration: Number(duration),
    date: exerciseDate.toDateString()
  };

  user.log.push(exercise);

  res.json({
    _id: user._id,
    username: user.username,
    date: exercise.date,
    duration: exercise.duration,
    description: exercise.description
  });
});

// Get exercise log
app.get('/api/users/:_id/logs', (req, res) => {
  const user = users.find(u => u._id === req.params._id);
  if (!user) return res.json({ error: 'User not found' });

  let logs = user.log;

  const { from, to, limit } = req.query;

  if (from) logs = logs.filter(e => new Date(e.date) >= new Date(from));
  if (to) logs = logs.filter(e => new Date(e.date) <= new Date(to));
  if (limit) logs = logs.slice(0, Number(limit));

  res.json({
    _id: user._id,
    username: user.username,
    count: logs.length,
    log: logs
  });
});

// Listen
const listener = app.listen(process.env.PORT || 3000, () => {
  console.log('Your app is listening on port ' + listener.address().port);
});
