import React from 'react';
import { Trash2, FileText } from 'lucide-react';
import { format } from 'date-fns';
import type { Document } from '../types';

interface SavedDocumentsProps {
  documents: Document[];
  onDelete: (id: string) => void;
}

export const SavedDocuments: React.FC<SavedDocumentsProps> = ({
  documents,
  onDelete
}) => {
  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Saved Documents</h2>
      <div className="space-y-3">
        {documents.map(doc => (
          <div
            key={doc.id}
            className="p-3 bg-white border rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <FileText className="w-5 h-5 text-gray-400" />
                <div>
                  <h3 className="text-sm font-medium text-gray-900">{doc.title}</h3>
                  <p className="text-xs text-gray-500">
                    {format(doc.lastModified, 'MMM d, yyyy')}
                  </p>
                </div>
              </div>
              <button
                onClick={() => onDelete(doc.id)}
                className="p-1 text-gray-400 hover:text-red-600"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
        
        {documents.length === 0 && (
          <p className="text-sm text-gray-500 text-center py-4">
            No saved documents yet
          </p>
        )}
      </div>
    </div>
  );
};