const jwt = require('jsonwebtoken');
const db = require('../database/connection');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }

    // Get fresh user data from database
    const dbUser = db.prepare('SELECT * FROM users WHERE id = ? AND status = ?').get(user.id, 'active');
    
    if (!dbUser) {
      return res.status(403).json({ error: 'User not found or inactive' });
    }

    req.user = {
      id: dbUser.id,
      email: dbUser.email,
      role: dbUser.role,
      name: dbUser.name,
      department: dbUser.department
    };
    
    next();
  });
};

const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    next();
  };
};

const logActivity = (action, resource) => {
  return (req, res, next) => {
    // Log the activity after the request is processed
    const originalSend = res.send;
    res.send = function(data) {
      if (req.user && res.statusCode < 400) {
        try {
          const logEntry = db.prepare(`
            INSERT INTO audit_logs (id, user_id, action, resource, resource_id, details, ip_address, user_agent)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
          `);
          
          logEntry.run(
            Date.now().toString(),
            req.user.id,
            action,
            resource,
            req.params.id || null,
            JSON.stringify({ method: req.method, url: req.originalUrl }),
            req.ip,
            req.get('User-Agent')
          );
        } catch (error) {
          console.error('Failed to log activity:', error);
        }
      }
      originalSend.call(this, data);
    };
    next();
  };
};

module.exports = {
  authenticateToken,
  authorizeRoles,
  logActivity,
  JWT_SECRET
};