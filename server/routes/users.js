const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../database/connection');
const { authenticateToken, authorizeRoles, logActivity } = require('../middleware/auth');

const router = express.Router();

// Get all users (admin only)
router.get('/', 
  authenticateToken, 
  authorizeRoles('system_admin'),
  logActivity('view', 'users'),
  (req, res) => {
    try {
      const users = db.prepare(`
        SELECT id, name, email, role, status, department, last_login, created_at, client_access, contractor_info
        FROM users 
        ORDER BY created_at DESC
      `).all();

      res.json({
        success: true,
        users: users.map(user => ({
          ...user,
          client_access: user.client_access ? JSON.parse(user.client_access) : null,
          contractor_info: user.contractor_info ? JSON.parse(user.contractor_info) : null
        }))
      });
    } catch (error) {
      console.error('Error fetching users:', error);
      res.status(500).json({ error: 'Failed to fetch users' });
    }
  }
);

// Get user by ID
router.get('/:id', 
  authenticateToken,
  logActivity('view', 'user'),
  (req, res) => {
    try {
      const { id } = req.params;
      
      // Users can only view their own profile unless they're admin
      if (req.user.role !== 'system_admin' && req.user.id !== id) {
        return res.status(403).json({ error: 'Access denied' });
      }

      const user = db.prepare(`
        SELECT id, name, email, role, status, department, last_login, created_at, client_access, contractor_info
        FROM users WHERE id = ?
      `).get(id);

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.json({
        success: true,
        user: {
          ...user,
          client_access: user.client_access ? JSON.parse(user.client_access) : null,
          contractor_info: user.contractor_info ? JSON.parse(user.contractor_info) : null
        }
      });
    } catch (error) {
      console.error('Error fetching user:', error);
      res.status(500).json({ error: 'Failed to fetch user' });
    }
  }
);

// Update user
router.put('/:id', [
  authenticateToken,
  authorizeRoles('system_admin'),
  body('name').optional().isLength({ min: 2 }).trim(),
  body('email').optional().isEmail().normalizeEmail(),
  body('role').optional().isIn(['system_admin', 'compliance_officer', 'risk_analyst', 'client_user']),
  body('status').optional().isIn(['active', 'inactive', 'pending'])
], logActivity('update', 'user'), (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { name, email, role, status, department } = req.body;

    const user = db.prepare('SELECT id FROM users WHERE id = ?').get(id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const updateFields = [];
    const values = [];

    if (name) {
      updateFields.push('name = ?');
      values.push(name);
    }
    if (email) {
      updateFields.push('email = ?');
      values.push(email);
    }
    if (role) {
      updateFields.push('role = ?');
      values.push(role);
    }
    if (status) {
      updateFields.push('status = ?');
      values.push(status);
    }
    if (department) {
      updateFields.push('department = ?');
      values.push(department);
    }

    if (updateFields.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    updateFields.push('updated_at = CURRENT_TIMESTAMP');
    values.push(id);

    const updateUser = db.prepare(`
      UPDATE users SET ${updateFields.join(', ')} WHERE id = ?
    `);

    updateUser.run(...values);

    res.json({ success: true, message: 'User updated successfully' });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

// Delete user
router.delete('/:id', 
  authenticateToken,
  authorizeRoles('system_admin'),
  logActivity('delete', 'user'),
  (req, res) => {
    try {
      const { id } = req.params;

      // Prevent self-deletion
      if (req.user.id === id) {
        return res.status(400).json({ error: 'Cannot delete your own account' });
      }

      const user = db.prepare('SELECT id FROM users WHERE id = ?').get(id);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      db.prepare('DELETE FROM users WHERE id = ?').run(id);

      res.json({ success: true, message: 'User deleted successfully' });
    } catch (error) {
      console.error('Error deleting user:', error);
      res.status(500).json({ error: 'Failed to delete user' });
    }
  }
);

module.exports = router;