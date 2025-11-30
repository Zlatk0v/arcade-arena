const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 5050;
const JWT_SECRET = 'super-secret-key-change-me';

app.use(cors());
app.use(express.json());

// ----- Helpers for file storage -----

const dataDir = path.join(__dirname, 'data');
const usersFile = path.join(dataDir, 'users.json');
const challengesFile = path.join(dataDir, 'challenges.json');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
}
if (!fs.existsSync(usersFile)) {
  fs.writeFileSync(usersFile, '[]', 'utf8');
}
if (!fs.existsSync(challengesFile)) {
  fs.writeFileSync(challengesFile, '[]', 'utf8');
}

function readJson(filePath) {
  const content = fs.readFileSync(filePath, 'utf8') || '[]';
  return JSON.parse(content);
}

function writeJson(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

// ----- Auth middleware -----

function authMiddleware(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({ message: 'Missing Authorization header' });
  }

  const token = authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'Invalid token' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}

// ----- Auth routes -----

app.post('/api/auth/register', (req, res) => {
  const { email, password, username } = req.body;

  if (!email || !password || !username) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const users = readJson(usersFile);
  const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());

  if (existing) {
    return res.status(400).json({ message: 'Email already in use' });
  }

  const hashed = bcrypt.hashSync(password, 10);
  const newUser = {
    id: Date.now().toString(),
    email,
    username,
    passwordHash: hashed
  };

  users.push(newUser);
  writeJson(usersFile, users);

  const token = jwt.sign(
    { id: newUser.id, email: newUser.email, username: newUser.username },
    JWT_SECRET,
    { expiresIn: '2h' }
  );

  res.json({
    token,
    user: {
      id: newUser.id,
      email: newUser.email,
      username: newUser.username
    }
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const users = readJson(usersFile);
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

  if (!user) {
    return res.status(400).json({ message: 'Invalid email or password' });
  }

  const isValid = bcrypt.compareSync(password, user.passwordHash);
  if (!isValid) {
    return res.status(400).json({ message: 'Invalid email or password' });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, username: user.username },
    JWT_SECRET,
    { expiresIn: '2h' }
  );

  res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      username: user.username
    }
  });
});

// ----- Challenges routes -----

// GET all (public)
app.get('/api/challenges', (req, res) => {
  const challenges = readJson(challengesFile);
  res.json(challenges);
});

// GET by id (public)
app.get('/api/challenges/:id', (req, res) => {
  const challenges = readJson(challengesFile);
  const challenge = challenges.find(c => c.id === req.params.id);
  if (!challenge) {
    return res.status(404).json({ message: 'Challenge not found' });
  }
  res.json(challenge);
});

// CREATE (auth)
app.post('/api/challenges', authMiddleware, (req, res) => {
  const { title, description, gameType, targetScore, targetTime } = req.body;

  if (!title || !description || !gameType) {
    return res.status(400).json({ message: 'Title, description and gameType are required' });
  }

  const challenges = readJson(challengesFile);

  const newChallenge = {
    id: Date.now().toString(),
    title,
    description,
    gameType,
    targetScore: targetScore || null,
    targetTime: targetTime || null,
    ownerId: req.user.id,
    ownerName: req.user.username,
    likes: [],
    createdAt: new Date().toISOString()
  };

  challenges.push(newChallenge);
  writeJson(challengesFile, challenges);

  res.status(201).json(newChallenge);
});

// UPDATE (auth + owner)
app.put('/api/challenges/:id', authMiddleware, (req, res) => {
  const challenges = readJson(challengesFile);
  const index = challenges.findIndex(c => c.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: 'Challenge not found' });
  }

  const challenge = challenges[index];
  if (challenge.ownerId !== req.user.id) {
    return res.status(403).json({ message: 'Not allowed' });
  }

  const { title, description, gameType, targetScore, targetTime } = req.body;

  challenges[index] = {
    ...challenge,
    title: title ?? challenge.title,
    description: description ?? challenge.description,
    gameType: gameType ?? challenge.gameType,
    targetScore: targetScore ?? challenge.targetScore,
    targetTime: targetTime ?? challenge.targetTime
  };

  writeJson(challengesFile, challenges);
  res.json(challenges[index]);
});

// DELETE (auth + owner)
app.delete('/api/challenges/:id', authMiddleware, (req, res) => {
  const challenges = readJson(challengesFile);
  const index = challenges.findIndex(c => c.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: 'Challenge not found' });
  }

  const challenge = challenges[index];
  if (challenge.ownerId !== req.user.id) {
    return res.status(403).json({ message: 'Not allowed' });
  }

  challenges.splice(index, 1);
  writeJson(challengesFile, challenges);

  res.status(204).end();
});

// LIKE / UNLIKE (auth)
app.post('/api/challenges/:id/like', authMiddleware, (req, res) => {
  const challenges = readJson(challengesFile);
  const index = challenges.findIndex(c => c.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: 'Challenge not found' });
  }

  const challenge = challenges[index];
  const userId = req.user.id;

  let likes = challenge.likes || [];
  if (likes.includes(userId)) {
    likes = likes.filter(id => id !== userId); // unlike
  } else {
    likes.push(userId);
  }

  challenges[index] = { ...challenge, likes };
  writeJson(challengesFile, challenges);

  res.json(challenges[index]);
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
