export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'active' | 'inactive' | 'pending';
  avatar?: string;
  department?: string;
  lastLogin?: string;
  createdAt: string;
  permissions: Permission[];
  clientAccess?: string[]; // For customers - which clients they can access
  contractorInfo?: {
    company: string;
    contractStart: string;
    contractEnd: string;
    hourlyRate?: number;
  };
}

export type UserRole = 'system_admin' | 'compliance_manager' | 'risk_analyst' | 'client_user';

export interface Permission {
  resource: string;
  actions: ('create' | 'read' | 'update' | 'delete')[];
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  permissions: Permission[];
}

// Updated role permissions based on the provided table
export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  system_admin: [
    { resource: 'dashboard', actions: ['read'] },
    { resource: 'client_management', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'user_management', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'license_registration', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'abstract_notices', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'register_records', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'return', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'remittance', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'analytics', actions: ['read'] },
    { resource: 'audit', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'notifications', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'compliance_calendar', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'ai_legal_assistant', actions: ['read'] },
    { resource: 'legal_draft', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'settings', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'help_support', actions: ['read'] },
  ],
  compliance_manager: [
    { resource: 'dashboard', actions: ['read'] },
    { resource: 'client_management', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'license_registration', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'abstract_notices', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'register_records', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'return', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'remittance', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'audit', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'compliance_calendar', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'ai_legal_assistant', actions: ['read'] },
    { resource: 'help_support', actions: ['read'] },
  ],
  risk_analyst: [
    { resource: 'dashboard', actions: ['read'] },
    { resource: 'license_registration', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'abstract_notices', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'register_records', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'return', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'remittance', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'audit', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'compliance_calendar', actions: ['create', 'read', 'update', 'delete'] },
    { resource: 'ai_legal_assistant', actions: ['read'] },
    { resource: 'help_support', actions: ['read'] },
  ],
  client_user: [
    { resource: 'dashboard', actions: ['read'] },
    { resource: 'license_registration', actions: ['read'] },
    { resource: 'abstract_notices', actions: ['read'] },
    { resource: 'register_records', actions: ['read'] },
    { resource: 'return', actions: ['read'] },
    { resource: 'remittance', actions: ['read'] },
    { resource: 'audit', actions: ['read'] },
    { resource: 'compliance_calendar', actions: ['read'] },
    { resource: 'ai_legal_assistant', actions: ['read'] },
    { resource: 'help_support', actions: ['read'] },
  ],
};

// Feature access matrix based on the provided table
export const FEATURE_ACCESS: Record<UserRole, Record<string, boolean>> = {
  system_admin: {
    dashboard: true,
    onboarding: true,
    client_management: true,
    user_management: true,
    license_registration: true,
    abstract_notices: true,
    register_records: true,
    return: true,
    remittance: true,
    analytics: true,
    audit: true,
    notifications: true,
    compliance_calendar: true,
    ai_legal_assistant: true,
    legal_draft: true,
    settings: true,
    help_support: true,
  },
  compliance_manager: {
    dashboard: true,
    onboarding: true,
    client_management: true,
    user_management: false,
    license_registration: true,
    abstract_notices: true,
    register_records: true,
    return: true,
    remittance: true,
    analytics: false,
    audit: true,
    notifications: false,
    compliance_calendar: true,
    ai_legal_assistant: true,
    legal_draft: false,
    settings: false,
    help_support: true,
  },
  risk_analyst: {
    dashboard: true,
    onboarding: true,
    client_management: false,
    user_management: false,
    license_registration: true,
    abstract_notices: true,
    register_records: true,
    return: true,
    remittance: true,
    analytics: false,
    audit: true,
    notifications: false,
    compliance_calendar: true,
    ai_legal_assistant: true,
    legal_draft: false,
    settings: false,
    help_support: true,
  },
  client_user: {
    dashboard: true,
    onboarding: true,
    client_management: false,
    user_management: false,
    license_registration: true,
    abstract_notices: true,
    register_records: true,
    return: true,
    remittance: true,
    analytics: false,
    audit: true,
    notifications: false,
    compliance_calendar: true,
    ai_legal_assistant: true,
    legal_draft: false,
    settings: false,
    help_support: true,
  },
};

// Helper function to check feature access
export const hasFeatureAccess = (userRole: UserRole, feature: string): boolean => {
  return FEATURE_ACCESS[userRole]?.[feature] || false;
};