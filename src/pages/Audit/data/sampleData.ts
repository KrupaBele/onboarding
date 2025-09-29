import type { AuditRecord } from '../types';

export const sampleCompanies = [
  { id: 'ABC001', name: 'ABC Manufacturing Ltd', state: 'Maharashtra', type: 'factory' },
  { id: 'XYZ002', name: 'XYZ Technologies Pvt Ltd', state: 'Karnataka', type: 'se' },
  { id: 'PQR003', name: 'PQR Industries', state: 'Gujarat', type: 'clra' },
];

export const complianceData = [
  {
    act: 'Municipal Corporation',
    document: 'Trade License',
    section: 'Section 111',
    frequency: 'One time',
    penalProvision: ''
  },
  {
    act: 'Contract Labour (R&A) Act -Registration',
    document: 'Copy of updated CLRA Registration copy',
    section: 'Section 7',
    frequency: 'One time',
    penalProvision: 'Whoever contravenes any provision of this Act or any rules made thereunder prohibiting, restricting or regulating the employment of contract labor, or contravenes any condition of a license granted under this Act, shall be punishable with imprisonment for a term which may extend to three months, or with fine which may extend to one thousand rupees, or with both, and in the case of a continuing contravention with an additional fine which may extend to one hundred rupees for every day during which such contravention continues after conviction for the first such contravention (CLRA)'
  },
  {
    act: 'Contract Labour (R&A) Act -Registration',
    document: 'Form V (Certificate) issued or not?',
    section: 'Rule 21 (2)',
    frequency: 'One time',
    penalProvision: 'If any person contravenes any of the provisions of this Act or any rules made thereunder for which no other penalty is elsewhere provided, he shall be punishable with imprisonment for a term which may extend to three months, or with fine which may extend to one thousand rupees, or with both (CLRA)'
  },
  {
    act: 'Contract Labour (R&A) Act -Registration',
    document: 'Notice of commencement/completion of Contract Work by PE',
    section: 'Rule 81 (3)',
    frequency: 'One time',
    penalProvision: ''
  },
  {
    act: 'Contract Labour (R&A) Act -Labour Licence',
    document: 'Register of Contractors to be maintained?',
    section: 'Rule 74',
    frequency: 'As and when',
    penalProvision: ''
  },
  {
    act: 'Contract Labour (R&A) Act -Labour Licence',
    document: 'Annual Return by PE / Self certification',
    section: 'Rule 82 (2)',
    frequency: 'Annual',
    penalProvision: ''
  },
  {
    act: 'EPF & MP Act',
    document: 'PF challan for the previous month',
    section: 'Section 6',
    frequency: 'Monthly',
    penalProvision: 'For non payment, false statement and false representation: Imprisonment which may extend to one year or with fine of five thousand rupees, or with both'
  },
  {
    act: 'EPF & MP Act',
    document: 'Copy of ECR reflecting PF contribution of employees deputed at client\'s site',
    section: 'Section 6',
    frequency: 'Monthly',
    penalProvision: ''
  },
  {
    act: 'ESI Act -ESI Contribution',
    document: 'ESI challan for the previous month OR Token of payment made to SBI of current month',
    section: 'Section 6',
    frequency: 'Monthly',
    penalProvision: 'Fail to pay any contribution or deduct from employee wages: Imprisonment which may extend to three years but which shall not be less than one year, in case of failure to make payment after deduction and shall be liable for ten thousand rupees'
  },
  {
    act: 'ESI Act -ESI Contribution',
    document: 'Copy of Employee Contribution Record - Monthly electronic contribution statement',
    section: 'Section 26',
    frequency: 'Monthly',
    penalProvision: ''
  },
  {
    act: 'ESI Act -ESI Cards',
    document: 'Copy of ESI cards for employees',
    section: 'Reg 17',
    frequency: 'As and when',
    penalProvision: ''
  },
  {
    act: 'Min Wage Act- Minimum Wages',
    document: 'Minimum Wages to be paid to all the Employees',
    section: 'Section 12',
    frequency: 'Monthly',
    penalProvision: 'Penalties for certain offences.- Any employer who-- (a) pays to any employee less than the minimum rates of wages fixed for that employee\'s class of work, or less than the amount due to him under the provisions of this Act, or (b) contravenes any rule or order made under section 13, shall be punishable with imprisonment for a term which may extend to six months, or with fine which may extend to five hundred rupees, or with both (MWA)'
  }
];

export const sampleAuditRecords: AuditRecord[] = [
  {
    id: '1',
    companyName: 'ABC Manufacturing Ltd',
    state: 'Maharashtra',
    act: 'EPF & MP Act',
    document: 'PF challan for the previous month',
    status: 'compliant',
    lastUpdated: '2024-01-15',
    nextDueDate: '2024-02-15',
    assignedTo: 'John Doe'
  },
  {
    id: '2',
    companyName: 'XYZ Technologies Pvt Ltd',
    state: 'Karnataka',
    act: 'ESI Act -ESI Contribution',
    document: 'ESI challan for the previous month',
    status: 'pending',
    lastUpdated: '2024-01-10',
    nextDueDate: '2024-02-10',
    assignedTo: 'Jane Smith'
  },
  {
    id: '3',
    companyName: 'PQR Industries',
    state: 'Gujarat',
    act: 'Min Wage Act- Minimum Wages',
    document: 'Minimum Wages to be paid to all the Employees',
    status: 'non-compliant',
    lastUpdated: '2024-01-05',
    nextDueDate: '2024-02-05',
    assignedTo: 'Mike Johnson'
  }
];