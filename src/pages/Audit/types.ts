export type ActType = 
  | 'Municipal Corporation'
  | 'Contract Labour (R&A) Act -Registration'
  | 'Contract Labour (R&A) Act -Labour Licence'
  | 'EPF & MP Act'
  | 'ESI Act -ESI Contribution'
  | 'ESI Act -ESI Cards'
  | 'Min Wage Act- Minimum Wages'
  | 'Min Wage Act- Notice for display'
  | 'Min Wage Act - Returns'
  | 'Payment of Wages Act'
  | 'Payment of Bonus Act'
  | 'Payment of Gratuity Act'
  | 'Maternity Benefits Act'
  | 'Employment Exchanges Act'
  | 'Equal Remuneration Act'
  | 'Employees Compensation Act';

export type DocumentType =
  | 'Trade License'
  | 'Copy of updated CLRA Registration copy'
  | 'Form V (Certificate) issued or not?'
  | 'Notice of commencement/completion of Contract Work by PE'
  | 'Register of Contractors to be maintained?'
  | 'Annual Return by PE / Self certification'
  | 'PF challan for the previous month'
  | 'Copy of ECR reflecting PF contribution of employees deputed at client\'s site'
  | 'ESI challan for the previous month OR Token of payment made to SBI of current month'
  | 'Copy of Monthly Contribution Record - Monthly electronic contribution statement';

export interface AuditFilters {
  companyName?: string;
  state: string;
  actType: string;
  actRules: string;
  document?: string;
  complianceCode?: string;
  frequency?: string;
  penalProvision?: string;
}

export interface AuditRecord {
  id: string;
  companyName: string;
  state: string;
  act: ActType;
  document: DocumentType;
  complianceCode: string;
  frequency: string;
  penalProvision: string;
  status: 'Compliant' | 'Non-Compliant' | 'Pending';
  lastUpdated: string;
}