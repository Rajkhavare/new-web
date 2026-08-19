const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');

// @route   POST /api/auth/register
// @desc    Register a new user/group
// @access  Public
router.post('/register', [
  body('loginId').trim().notEmpty().withMessage('Login ID is required'),
  body('password').isLength({ min: 4 }).withMessage('Password must be at least 4 characters'),
  body('groupName').trim().notEmpty().withMessage('Group name is required')
], async (req, res) => {
  try {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { loginId, password, groupName } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ loginId: loginId.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ 
        success: false, 
        message: 'हा Login ID आधीच आहे (Login ID already exists)' 
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user
    const newUser = new User({
      loginId: loginId.toLowerCase(),
      password: hashedPassword,
      groupName,
      masterMembers: [],
      records: new Map()
    });

    await newUser.save();

    res.status(201).json({ 
      success: true, 
      message: 'Registered successfully. Now login.' 
    });

  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error during registration' 
    });
  }
});

// @route   POST /api/auth/login
// @desc    Login user and return JWT token
// @access  Public
router.post('/login', [
  body('loginId').trim().notEmpty().withMessage('Login ID is required'),
  body('password').notEmpty().withMessage('Password is required')
], async (req, res) => {
  try {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { loginId, password } = req.body;

    // Find user
    const user = await User.findOne({ loginId: loginId.toLowerCase() });
    if (!user) {
      return res.status(401).json({ 
        success: false, 
        message: 'Login failed — ID किंवा Password तपासा' 
      });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ 
        success: false, 
        message: 'Login failed — ID किंवा Password तपासा' 
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, loginId: user.loginId },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ 
      success: true, 
      message: 'Login successful',
      token,
      groupName: user.groupName,
      loginId: user.loginId
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error during login' 
    });
  }
});

module.exports = router;
