import React, { useState } from 'react';
import { UserPlus, Edit2, Trash2, Shield, Eye, EyeOff } from 'lucide-react';
import { useAuthContext } from '../../hooks/useAuth';
import type { User, UserRole } from '../../types/auth';
import { FEATURE_ACCESS, hasFeatureAccess } from '../../types/auth';

const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'admin@company.com',
    role: 'system_admin',
    status: 'active',
    department: 'System Administration',
    lastLogin: '2024-03-15 09:30 AM',
    createdAt: '2024-01-01',
    permissions: [],
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'compliance@company.com',
    role: 'compliance_manager',
    status: 'active',
    department: 'Compliance & Risk Management',
    lastLogin: '2024-03-15 08:45 AM',
    createdAt: '2024-01-15',
    permissions: [],
  },
  {
    id: '3',
    name: 'Michael Rodriguez',
    email: 'analyst@contractor.com',
    role: 'risk_analyst',
    status: 'active',
    department: 'Risk Analysis & Assessment',
    lastLogin: '2024-03-14 04:20 PM',
    createdAt: '2024-02-01',
    permissions: [],
    contractorInfo: {
      company: 'Risk Analytics Partners',
      contractStart: '2024-02-01',
      contractEnd: '2024-12-31',
      hourlyRate: 175,
    },
  },
  {
    id: '4',
    name: 'Emily Davis',
    email: 'client@skytech.com',
    role: 'client_user',
    status: 'active',
    department: 'SkyTech Industries',
    lastLogin: '2024-03-15 10:15 AM',
    createdAt: '2024-01-20',
    permissions: [],
    clientAccess: ['SKY001'],
  },
  {
    id: '5',
    name: 'David Wilson',
    email: 'compliance2@company.com',
    role: 'compliance_manager',
    status: 'inactive',
    department: 'Compliance & Risk Management',
    lastLogin: '2024-03-10 02:15 PM',
    createdAt: '2024-01-25',
    permissions: [],
  },
];

