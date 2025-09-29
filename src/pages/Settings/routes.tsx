import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { SettingsLayout } from './layout';
import { UserManagement } from './sections/UserManagement';
import { SystemPreferences } from './sections/SystemPreferences';
import { ComplianceCalendar } from './sections/ComplianceCalendar';
import { IntegrationSettings } from './sections/IntegrationSettings';
import { AuditLogs } from './sections/AuditLogs';
import { LegalFramework } from './sections/LegalFramework';
import { EmailNotifications } from './sections/EmailNotifications';
import { BackupRestore } from './sections/BackupRestore';
import { CustomizationOptions } from './sections/CustomizationOptions';
import { SecuritySettings } from './sections/SecuritySettings';
import { ThemeCustomization } from './sections/ThemeCustomization';
import { SystemHealth } from './sections/SystemHealth';
import { useAuthContext } from '../../hooks/useAuth';
import { Navigate } from 'react-router-dom';

const ProtectedRoute: React.FC<{ 
  children: React.ReactNode; 
  allowedRoles: string[];
  fallback?: React.ReactNode;
}> = ({ children, allowedRoles, fallback }) => {
  const { authState } = useAuthContext();
  
  if (!authState.user || !allowedRoles.includes(authState.user.role)) {
    return fallback ? <>{fallback}</> : <Navigate to="/settings/preferences" replace />;
  }
  
  return <>{children}</>;
};
export const SettingsRoutes = () => (
  <Routes>
    <Route element={<SettingsLayout />}>
      <Route index element={<Navigate to="/settings/preferences" replace />} />
      <Route 
        path="users" 
        element={
          <ProtectedRoute allowedRoles={['system_admin']}>
            <UserManagement />
          </ProtectedRoute>
        } 
      />
      <Route path="preferences" element={<SystemPreferences />} />
      <Route path="calendar" element={<ComplianceCalendar />} />
      <Route 
        path="integration" 
        element={
          <ProtectedRoute allowedRoles={['system_admin']}>
            <IntegrationSettings />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="audit" 
        element={
          <ProtectedRoute allowedRoles={['system_admin']}>
            <AuditLogs />
          </ProtectedRoute>
        } 
      />
      <Route path="legal" element={<LegalFramework />} />
      <Route path="email" element={<EmailNotifications />} />
      <Route 
        path="backup" 
        element={
          <ProtectedRoute allowedRoles={['system_admin']}>
            <BackupRestore />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="customization" 
        element={
          <ProtectedRoute allowedRoles={['system_admin']}>
            <CustomizationOptions />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="security" 
        element={
          <ProtectedRoute allowedRoles={['system_admin']}>
            <SecuritySettings />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="theme" 
        element={
          <ProtectedRoute allowedRoles={['system_admin']}>
            <ThemeCustomization />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="health" 
        element={
          <ProtectedRoute allowedRoles={['system_admin']}>
            <SystemHealth />
          </ProtectedRoute>
        } 
      />
    </Route>
  </Routes>
);