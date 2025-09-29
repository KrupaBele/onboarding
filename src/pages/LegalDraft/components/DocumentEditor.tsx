import React from 'react';
import type { Template } from '../types';

interface DocumentEditorProps {
  content: string;
  onChange: (content: string) => void;
  template: Template | null;
}

export const DocumentEditor: React.FC<DocumentEditorProps> = ({
  content,
  onChange,
  template
}) => {
  return (
    <div className="h-full flex flex-col">
      {template && (
        <div className="bg-gray-50 p-4 mb-4 rounded-lg">
          <h3 className="text-sm font-medium text-gray-900">Template Variables</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {template.variables.map((variable, index) => (
              <button
                key={index}
                onClick={() => onChange(content + `{{${variable}}}`)}
                className="px-2 py-1 text-xs bg-white border rounded hover:bg-gray-50"
              >
                {variable}
              </button>
            ))}
          </div>
        </div>
      )}
      
      <div className="flex-1">
        <textarea
          value={content}
          onChange={(e) => onChange(e.target.value)}
          className="w-full h-full p-4 border rounded-lg resize-none focus:ring-indigo-500 focus:border-indigo-500"
          placeholder="Start typing your document content here..."
        />
      </div>
    </div>
  );
};