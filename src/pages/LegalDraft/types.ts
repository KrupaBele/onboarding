export interface Template {
  id: string;
  name: string;
  category: 'policy' | 'contract' | 'agreement' | 'notice';
  description: string;
  content: string;
  variables: string[];
}

export interface Document {
  id: string;
  title: string;
  content: string;
  template: string;
  createdAt: Date;
  lastModified: Date;
}