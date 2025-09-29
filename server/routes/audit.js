const express = require('express');
const db = require('../database/connection');
const { authenticateToken, authorizeRoles, logActivity } = require('../middleware/auth');

const router = express.Router();

// Get audit logs
router.get('/logs', 
  authenticateToken,
  authorizeRoles('system_admin'),
  logActivity('view', 'audit-logs'),
  (req, res) => {
    try {
      const { user_id, action, resource, start_date, end_date } = req.query;
      
      let query = `
        SELECT al.*, u.name as user_name, u.email as user_email
        FROM audit_logs al
        LEFT JOIN users u ON al.user_id = u.id
        WHERE 1=1
      `;
      const params = [];

      if (user_id) {
        query += ' AND al.user_id = ?';
        params.push(user_id);
      }

      if (action) {
        query += ' AND al.action = ?';
        params.push(action);
      }

      if (resource) {
        query += ' AND al.resource = ?';
        params.push(resource);
      }

      if (start_date) {
        query += ' AND al.timestamp >= ?';
        params.push(start_date);
      }

      if (end_date) {
        query += ' AND al.timestamp <= ?';
        params.push(end_date);
      }

      query += ' ORDER BY al.timestamp DESC LIMIT 1000';

      const logs = db.prepare(query).all(...params);

      res.json({
        success: true,
        logs
      });
    } catch (error) {
      console.error('Error fetching audit logs:', error);
      res.status(500).json({ error: 'Failed to fetch audit logs' });
    }
  }
);

// Get audit statistics
router.get('/stats', 
  authenticateToken,
  authorizeRoles('system_admin'),
  logActivity('view', 'audit-stats'),
  (req, res) => {
    try {
      const stats = {
        totalLogs: db.prepare('SELECT COUNT(*) as count FROM audit_logs').get().count,
        todayLogs: db.prepare(`
          SELECT COUNT(*) as count FROM audit_logs 
          WHERE DATE(timestamp) = DATE('now')
        `).get().count,
        byAction: db.prepare(`
          SELECT action, COUNT(*) as count 
          FROM audit_logs 
          GROUP BY action 
          ORDER BY count DESC
        `).all(),
        byUser: db.prepare(`
          SELECT u.name, u.email, COUNT(*) as count 
          FROM audit_logs al
          JOIN users u ON al.user_id = u.id
          GROUP BY al.user_id 
          ORDER BY count DESC 
          LIMIT 10
        `).all(),
        recentActivity: db.prepare(`
          SELECT al.*, u.name as user_name
          FROM audit_logs al
          LEFT JOIN users u ON al.user_id = u.id
          ORDER BY al.timestamp DESC 
          LIMIT 20
        `).all()
      };

      res.json({
        success: true,
        stats
      });
    } catch (error) {
      console.error('Error fetching audit stats:', error);
      res.status(500).json({ error: 'Failed to fetch audit statistics' });
    }
  }
);

module.exports = router;