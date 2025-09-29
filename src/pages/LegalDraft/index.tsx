import React, { useState } from 'react';
import { FileEdit, Download, Save, Trash2 } from 'lucide-react';
import { DocumentEditor } from './components/DocumentEditor';
import { DocumentTemplates } from './components/DocumentTemplates';
import { SavedDocuments } from './components/SavedDocuments';
import type { Document, Template } from './types';

export const LegalDraftPage = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [documentTitle, setDocumentTitle] = useState('');
  const [content, setContent] = useState('');
  const [savedDocuments, setSavedDocuments] = useState<Document[]>([]);

  const handleSave = () => {
    if (!documentTitle || !content) return;

    const newDocument: Document = {
      id: Date.now().toString(),
      title: documentTitle,
      content,
      template: selectedTemplate?.name || 'Custom',
      createdAt: new Date(),
      lastModified: new Date()
    };

    setSavedDocuments(prev => [...prev, newDocument]);
    setDocumentTitle('');
    setContent('');
    setSelectedTemplate(null);
  };

  const handleExport = async (format: 'pdf' | 'docx') => {
    // Implementation for document export will be added
    console.log(`Exporting as ${format}...`);
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-indigo-100 rounded-lg">
              <FileEdit className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Legal Document Generator</h1>
              <p className="text-sm text-gray-500">Create and manage legal documents and policies</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => handleExport('pdf')}
              className="flex items-center px-4 py-2 text-sm text-gray-700 bg-white border rounded-lg hover:bg-gray-50"
            >
              <Download className="w-4 h-4 mr-2" />
              Export as PDF
            </button>
            <button
              onClick={() => handleExport('docx')}
              className="flex items-center px-4 py-2 text-sm text-gray-700 bg-white border rounded-lg hover:bg-gray-50"
            >
              <Download className="w-4 h-4 mr-2" />
              Export as DOCX
            </button>
            <button
              onClick={handleSave}
              className="flex items-center px-4 py-2 text-sm text-white bg-indigo-600 rounded-lg hover:bg-indigo-700"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Document
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <div className="h-full flex">
          <div className="w-64 bg-white border-r overflow-y-auto p-4">
            <DocumentTemplates
              selectedTemplate={selectedTemplate}
              onSelectTemplate={setSelectedTemplate}
            />
          </div>
          
          <div className="flex-1 flex flex-col">
            <div className="p-4">
              <input
                type="text"
                value={documentTitle}
                onChange={(e) => setDocumentTitle(e.target.value)}
                placeholder="Document Title"
                className="w-full px-4 py-2 border rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            
            <div className="flex-1 p-4">
              <DocumentEditor
                content={content}
                onChange={setContent}
                template={selectedTemplate}
              />
            </div>
          </div>

          <div className="w-64 bg-white border-l overflow-y-auto">
            <SavedDocuments
              documents={savedDocuments}
              onDelete={(id) => setSavedDocuments(prev => prev.filter(doc => doc.id !== id))}
            />
          </div>
        </div>
      </div>
    </div>
  );
};