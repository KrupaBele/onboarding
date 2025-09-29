const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../database/connection');
const { authenticateToken, authorizeRoles, logActivity } = require('../middleware/auth');

const router = express.Router();

// Get all clients
router.get('/', 
  authenticateToken,
  logActivity('view', 'clients'),
  (req, res) => {
    try {
      let query = `
        SELECT c.*, u.name as compliance_officer_name 
        FROM clients c 
        LEFT JOIN users u ON c.compliance_officer_id = u.id
        ORDER BY c.created_at DESC
      `;

      // Client users can only see their assigned clients
      if (req.user.role === 'client_user') {
        // This would need client_access implementation
        query += ` WHERE c.id IN (SELECT value FROM json_each(?))`;
      }

      const clients = db.prepare(query).all();

      res.json({
        success: true,
        clients
      });
    } catch (error) {
      console.error('Error fetching clients:', error);
      res.status(500).json({ error: 'Failed to fetch clients' });
    }
  }
);

// Get client by ID
router.get('/:id', 
  authenticateToken,
  logActivity('view', 'client'),
  (req, res) => {
    try {
      const { id } = req.params;

      const client = db.prepare(`
        SELECT c.*, u.name as compliance_officer_name 
        FROM clients c 
        LEFT JOIN users u ON c.compliance_officer_id = u.id
        WHERE c.id = ?
      `).get(id);

      if (!client) {
        return res.status(404).json({ error: 'Client not found' });
      }

      res.json({
        success: true,
        client
      });
    } catch (error) {
      console.error('Error fetching client:', error);
      res.status(500).json({ error: 'Failed to fetch client' });
    }
  }
);

// Create new client
router.post('/', [
  authenticateToken,
  authorizeRoles('system_admin', 'compliance_officer'),
  body('name').isLength({ min: 2 }).trim(),
  body('industry_type').isLength({ min: 2 }).trim(),
  body('location').isLength({ min: 2 }).trim(),
  body('state').isLength({ min: 2 }).trim()
], logActivity('create', 'client'), (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      name,
      industry_type,
      location,
      state,
      compliance_officer_id,
      client_tier = 'Standard',
      service_package = 'Periodic Check',
      contract_expiry_date,
      notes
    } = req.body;

    const clientId = Date.now().toString();

    const insertClient = db.prepare(`
      INSERT INTO clients (
        id, name, industry_type, location, state, compliance_officer_id,
        client_tier, service_package, contract_expiry_date, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    insertClient.run(
      clientId, name, industry_type, location, state, compliance_officer_id,
      client_tier, service_package, contract_expiry_date, notes
    );

    res.status(201).json({
      success: true,
      message: 'Client created successfully',
      clientId
    });
  } catch (error) {
    console.error('Error creating client:', error);
    res.status(500).json({ error: 'Failed to create client' });
  }
});

// Update client
router.put('/:id', [
  authenticateToken,
  authorizeRoles('system_admin', 'compliance_officer'),
  body('name').optional().isLength({ min: 2 }).trim(),
  body('industry_type').optional().isLength({ min: 2 }).trim(),
  body('location').optional().isLength({ min: 2 }).trim(),
  body('state').optional().isLength({ min: 2 }).trim()
], logActivity('update', 'client'), (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const updateData = req.body;

    const client = db.prepare('SELECT id FROM clients WHERE id = ?').get(id);
    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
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

    const updateClient = db.prepare(`
      UPDATE clients SET ${updateFields.join(', ')} WHERE id = ?
    `);

    updateClient.run(...values);

    res.json({ success: true, message: 'Client updated successfully' });
  } catch (error) {
    console.error('Error updating client:', error);
    res.status(500).json({ error: 'Failed to update client' });
  }
});

// Delete client
router.delete('/:id', 
  authenticateToken,
  authorizeRoles('system_admin'),
  logActivity('delete', 'client'),
  (req, res) => {
    try {
      const { id } = req.params;

      const client = db.prepare('SELECT id FROM clients WHERE id = ?').get(id);
      if (!client) {
        return res.status(404).json({ error: 'Client not found' });
      }

      db.prepare('DELETE FROM clients WHERE id = ?').run(id);

      res.json({ success: true, message: 'Client deleted successfully' });
    } catch (error) {
      console.error('Error deleting client:', error);
      res.status(500).json({ error: 'Failed to delete client' });
    }
  }
);

module.exports = router;