const express = require('express');
const router = express.Router();
const { signup, login, getProfile } = require('../controllers/authController');
const { auth } = require('../middleware/auth');

// GET /api/auth/signup - Browser testing route
router.get('/signup', (req, res) => {
  res.json({ message: "Use POST request for signup" });
});

// GET /api/auth/login - Browser testing route
router.get('/login', (req, res) => {
  res.json({ message: "Use POST request for login" });
});

// POST /api/auth/signup
router.post('/signup', signup);

// POST /api/auth/login
router.post('/login', login);

// GET /api/auth/profile
router.get('/profile', auth, getProfile);

module.exports = router;