import React from 'react';
import type { Template } from '../types';

const templates: Template[] = [
  {
    id: '1',
    name: 'Employment Contract',
    category: 'contract',
    description: 'Standard employment contract template',
    content: `EMPLOYMENT CONTRACT

Between {{company_name}} ("Employer") and {{employee_name}} ("Employee").

1. Position: {{position}}
2. Start Date: {{start_date}}
3. Salary: {{salary}}
4. Working Hours: {{working_hours}}

...`,
    variables: ['company_name', 'employee_name', 'position', 'start_date', 'salary', 'working_hours']
  },
  {
    id: '2',
    name: 'Privacy Policy',
    category: 'policy',
    description: 'Website privacy policy template',
    content: `PRIVACY POLICY

Last updated: {{last_updated}}

{{company_name}} ("we," "our," or "us") is committed to protecting your privacy...`,
    variables: ['company_name', 'last_updated']
  },
  {
    id: '3',
    name: 'Termination Notice',
    category: 'notice',
    description: 'Employee termination notice template',
    content: `TERMINATION NOTICE

Date: {{notice_date}}

Dear {{employee_name}},

This letter serves as formal notice that your employment with {{company_name}} will be terminated effective {{termination_date}}...`,
    variables: ['notice_date', 'employee_name', 'company_name', 'termination_date']
  }
];

interface DocumentTemplatesProps {
  selectedTemplate: Template | null;
  onSelectTemplate: (template: Template) => void;
}

export const DocumentTemplates: React.FC<DocumentTemplatesProps> = ({
  selectedTemplate,
  onSelectTemplate
}) => {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Templates</h2>
      <div className="space-y-2">
        {templates.map(template => (
          <button
            key={template.id}
            onClick={() => onSelectTemplate(template)}
            className={`w-full p-3 text-left rounded-lg transition-colors ${
              selectedTemplate?.id === template.id
                ? 'bg-indigo-50 border-indigo-200'
                : 'hover:bg-gray-50 border-gray-200'
            } border`}
          >
            <h3 className="text-sm font-medium text-gray-900">{template.name}</h3>
            <p className="text-xs text-gray-500 mt-1">{template.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};