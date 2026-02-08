// backend/server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const Donation = require('./models/donation');
const User = require('./models/User');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

// ---------- AUTH MIDDLEWARE ----------
const auth = (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ message: 'Invalid token' });
    req.userId = decoded.userId;
    req.userRole = decoded.role;
    next();
  });
};

// ---------- BASIC ROUTE ----------
app.get('/', (req, res) => {
  res.send('RescueMeals API is running');
});

// ---------- AUTH ROUTES ----------

// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashed,
      role: role === 'ngo' ? 'ngo' : 'donor', // default donor
    });

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ message: 'Error registering user' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: 'Invalid email or password' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: 'Invalid email or password' });

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Error logging in' });
  }
});

// ---------- DONATION ROUTES ----------

// Create cooked donation
app.post('/api/donations/cooked', async (req, res) => {
  try {
    const { mealType, peopleCount, city, state } = req.body;

    const donation = await Donation.create({
      type: 'cooked',
      mealType,
      peopleCount,
      city,
      state,
    });

    res.status(201).json(donation);
  } catch (err) {
    console.error('Cooked donation error:', err);
    res.status(500).json({ message: 'Error creating cooked donation' });
  }
});

// Create raw donation
app.post('/api/donations/raw', async (req, res) => {
  try {
    const { itemName, quantityKg, city, state } = req.body;

    const donation = await Donation.create({
      type: 'raw',
      itemName,
      quantityKg,
      city,
      state,
    });

    res.status(201).json(donation);
  } catch (err) {
    console.error('Raw donation error:', err);
    res.status(500).json({ message: 'Error creating raw donation' });
  }
});

// Get donations (optionally filter by status)
app.get('/api/donations', async (req, res) => {
  try {
    const { status } = req.query;
    const filter = {};
    if (status) filter.status = status;

    const donations = await Donation.find(filter).sort({ createdAt: -1 });
    res.json(donations);
  } catch (err) {
    console.error('Get donations error:', err);
    res.status(500).json({ message: 'Error fetching donations' });
  }
});

// Accept donation (NGO only)
app.patch('/api/donations/:id/accept', auth, async (req, res) => {
  try {
    if (req.userRole !== 'ngo') {
      return res.status(403).json({ message: 'Only NGOs can accept donations' });
    }

    const { id } = req.params;
    const { acceptedBy } = req.body;

    const donation = await Donation.findByIdAndUpdate(
      id,
      { status: 'accepted', acceptedBy },
      { new: true }
    );

    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }

    res.json(donation);
  } catch (err) {
    console.error('Accept donation error:', err);
    res.status(500).json({ message: 'Error accepting donation' });
  }
});

// ---------- DB CONNECT + SERVER START ----------
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('DB connection error:', err.message);
  });