// Feature permissions display component
const FeaturePermissionsModal: React.FC<{ 
  user: User; 
  isOpen: boolean; 
  onClose: () => void; 
}> = ({ user, isOpen, onClose }) => {
  if (!isOpen) return null;

  const features = [
    'dashboard', 'client_management', 'user_management', 'license_registration',
    'abstract_notices', 'register_records', 'return', 'remittance', 'analytics',
    'audit', 'notifications', 'compliance_calendar', 'ai_legal_assistant',
    'legal_draft', 'settings', 'help_support'
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Feature Permissions - {user.name}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            ✕
          </button>
        </div>
        
        <div className="space-y-3">
          {features.map(feature => (
            <div key={feature} className="flex items-center justify-between p-3 border rounded-lg">
              <span className="font-medium capitalize">
                {feature.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                hasFeatureAccess(user.role, feature)
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {hasFeatureAccess(user.role, feature) ? 'Yes' : 'No'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export const UserManagementPage = () => {
  const { authState } = useAuthContext();
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [showInactive, setShowInactive] = useState(false);
  const [selectedUserForPermissions, setSelectedUserForPermissions] = useState<User | null>(null);

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case 'system_admin': return 'bg-blue-100 text-blue-800';
      case 'compliance_manager': return 'bg-indigo-100 text-indigo-800';
      case 'risk_analyst': return 'bg-cyan-100 text-cyan-800';
      case 'client_user': return 'bg-sky-100 text-sky-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleLabel = (role: UserRole) => {
    switch (role) {
      case 'system_admin': return 'System Administrator';
      case 'compliance_manager': return 'Compliance Manager';
      case 'risk_analyst': return 'Risk Analyst';
      case 'client_user': return 'Client User';
      default: return role;
    }
  };

  const filteredUsers = users.filter(user => 
    showInactive || user.status === 'active'
  );

  const toggleUserSelection = (userId: string) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleBulkAction = (action: string) => {
    switch (action) {
      case 'activate':
        setUsers(prev => prev.map(user => 
          selectedUsers.includes(user.id) 
            ? { ...user, status: 'active' as const }
            : user
        ));
        break;
      case 'deactivate':
        setUsers(prev => prev.map(user => 
          selectedUsers.includes(user.id) 
            ? { ...user, status: 'inactive' as const }
            : user
        ));
        break;
      case 'delete':
        setUsers(prev => prev.filter(user => !selectedUsers.includes(user.id)));
        break;
    }
    setSelectedUsers([]);
  };

  return (
    <div className="p-6 space-y-6 page-transition">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-500 mt-1">Manage user accounts and access permissions</p>
        </div>
        <div className="flex space-x-3">
          {selectedUsers.length > 0 && (
            <div className="flex space-x-2">
              <button
                onClick={() => handleBulkAction('activate')}
                className="flex items-center px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Shield className="w-4 h-4 mr-2" />
                Activate
              </button>
              <button
                onClick={() => handleBulkAction('deactivate')}
                className="flex items-center px-3 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
              >
                <EyeOff className="w-4 h-4 mr-2" />
                Deactivate
              </button>
              <button
                onClick={() => handleBulkAction('delete')}
                className="flex items-center px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </button>
            </div>
          )}
          <button
            onClick={() => setShowInactive(!showInactive)}
            className="flex items-center px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            {showInactive ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
            {showInactive ? 'Hide Inactive' : 'Show Inactive'}
          </button>
          <button className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
            <UserPlus className="w-5 h-5 mr-2" />
            Add User
          </button>
        </div>
      </div>

      {/* User Stats */}
      <div className="grid grid-cols-4 gap-6">
        <div className="apple-card rounded-xl p-6">
          <div className="text-2xl font-bold text-gray-900">{users.length}</div>
          <div className="text-sm text-gray-500">Total Users</div>
        </div>
        <div className="apple-card rounded-xl p-6">
          <div className="text-2xl font-bold text-green-600">
            {users.filter(u => u.status === 'active').length}
          </div>
          <div className="text-sm text-gray-500">Active Users</div>
        </div>
        <div className="apple-card rounded-xl p-6">
          <div className="text-2xl font-bold text-blue-600">
            {users.filter(u => u.role === 'compliance_manager').length}
          </div>
          <div className="text-sm text-gray-500">Compliance Managers</div>
        </div>
        <div className="apple-card rounded-xl p-6">
          <div className="text-2xl font-bold text-sky-600">
            {users.filter(u => u.role === 'client_user').length}
          </div>
          <div className="text-sm text-gray-500">Client Users</div>
        </div>
      </div>

      {/* Users Table */}
      <div className="apple-card rounded-xl overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left">
                <input
                  type="checkbox"
                  checked={selectedUsers.length === filteredUsers.length}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedUsers(filteredUsers.map(u => u.id));
                    } else {
                      setSelectedUsers([]);
                    }
                  }}
                  className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                User
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Role
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Last Login
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Permissions
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredUsers.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <input
                    type="checkbox"
                    checked={selectedUsers.includes(user.id)}
                    onChange={() => toggleUserSelection(user.id)}
                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-medium">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{user.name}</div>
                      <div className="text-sm text-gray-500">{user.email}</div>
                      <div className="text-xs text-gray-400">{user.department}</div>
                      {user.contractorInfo && (
                        <div className="text-xs text-blue-600">
                          Contractor: {user.contractorInfo.company}
                        </div>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getRoleColor(user.role)}`}>
                    {getRoleLabel(user.role)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    user.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {user.lastLogin}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button
                    onClick={() => setSelectedUserForPermissions(user)}
                    className="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
                  >
                    View Permissions
                  </button>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <div className="flex space-x-3">
                    <button className="text-indigo-600 hover:text-indigo-900 transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button className="text-red-600 hover:text-red-900 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Feature Permissions Modal */}
      <FeaturePermissionsModal
        user={selectedUserForPermissions!}
        isOpen={!!selectedUserForPermissions}
        onClose={() => setSelectedUserForPermissions(null)}
      />
    </div>
  );
};