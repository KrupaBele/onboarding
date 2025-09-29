import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/card';
import { Switch } from '../../../components/ui/switch';
import { useAuthContext } from '../../../hooks/useAuth';

const systemPreferences = {
  notifications: { email: true, push: true, sms: false },
  theme: 'light',
  language: 'English',
  timezone: 'UTC-5'
};

export const SystemPreferences = () => {
  const { authState } = useAuthContext();
  const isAdmin = authState.user?.role === 'system_admin';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">System Preferences</h2>
        <p className="mt-1 text-sm text-gray-500">
          {isAdmin ? 'Configure system-wide settings' : 'View and configure basic preferences'}
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Notification Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(systemPreferences.notifications).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between">
                <span className="capitalize">{key} Notifications</span>
                <Switch checked={value} disabled={!isAdmin} />
              </div>
            ))}
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Display Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Theme</label>
              <select className="w-full p-2 border rounded-lg" disabled={!isAdmin}>
                <option>Light</option>
                <option>Dark</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Language</label>
              <select className="w-full p-2 border rounded-lg" disabled={!isAdmin}>
                <option>English</option>
                <option>Spanish</option>
                <option>French</option>
              </select>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {!isAdmin && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> Some settings are read-only for your role. 
            Contact your system administrator to modify system-wide preferences.
          </p>
        </div>
      )}
    </div>
  );
};