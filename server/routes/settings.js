const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../database/connection');
const { authenticateToken, authorizeRoles, logActivity } = require('../middleware/auth');

const router = express.Router();

// Get settings
router.get('/', 
  authenticateToken,
  logActivity('view', 'settings'),
  (req, res) => {
    try {
      const { category } = req.query;
      
      let query = 'SELECT * FROM settings WHERE 1=1';
      const params = [];

      if (category) {
        query += ' AND category = ?';
        params.push(category);
      }

      query += ' ORDER BY category, key';

      const settings = db.prepare(query).all(...params);

      // Group by category
      const groupedSettings = settings.reduce((acc, setting) => {
        if (!acc[setting.category]) {
          acc[setting.category] = {};
        }
        acc[setting.category][setting.key] = {
          value: setting.value,
          description: setting.description,
          updated_at: setting.updated_at
        };
        return acc;
      }, {});

      res.json({
        success: true,
        settings: groupedSettings
      });
    } catch (error) {
      console.error('Error fetching settings:', error);
      res.status(500).json({ error: 'Failed to fetch settings' });
    }
  }
);

// Update setting
router.put('/:category/:key', [
  authenticateToken,
  authorizeRoles('system_admin'),
  body('value').notEmpty()
], logActivity('update', 'setting'), (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { category, key } = req.params;
    const { value, description } = req.body;

    const settingId = `${category}_${key}`;

    const upsertSetting = db.prepare(`
      INSERT INTO settings (id, category, key, value, description, updated_by)
      VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(category, key) DO UPDATE SET
        value = excluded.value,
        description = excluded.description,
        updated_by = excluded.updated_by,
        updated_at = CURRENT_TIMESTAMP
    `);

    upsertSetting.run(settingId, category, key, value, description, req.user.id);

    res.json({ 
      success: true, 
      message: 'Setting updated successfully' 
    });
  } catch (error) {
    console.error('Error updating setting:', error);
    res.status(500).json({ error: 'Failed to update setting' });
  }
});

// Initialize default settings
router.post('/initialize', 
  authenticateToken,
  authorizeRoles('system_admin'),
  logActivity('create', 'settings'),
  (req, res) => {
    try {
      const defaultSettings = [
        { category: 'system', key: 'app_name', value: 'ComplianceHub', description: 'Application name' },
        { category: 'system', key: 'timezone', value: 'UTC', description: 'System timezone' },
        { category: 'notifications', key: 'email_enabled', value: 'true', description: 'Enable email notifications' },
        { category: 'notifications', key: 'push_enabled', value: 'true', description: 'Enable push notifications' },
        { category: 'security', key: 'session_timeout', value: '30', description: 'Session timeout in minutes' },
        { category: 'security', key: 'max_login_attempts', value: '3', description: 'Maximum login attempts' },
        { category: 'compliance', key: 'default_reminder_days', value: '7', description: 'Default reminder days before deadline' }
      ];

      const insertSetting = db.prepare(`
        INSERT OR IGNORE INTO settings (id, category, key, value, description, updated_by)
        VALUES (?, ?, ?, ?, ?, ?)
      `);

      defaultSettings.forEach(setting => {
        const settingId = `${setting.category}_${setting.key}`;
        insertSetting.run(
          settingId, 
          setting.category, 
          setting.key, 
          setting.value, 
          setting.description, 
          req.user.id
        );
      });

      res.json({ 
        success: true, 
        message: 'Default settings initialized successfully' 
      });
    } catch (error) {
      console.error('Error initializing settings:', error);
      res.status(500).json({ error: 'Failed to initialize settings' });
    }
  }
);

module.exports = router;