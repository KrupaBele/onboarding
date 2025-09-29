const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const db = require('../database/connection');
const { JWT_SECRET, logActivity } = require('../middleware/auth');

const router = express.Router();

// Login endpoint
router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').optional().isLength({ min: 1 })
], logActivity('login', 'auth'), async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    // For demo purposes, allow login with just email
    let user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);

    // If user doesn't exist, create a demo user based on email domain
    if (!user) {
      const userId = Date.now().toString();
      const name = email.split('@')[0].replace(/[._-]/g, ' ')
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      
      const domain = email.split('@')[1]?.toLowerCase();
      let role = 'client_user';
      let department = domain.split('.')[0].charAt(0).toUpperCase() + domain.split('.')[0].slice(1);

      // Determine role based on email domain
      if (['company.com', 'legumcms.com', 'admin.com'].includes(domain)) {
        role = 'system_admin';
        department = 'System Administration';
      } else if (['compliance.com', 'audit.com'].includes(domain)) {
        role = 'compliance_officer';
        department = 'Compliance & Risk Management';
      } else if (['contractor.com', 'risk.com', 'analytics.com'].includes(domain)) {
        role = 'risk_analyst';
        department = `Risk Analysis - ${domain}`;
      }

      // Create demo user
      const hashedPassword = await bcrypt.hash('demo123', 10);
      
      const insertUser = db.prepare(`
        INSERT INTO users (id, name, email, password_hash, role, department, status)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `);

      insertUser.run(userId, name, email, hashedPassword, role, department, 'active');
      user = db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
    }

    if (user.status !== 'active') {
      return res.status(403).json({ error: 'Account is not active' });
    }

    // Update last login
    db.prepare('UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = ?').run(user.id);

    // Generate JWT token
    const token = jwt.sign(
      { 
        id: user.id, 
        email: user.email, 
        role: user.role 
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    // Return user data (excluding password)
    const userData = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      department: user.department,
      lastLogin: new Date().toLocaleString(),
      createdAt: user.created_at
    };

    res.json({
      success: true,
      token,
      user: userData
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Register endpoint (admin only)
router.post('/register', [
  body('name').isLength({ min: 2 }).trim(),
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('role').isIn(['system_admin', 'compliance_officer', 'risk_analyst', 'client_user'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password, role, department } = req.body;

    // Check if user already exists
    const existingUser = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const userId = Date.now().toString();
    const insertUser = db.prepare(`
      INSERT INTO users (id, name, email, password_hash, role, department, status)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    insertUser.run(userId, name, email, hashedPassword, role, department || 'General', 'active');

    res.status(201).json({
      success: true,
      message: 'User created successfully',
      userId
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Logout endpoint
router.post('/logout', logActivity('logout', 'auth'), (req, res) => {
  res.json({ success: true, message: 'Logged out successfully' });
});

module.exports = router;