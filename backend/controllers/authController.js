const User = require('../models/User');
const jwt = require('jsonwebtoken');

const signup = async (req, res) => {
  try {
    const { name, email, password, role, phone, address, location } = req.body;

    // Validate required fields
    if (!name || !email || !password || !role) {
      return res.status(400).json({ 
        message: 'Missing required fields: name, email, password, role' 
      });
    }

    // Validate role
    if (!['donor', 'volunteer'].includes(role)) {
      return res.status(400).json({ 
        message: 'Role must be either "donor" or "volunteer"' 
      });
    }

    console.log(`[AUTH] Signup attempt for email: ${email}`);

    // Check if user already exists
    let existingUser;
    try {
      existingUser = await User.findOne({ email });
    } catch (dbError) {
      console.error('[AUTH] Database error checking existing user:', dbError.message);
      return res.status(500).json({ 
        message: 'Database error: unable to check existing user',
        error: dbError.message 
      });
    }

    if (existingUser) {
      console.log(`[AUTH] User already exists: ${email}`);
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create new user
    const user = new User({
      name,
      email,
      password,
      role,
      phone,
      address,
      location: location ? {
        type: 'Point',
        coordinates: [location.longitude || 0, location.latitude || 0]
      } : undefined
    });

    // Save user
    let savedUser;
    try {
      savedUser = await user.save();
      console.log(`[AUTH] User created successfully: ${email}`);
    } catch (saveError) {
      console.error('[AUTH] Error saving user:', saveError.message);
      return res.status(500).json({ 
        message: 'Database error: unable to create user',
        error: saveError.message 
      });
    }

    // Generate token
    let token;
    try {
      token = jwt.sign({ userId: savedUser._id }, process.env.JWT_SECRET, {
        expiresIn: '7d'
      });
    } catch (tokenError) {
      console.error('[AUTH] Error generating token:', tokenError.message);
      return res.status(500).json({ 
        message: 'Error generating authentication token',
        error: tokenError.message 
      });
    }

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: {
        id: savedUser._id,
        name: savedUser.name,
        email: savedUser.email,
        role: savedUser.role
      }
    });
  } catch (error) {
    console.error('[AUTH] Unexpected error in signup:', error.message);
    res.status(500).json({ 
      message: 'Server error during signup',
      error: error.message 
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ 
        message: 'Missing required fields: email, password' 
      });
    }

    console.log(`[AUTH] Login attempt for email: ${email}`);

    // Find user
    let user;
    try {
      user = await User.findOne({ email });
    } catch (dbError) {
      console.error('[AUTH] Database error finding user:', dbError.message);
      return res.status(500).json({ 
        message: 'Database error: unable to find user',
        error: dbError.message 
      });
    }

    if (!user) {
      console.log(`[AUTH] User not found: ${email}`);
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    let isMatch;
    try {
      isMatch = await user.comparePassword(password);
    } catch (compareError) {
      console.error('[AUTH] Error comparing passwords:', compareError.message);
      return res.status(500).json({ 
        message: 'Database error: unable to verify password',
        error: compareError.message 
      });
    }

    if (!isMatch) {
      console.log(`[AUTH] Invalid password for user: ${email}`);
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate token
    let token;
    try {
      token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
        expiresIn: '7d'
      });
    } catch (tokenError) {
      console.error('[AUTH] Error generating token:', tokenError.message);
      return res.status(500).json({ 
        message: 'Error generating authentication token',
        error: tokenError.message 
      });
    }

    console.log(`[AUTH] Successful login: ${email}`);

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('[AUTH] Unexpected error in login:', error.message);
    res.status(500).json({ 
      message: 'Server error during login',
      error: error.message 
    });
  }
};

const getProfile = async (req, res) => {
  try {
    let user;
    try {
      user = await User.findById(req.user._id).select('-password');
    } catch (dbError) {
      console.error('[AUTH] Database error fetching profile:', dbError.message);
      return res.status(500).json({ 
        message: 'Database error: unable to fetch profile',
        error: dbError.message 
      });
    }

    res.json({ user });
  } catch (error) {
    console.error('[AUTH] Unexpected error in getProfile:', error.message);
    res.status(500).json({ 
      message: 'Server error fetching profile',
      error: error.message 
    });
  }
};

module.exports = {
  signup,
  login,
  getProfile
};