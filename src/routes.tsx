import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { RoleBasedRoute } from './components/auth/RoleBasedRoute';
import { DashboardPage } from './pages/Dashboard';
import { DataUploadPage } from './pages/DataUpload';
import { SettingsPage } from './pages/Settings';
import { AnalyticsPage } from './pages/Analytics';
import { HelpSupportPage } from './pages/HelpSupport';
import { ClientPage } from './pages/Clients';
import { NotificationsPage } from './pages/Notifications';
import { CalendarPage } from './pages/Calendar';
import { AuditPage } from './pages/Audit';
import { LegalAssistantPage } from './pages/LegalAssistant';
import { LegalDraftPage } from './pages/LegalDraft';
import { ComplianceDetails } from './pages/ComplianceDetails';
import { UserManagementPage } from './pages/UserManagement';
import { DownloadFormsPage } from './pages/DownloadForms';
import { OnboardingPage } from './pages/Onboarding';
import { hasFeatureAccess } from './types/auth';
import { useAuthContext } from './hooks/useAuth';

const UnauthorizedPage = () => (
  <div className="flex items-center justify-center min-h-screen bg-gray-50">
    <div className="text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Access Denied</h1>
      <p className="text-gray-600 mb-8">You don't have permission to access this page.</p>
      <button 
        onClick={() => window.history.back()}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Go Back
      </button>
    </div>
  </div>
);

export const AppRoutes = () => {
  const { authState } = useAuthContext();
  const userRole = authState.user?.role;

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route 
          path="/dashboard" 
          element={
            userRole ? 
            <DashboardPage /> : 
            <UnauthorizedPage />
          } 
        />
        
        {/* Onboarding - All authenticated users have access */}
        <Route 
          path="/onboarding" 
          element={
            userRole ? 
            <OnboardingPage /> : 
            <UnauthorizedPage />
          } 
        />
        
        {/* Client Management - Admin and Compliance Manager only */}
        <Route 
          path="/clients" 
          element={
            userRole && (userRole === 'system_admin' || userRole === 'compliance_manager' || userRole === 'compliance_officer') ? 
            <ClientPage /> : 
            <UnauthorizedPage />
          } 
        />
        
        {/* User Management - Admin only */}
        <Route 
          path="/users" 
          element={
            userRole && userRole === 'system_admin' ? 
            <UserManagementPage /> : 
            <UnauthorizedPage />
          } 
        />
        
        {/* Settings - Admin only */}
        <Route 
          path="/settings/*" 
          element={
            userRole && userRole === 'system_admin' ? 
            <SettingsPage /> : 
            <UnauthorizedPage />
          } 
        />
        
        {/* Analytics - Admin only */}
        <Route 
          path="/analytics" 
          element={
            userRole && userRole === 'system_admin' ? 
            <AnalyticsPage /> : 
            <UnauthorizedPage />
          } 
        />
        
        {/* Notifications - Admin only */}
        <Route 
          path="/notifications" 
          element={
            userRole && userRole === 'system_admin' ? 
            <NotificationsPage /> : 
            <UnauthorizedPage />
          } 
        />
        
        {/* Legal Draft - Admin only */}
        <Route 
          path="/legal-draft" 
          element={
            userRole && userRole === 'system_admin' ? 
            <LegalDraftPage /> : 
            <UnauthorizedPage />
          } 
        />
        
        {/* AI Legal Assistant - All roles have access */}
        <Route 
          path="/legal-assistant" 
          element={
            userRole ? 
            <LegalAssistantPage /> : 
            <UnauthorizedPage />
          } 
        />
        
        {/* Download Forms - All roles have access */}
        <Route 
          path="/download-forms" 
          element={
            userRole ? 
            <DownloadFormsPage /> : 
            <UnauthorizedPage />
          } 
        />
        
        {/* Compliance sections - Role-based access */}
        <Route 
          path="/compliance/:actType" 
          element={
            userRole ? 
            <ComplianceDetails /> : 
            <UnauthorizedPage />
          } 
        />
        
        {/* Audit - All roles have access */}
        <Route 
          path="/audit" 
          element={
            userRole ? 
            <AuditPage /> : 
            <UnauthorizedPage />
          } 
        />
        
        {/* Calendar - All roles have access */}
        <Route 
          path="/calendar" 
          element={
            userRole ? 
            <CalendarPage /> : 
            <UnauthorizedPage />
          } 
        />
        
        {/* Help & Support - All roles have access */}
        <Route 
          path="/help" 
          element={
            userRole ? 
            <HelpSupportPage /> : 
            <UnauthorizedPage />
          } 
        />
        
        {/* Data Upload/Reports - Available for all authenticated users */}
        <Route path="/reports" element={<DataUploadPage />} />
        
        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Layout>
  );
};