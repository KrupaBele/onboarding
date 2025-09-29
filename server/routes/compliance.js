const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../database/connection');
const { authenticateToken, authorizeRoles, logActivity } = require('../middleware/auth');

const router = express.Router();

// Get compliance records
router.get('/', 
  authenticateToken,
  logActivity('view', 'compliance'),
  (req, res) => {
    try {
      const { client_id, type, status } = req.query;
      
      let query = `
        SELECT cr.*, c.name as client_name, c.location, c.state
        FROM compliance_records cr
        JOIN clients c ON cr.client_id = c.id
        WHERE 1=1
      `;
      const params = [];

      if (client_id) {
        query += ' AND cr.client_id = ?';
        params.push(client_id);
      }

      if (type) {
        query += ' AND cr.type = ?';
        params.push(type);
      }

      if (status) {
        query += ' AND cr.compliance_status = ?';
        params.push(status);
      }

      query += ' ORDER BY cr.created_at DESC';

      const records = db.prepare(query).all(...params);

      res.json({
        success: true,
        records
      });
    } catch (error) {
      console.error('Error fetching compliance records:', error);
      res.status(500).json({ error: 'Failed to fetch compliance records' });
    }
  }
);

// Create compliance record
router.post('/', [
  authenticateToken,
  authorizeRoles('system_admin', 'compliance_officer', 'risk_analyst'),
  body('client_id').notEmpty(),
  body('act_name').isLength({ min: 2 }).trim(),
  body('type').isIn(['license', 'announcement', 'register', 'return', 'remittance']),
  body('compliance_status').isIn(['Compliance', 'Non-Compliance'])
], logActivity('create', 'compliance'), (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      client_id,
      act_name,
      details,
      status,
      registration_number,
      valid_till,
      forms,
      displayed,
      documents_verified,
      compliance_status,
      remarks,
      section,
      type
    } = req.body;

    const recordId = Date.now().toString();

    const insertRecord = db.prepare(`
      INSERT INTO compliance_records (
        id, client_id, act_name, details, status, registration_number,
        valid_till, forms, displayed, documents_verified, compliance_status,
        remarks, section, type
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    insertRecord.run(
      recordId, client_id, act_name, details, status, registration_number,
      valid_till, forms, displayed, documents_verified, compliance_status,
      remarks, section, type
    );

    res.status(201).json({
      success: true,
      message: 'Compliance record created successfully',
      recordId
    });
  } catch (error) {
    console.error('Error creating compliance record:', error);
    res.status(500).json({ error: 'Failed to create compliance record' });
  }
});

// Update compliance record
router.put('/:id', [
  authenticateToken,
  authorizeRoles('system_admin', 'compliance_officer', 'risk_analyst'),
  body('compliance_status').optional().isIn(['Compliance', 'Non-Compliance'])
], logActivity('update', 'compliance'), (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const updateData = req.body;

    const record = db.prepare('SELECT id FROM compliance_records WHERE id = ?').get(id);
    if (!record) {
      return res.status(404).json({ error: 'Compliance record not found' });
    }

    const updateFields = [];
    const values = [];

    Object.keys(updateData).forEach(key => {
      if (updateData[key] !== undefined) {
        updateFields.push(`${key} = ?`);
        values.push(updateData[key]);
      }
    });

    if (updateFields.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    updateFields.push('updated_at = CURRENT_TIMESTAMP');
    values.push(id);

    const updateRecord = db.prepare(`
      UPDATE compliance_records SET ${updateFields.join(', ')} WHERE id = ?
    `);

    updateRecord.run(...values);

    res.json({ success: true, message: 'Compliance record updated successfully' });
  } catch (error) {
    console.error('Error updating compliance record:', error);
    res.status(500).json({ error: 'Failed to update compliance record' });
  }
});

// Delete compliance record
router.delete('/:id', 
  authenticateToken,
  authorizeRoles('system_admin', 'compliance_officer'),
  logActivity('delete', 'compliance'),
  (req, res) => {
    try {
      const { id } = req.params;

      const record = db.prepare('SELECT id FROM compliance_records WHERE id = ?').get(id);
      if (!record) {
        return res.status(404).json({ error: 'Compliance record not found' });
      }

      db.prepare('DELETE FROM compliance_records WHERE id = ?').run(id);

      res.json({ success: true, message: 'Compliance record deleted successfully' });
    } catch (error) {
      console.error('Error deleting compliance record:', error);
      res.status(500).json({ error: 'Failed to delete compliance record' });
    }
  }
);

// Get compliance statistics
router.get('/stats', 
  authenticateToken,
  logActivity('view', 'compliance-stats'),
  (req, res) => {
    try {
      const stats = {
        total: db.prepare('SELECT COUNT(*) as count FROM compliance_records').get().count,
        compliant: db.prepare('SELECT COUNT(*) as count FROM compliance_records WHERE compliance_status = ?').get('Compliance').count,
        nonCompliant: db.prepare('SELECT COUNT(*) as count FROM compliance_records WHERE compliance_status = ?').get('Non-Compliance').count,
        byType: db.prepare(`
          SELECT type, COUNT(*) as count, 
                 SUM(CASE WHEN compliance_status = 'Compliance' THEN 1 ELSE 0 END) as compliant_count
          FROM compliance_records 
          GROUP BY type
        `).all()
      };

      res.json({
        success: true,
        stats
      });
    } catch (error) {
      console.error('Error fetching compliance stats:', error);
      res.status(500).json({ error: 'Failed to fetch compliance statistics' });
    }
  }
);

module.exports = router;