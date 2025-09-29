import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';
import { Plus, Scale } from 'lucide-react';
import { useAuthContext } from '../../../hooks/useAuth';

const regulations = [
  { id: 1, name: 'GDPR Compliance', status: 'Active', lastUpdated: '2024-02-15', priority: 'High' },
  { id: 2, name: 'HIPAA Requirements', status: 'Active', lastUpdated: '2024-01-20', priority: 'High' },
  { id: 3, name: 'ISO 27001', status: 'Pending', lastUpdated: '2024-03-01', priority: 'Medium' }
];

export const LegalFramework = () => {
  const { authState } = useAuthContext();
  const isAdmin = authState.user?.role === 'system_admin';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Legal Framework</h2>
        <p className="mt-1 text-sm text-gray-500">
          {isAdmin ? 'Manage legal and regulatory frameworks' : 'View applicable legal frameworks'}
        </p>
      </div>
      
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Legal & Regulatory Framework</CardTitle>
            {isAdmin && (
              <button className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                <Plus className="w-4 h-4 mr-2" />
                Add Framework
              </button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {regulations.map(reg => (
              <div key={reg.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-indigo-100 rounded-lg">
                    <Scale className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="font-medium">{reg.name}</h3>
                    <p className="text-sm text-gray-500">Last updated: {reg.lastUpdated}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={reg.status === 'Active' ? 'default' : 'secondary'}>
                    {reg.status}
                  </Badge>
                  <Badge variant={reg.priority === 'High' ? 'destructive' : 'secondary'}>
                    {reg.priority}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      {!isAdmin && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> Legal framework management is restricted to system administrators. 
            You can view current frameworks but cannot modify them.
          </p>
        </div>
      )}
    </div>
  );
};