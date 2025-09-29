import { useState, useEffect, createContext, useContext } from 'react';
import { apiService } from '../services/api';
import type { User, AuthState, UserRole } from '../types/auth';
import { ROLE_PERMISSIONS } from '../types/auth';

const AuthContext = createContext<{
  authState: AuthState;
  login: (email: string, password?: string) => Promise<boolean>;
  logout: () => void;
  hasPermission: (resource: string, action: string) => boolean;
  switchRole: (role: UserRole) => void;
} | null>(null);

// Predefined demo users for demonstration
const DEMO_USERS: Record<string, User> = {
  'admin@company.com': {
    id: '1',
    name: 'John Smith',
    email: 'admin@company.com',
    role: 'system_admin',
    status: 'active',
    department: 'System Administration',
    lastLogin: '2024-03-15 09:30 AM',
    createdAt: '2024-01-01',
    permissions: ROLE_PERMISSIONS.system_admin,
  },
  'compliance@company.com': {
    id: '2',
    name: 'Sarah Johnson',
    email: 'compliance@company.com',
    role: 'compliance_officer',
    status: 'active',
    department: 'Compliance & Risk Management',
    lastLogin: '2024-03-15 08:45 AM',
    createdAt: '2024-01-15',
    permissions: ROLE_PERMISSIONS.compliance_officer,
  },
  'analyst@contractor.com': {
    id: '3',
    name: 'Michael Rodriguez',
    email: 'analyst@contractor.com',
    role: 'risk_analyst',
    status: 'active',
    department: 'Risk Analysis & Assessment',
    lastLogin: '2024-03-14 04:20 PM',
    createdAt: '2024-02-01',
    permissions: ROLE_PERMISSIONS.risk_analyst,
    contractorInfo: {
      company: 'Risk Analytics Partners',
      contractStart: '2024-02-01',
      contractEnd: '2024-12-31',
      hourlyRate: 175,
    },
  },
  'client@skytech.com': {
    id: '4',
    name: 'Emily Davis',
    email: 'client@skytech.com',
    role: 'client_user',
    status: 'active',
    department: 'SkyTech Industries',
    lastLogin: '2024-03-15 10:15 AM',
    createdAt: '2024-01-20',
    permissions: ROLE_PERMISSIONS.client_user,
    clientAccess: ['SKY001'],
  },
};

// Email domain to role mapping for automatic role assignment
const getDomainRole = (email: string): UserRole => {
  const domain = email.split('@')[1]?.toLowerCase();
  
  // Admin domains
  if (['company.com', 'legumcms.com', 'admin.com'].includes(domain)) {
    return 'system_admin';
  }
  
  // Compliance domains
  if (['compliance.com', 'audit.com'].includes(domain)) {
    return 'compliance_officer';
  }
  
  // Risk analyst/contractor domains
  if (['contractor.com', 'risk.com', 'analytics.com'].includes(domain)) {
    return 'risk_analyst';
  }
  
  // Default to customer for all other domains
  return 'client_user';
};

// Generate user name from email
const getNameFromEmail = (email: string): string => {
  const localPart = email.split('@')[0];
  const name = localPart
    .replace(/[._-]/g, ' ')
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
  
  return name || 'User';
};

// Get department based on role
const getDepartment = (role: UserRole, email: string): string => {
  const domain = email.split('@')[1];
  
  switch (role) {
    case 'system_admin':
      return 'System Administration';
    case 'compliance_officer':
      return 'Compliance & Risk Management';
    case 'risk_analyst':
      return `Risk Analysis - ${domain}`;
    case 'client_user':
      return domain.split('.')[0].charAt(0).toUpperCase() + domain.split('.')[0].slice(1);
    default:
      return 'General';
  }
};

const createUserFromEmail = (email: string): User => {
  const role = getDomainRole(email);
  const name = getNameFromEmail(email);
  const department = getDepartment(role, email);

  return {
    id: email,
    name: name,
    email: email,
    role: role,
    status: 'active',
    department: department,
    lastLogin: new Date().toLocaleString(),
    createdAt: new Date().toISOString().split('T')[0],
    permissions: ROLE_PERMISSIONS[role],
    ...(role === 'legal_analyst' && {
      contractorInfo: {
        company: email.split('@')[1],
        contractStart: '2024-01-01',
        contractEnd: '2024-12-31',
        hourlyRate: 175,
      }
    }),
    ...(role === 'client_user' && {
      clientAccess: [email.split('@')[1].split('.')[0].toUpperCase()],
    }),
  };
};

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    permissions: [],
    role: null
  });

  const login = async (email: string, password?: string): Promise<boolean> => {
    try {
      console.log('Login attempt with email:', email);
      
      // Check if user exists in predefined demo users
      let user = DEMO_USERS[email];
      
      if (!user) {
        // If not a predefined user, create based on email domain
        const role = getDomainRole(email);
        const name = getNameFromEmail(email);
        const department = getDepartment(role, email);
        
        user = {
          id: email,
          name: name,
          email: email,
          role: role,
          status: 'active',
          department: department,
          lastLogin: new Date().toLocaleString(),
          createdAt: new Date().toISOString().split('T')[0],
          permissions: ROLE_PERMISSIONS[role] || []
        };
      } else {
        // Update last login for predefined users
        user = {
          ...user,
          lastLogin: new Date().toLocaleString()
        };
      }
      
      setAuthState({
        user,
        isAuthenticated: true,
        permissions: user.permissions,
      });
      
      // Store in localStorage for persistence
      try {
        localStorage.setItem('currentUser', JSON.stringify(user));
        localStorage.setItem('isAuthenticated', 'true');
      } catch (e) {
        console.warn('Could not save to localStorage:', e);
      }
      
      console.log('User logged in successfully:', user.name, user.role);
      return true;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const logout = () => {
    setAuthState({
      user: null,
      isAuthenticated: false,
      permissions: [],
    });
    
    try {
      localStorage.removeItem('currentUser');
      localStorage.removeItem('isAuthenticated');
    } catch (e) {
      console.warn('Could not clear localStorage:', e);
    }
    
    console.log('User logged out');
  };

  const hasPermission = (resource: string, action: string): boolean => {
    if (!authState.user) return false;
    
    const permission = authState.permissions.find(p => p.resource === resource);
    return permission?.actions.includes(action as any) || false;
  };

  const switchRole = (role: UserRole) => {
    if (!authState.user) return;
    
    const updatedUser = {
      ...authState.user,
      role,
      permissions: ROLE_PERMISSIONS[role],
      department: getDepartment(role, authState.user.email),
    };
    
    setAuthState({
      user: updatedUser,
      isAuthenticated: true,
      permissions: updatedUser.permissions,
    });
    
    try {
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    } catch (e) {
      console.warn('Could not save to localStorage:', e);
    }
    
    console.log('Role switched to:', role);
  };

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('currentUser');
      const isAuthenticated = localStorage.getItem('isAuthenticated');
      
      if (savedUser && isAuthenticated === 'true') {
        const user = JSON.parse(savedUser);
        setAuthState({
          user,
          isAuthenticated: true,
          permissions: user.permissions || ROLE_PERMISSIONS[user.role] || [],
        });
        console.log('User restored from storage:', user.name);
      }
    } catch (error) {
      console.error('Error restoring user from storage:', error);
      try {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('isAuthenticated');
      } catch (e) {
        console.warn('Could not clear localStorage:', e);
      }
    }
  }, []);

  return {
    authState,
    login,
    logout,
    hasPermission,
    switchRole,
  };
};

export const AuthProvider = AuthContext.Provider;
export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return context;
};