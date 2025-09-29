const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, 'compliance.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Create tables
const createTables = () => {
  // Users table
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('system_admin', 'compliance_officer', 'risk_analyst', 'client_user')),
      status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'pending')),
      department TEXT,
      avatar TEXT,
      last_login DATETIME,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      client_access TEXT, -- JSON array for client users
      contractor_info TEXT -- JSON object for contractors
    )
  `);

  // Clients table
  db.exec(`
    CREATE TABLE IF NOT EXISTS clients (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      industry_type TEXT NOT NULL,
      location TEXT NOT NULL,
      state TEXT NOT NULL,
      compliance_status TEXT NOT NULL DEFAULT 'Non-Compliant' CHECK (compliance_status IN ('Compliant', 'Non-Compliant')),
      last_compliance_check DATETIME,
      compliance_officer_id TEXT,
      client_tier TEXT NOT NULL DEFAULT 'Standard' CHECK (client_tier IN ('Premium', 'Standard')),
      service_package TEXT NOT NULL DEFAULT 'Periodic Check' CHECK (service_package IN ('Full Service', 'Periodic Check')),
      contract_expiry_date DATE,
      alerts INTEGER DEFAULT 0,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (compliance_officer_id) REFERENCES users(id)
    )
  `);

  // Compliance records table
  db.exec(`
    CREATE TABLE IF NOT EXISTS compliance_records (
      id TEXT PRIMARY KEY,
      client_id TEXT NOT NULL,
      act_name TEXT NOT NULL,
      details TEXT,
      status TEXT,
      registration_number TEXT,
      valid_till DATE,
      forms TEXT,
      displayed TEXT,
      documents_verified TEXT,
      compliance_status TEXT NOT NULL CHECK (compliance_status IN ('Compliance', 'Non-Compliance')),
      remarks TEXT,
      section TEXT,
      type TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE
    )
  `);

  // Employee data table
  db.exec(`
    CREATE TABLE IF NOT EXISTS employee_data (
      id TEXT PRIMARY KEY,
      client_id TEXT NOT NULL,
      month TEXT NOT NULL,
      male INTEGER DEFAULT 0,
      female INTEGER DEFAULT 0,
      total_employees INTEGER DEFAULT 0,
      total_joinee INTEGER DEFAULT 0,
      total_resigned INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE
    )
  `);

  // Notifications table
  db.exec(`
    CREATE TABLE IF NOT EXISTS notifications (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      details TEXT NOT NULL,
      type TEXT NOT NULL CHECK (type IN ('Deadline', 'Compliance', 'Audit')),
      priority TEXT NOT NULL CHECK (priority IN ('High', 'Medium', 'Low')),
      is_read BOOLEAN DEFAULT FALSE,
      date_sent DATETIME DEFAULT CURRENT_TIMESTAMP,
      deadline DATETIME,
      client_id TEXT,
      assigned_to TEXT,
      action_taken TEXT,
      comments TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
      FOREIGN KEY (assigned_to) REFERENCES users(id)
    )
  `);

  // Audit logs table
  db.exec(`
    CREATE TABLE IF NOT EXISTS audit_logs (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      action TEXT NOT NULL,
      resource TEXT NOT NULL,
      resource_id TEXT,
      details TEXT,
      ip_address TEXT,
      user_agent TEXT,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);

  // Settings table
  db.exec(`
    CREATE TABLE IF NOT EXISTS settings (
      id TEXT PRIMARY KEY,
      category TEXT NOT NULL,
      key TEXT NOT NULL,
      value TEXT NOT NULL,
      description TEXT,
      updated_by TEXT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (updated_by) REFERENCES users(id),
      UNIQUE(category, key)
    )
  `);

  // Calendar events table
  db.exec(`
    CREATE TABLE IF NOT EXISTS calendar_events (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      event_date DATE NOT NULL,
      event_type TEXT NOT NULL CHECK (event_type IN ('deadline', 'audit', 'review')),
      priority TEXT NOT NULL CHECK (priority IN ('high', 'medium', 'low')),
      status TEXT NOT NULL DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'completed', 'overdue')),
      client_id TEXT,
      assigned_to TEXT,
      created_by TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
      FOREIGN KEY (assigned_to) REFERENCES users(id),
      FOREIGN KEY (created_by) REFERENCES users(id)
    )
  `);

  console.log('Database tables created successfully');
};

// Initialize database
createTables();

module.exports = db;