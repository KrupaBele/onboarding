const db = require('./database/connection');
const bcrypt = require('bcryptjs');

const seedDatabase = async () => {
  try {
    console.log('Seeding database with sample data...');

    // Create demo users
    const hashedPassword = await bcrypt.hash('demo123', 10);
    
    const users = [
      {
        id: '1',
        name: 'John Smith',
        email: 'admin@company.com',
        role: 'system_admin',
        department: 'System Administration'
      },
      {
        id: '2',
        name: 'Sarah Johnson',
        email: 'compliance@company.com',
        role: 'compliance_officer',
        department: 'Compliance & Risk Management'
      },
      {
        id: '3',
        name: 'Michael Rodriguez',
        email: 'analyst@contractor.com',
        role: 'risk_analyst',
        department: 'Risk Analysis & Assessment'
      },
      {
        id: '4',
        name: 'Emily Davis',
        email: 'client@skytech.com',
        role: 'client_user',
        department: 'SkyTech Industries'
      }
    ];

    const insertUser = db.prepare(`
      INSERT OR REPLACE INTO users (id, name, email, password_hash, role, department, status)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    users.forEach(user => {
      insertUser.run(user.id, user.name, user.email, hashedPassword, user.role, user.department, 'active');
    });

    // Create demo clients
    const clients = [
      {
        id: 'SKY001',
        name: 'SkyTech Industries',
        industry_type: 'Technology',
        location: 'Mumbai',
        state: 'Maharashtra',
        compliance_status: 'Compliant',
        compliance_officer_id: '2',
        client_tier: 'Premium',
        service_package: 'Full Service'
      },
      {
        id: 'MFG002',
        name: 'ABC Manufacturing Ltd',
        industry_type: 'Manufacturing',
        location: 'Delhi',
        state: 'Delhi',
        compliance_status: 'Non-Compliant',
        compliance_officer_id: '2',
        client_tier: 'Standard',
        service_package: 'Periodic Check'
      }
    ];

    const insertClient = db.prepare(`
      INSERT OR REPLACE INTO clients (id, name, industry_type, location, state, compliance_status, compliance_officer_id, client_tier, service_package)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    clients.forEach(client => {
      insertClient.run(
        client.id, client.name, client.industry_type, client.location, 
        client.state, client.compliance_status, client.compliance_officer_id,
        client.client_tier, client.service_package
      );
    });

    // Create sample compliance records
    const complianceRecords = [
      {
        id: 'CR001',
        client_id: 'SKY001',
        act_name: 'Contract Labour (R&A) Act',
        details: 'Registration under CLRA',
        status: 'Active',
        compliance_status: 'Compliance',
        type: 'license',
        section: 'Section 7'
      },
      {
        id: 'CR002',
        client_id: 'SKY001',
        act_name: 'EPF & MP Act',
        details: 'Monthly PF contribution',
        status: 'Pending',
        compliance_status: 'Non-Compliance',
        type: 'remittance',
        section: 'Section 6'
      }
    ];

    const insertCompliance = db.prepare(`
      INSERT OR REPLACE INTO compliance_records (id, client_id, act_name, details, status, compliance_status, type, section)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    complianceRecords.forEach(record => {
      insertCompliance.run(
        record.id, record.client_id, record.act_name, record.details,
        record.status, record.compliance_status, record.type, record.section
      );
    });

    // Create sample notifications
    const notifications = [
      {
        id: 'N001',
        title: 'Compliance Deadline Approaching',
        details: 'EPF return filing due in 3 days',
        type: 'Deadline',
        priority: 'High',
        client_id: 'SKY001',
        assigned_to: '2'
      },
      {
        id: 'N002',
        title: 'Document Verification Required',
        details: 'CLRA registration documents need verification',
        type: 'Compliance',
        priority: 'Medium',
        client_id: 'MFG002',
        assigned_to: '2'
      }
    ];

    const insertNotification = db.prepare(`
      INSERT OR REPLACE INTO notifications (id, title, details, type, priority, client_id, assigned_to)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    notifications.forEach(notification => {
      insertNotification.run(
        notification.id, notification.title, notification.details,
        notification.type, notification.priority, notification.client_id,
        notification.assigned_to
      );
    });

    console.log('Database seeded successfully!');
    console.log('Demo users created:');
    console.log('- admin@company.com (System Admin)');
    console.log('- compliance@company.com (Compliance Officer)');
    console.log('- analyst@contractor.com (Risk Analyst)');
    console.log('- client@skytech.com (Client User)');
    console.log('Password for all demo users: demo123');

  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

// Run seeding directly
seedDatabase();

module.exports = seedDatabase;