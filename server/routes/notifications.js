const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../database/connection');
const { authenticateToken, authorizeRoles, logActivity } = require('../middleware/auth');

const router = express.Router();

// Get notifications
router.get('/', 
  authenticateToken,
  logActivity('view', 'notifications'),
  (req, res) => {
    try {
      const { is_read, type, priority } = req.query;
      
      let query = `
        SELECT n.*, c.name as client_name, u.name as assigned_to_name
        FROM notifications n
        LEFT JOIN clients c ON n.client_id = c.id
        LEFT JOIN users u ON n.assigned_to = u.id
        WHERE 1=1
      `;
      const params = [];

      if (is_read !== undefined) {
        query += ' AND n.is_read = ?';
        params.push(is_read === 'true' ? 1 : 0);
      }

      if (type) {
        query += ' AND n.type = ?';
        params.push(type);
      }

      if (priority) {
        query += ' AND n.priority = ?';
        params.push(priority);
      }

      // Role-based filtering
      if (req.user.role === 'client_user') {
        // Client users only see notifications for their clients
        query += ' AND n.assigned_to = ?';
        params.push(req.user.id);
      }

      query += ' ORDER BY n.date_sent DESC';

      const notifications = db.prepare(query).all(...params);

      res.json({
        success: true,
        notifications
      });
    } catch (error) {
      console.error('Error fetching notifications:', error);
      res.status(500).json({ error: 'Failed to fetch notifications' });
    }
  }
);

// Create notification
router.post('/', [
  authenticateToken,
  authorizeRoles('system_admin', 'compliance_officer'),
  body('title').isLength({ min: 2 }).trim(),
  body('details').isLength({ min: 2 }).trim(),
  body('type').isIn(['Deadline', 'Compliance', 'Audit']),
  body('priority').isIn(['High', 'Medium', 'Low'])
], logActivity('create', 'notification'), (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      title,
      details,
      type,
      priority,
      deadline,
      client_id,
      assigned_to
    } = req.body;

    const notificationId = Date.now().toString();

    const insertNotification = db.prepare(`
      INSERT INTO notifications (
        id, title, details, type, priority, deadline, client_id, assigned_to
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    insertNotification.run(
      notificationId, title, details, type, priority, deadline, client_id, assigned_to
    );

    res.status(201).json({
      success: true,
      message: 'Notification created successfully',
      notificationId
    });
  } catch (error) {
    console.error('Error creating notification:', error);
    res.status(500).json({ error: 'Failed to create notification' });
  }
});

// Mark notification as read
router.patch('/:id/read', 
  authenticateToken,
  logActivity('update', 'notification'),
  (req, res) => {
    try {
      const { id } = req.params;
      const { is_read = true } = req.body;

      const notification = db.prepare('SELECT id FROM notifications WHERE id = ?').get(id);
      if (!notification) {
        return res.status(404).json({ error: 'Notification not found' });
      }

      db.prepare('UPDATE notifications SET is_read = ? WHERE id = ?').run(is_read ? 1 : 0, id);

      res.json({ 
        success: true, 
        message: `Notification marked as ${is_read ? 'read' : 'unread'}` 
      });
    } catch (error) {
      console.error('Error updating notification:', error);
      res.status(500).json({ error: 'Failed to update notification' });
    }
  }
);

// Delete notification
router.delete('/:id', 
  authenticateToken,
  authorizeRoles('system_admin', 'compliance_officer'),
  logActivity('delete', 'notification'),
  (req, res) => {
    try {
      const { id } = req.params;

      const notification = db.prepare('SELECT id FROM notifications WHERE id = ?').get(id);
      if (!notification) {
        return res.status(404).json({ error: 'Notification not found' });
      }

      db.prepare('DELETE FROM notifications WHERE id = ?').run(id);

      res.json({ success: true, message: 'Notification deleted successfully' });
    } catch (error) {
      console.error('Error deleting notification:', error);
      res.status(500).json({ error: 'Failed to delete notification' });
    }
  }
);

module.exports = router;