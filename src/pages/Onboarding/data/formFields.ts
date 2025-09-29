export const clraFormFields = [
  {
    section: 'Principal Employer Details',
    fields: [
      { key: 'principalEmployerName', label: 'Principal Employer Name', type: 'text', required: true },
      { key: 'principalEmployerAddress', label: 'Principal Employer Address', type: 'textarea', required: true },
    ]
  },
  {
    section: 'Contractor Details',
    fields: [
      { key: 'contractorName', label: 'Contractor Name', type: 'text', required: true },
      { key: 'contractorAddress', label: 'Contractor Address', type: 'textarea', required: true },
      { key: 'contractorLicenseNumber', label: 'Contractor License Number', type: 'text', required: true },
    ]
  },
  {
    section: 'Work Order Details',
    fields: [
      { key: 'workOrderNumber', label: 'Work Order Number', type: 'text', required: true },
      { key: 'workOrderDate', label: 'Work Order Date', type: 'date', required: true },
      { key: 'contractPeriod', label: 'Contract Period', type: 'text', required: true },
      { key: 'natureOfWork', label: 'Nature of Work', type: 'textarea', required: true },
    ]
  },
  {
    section: 'Employment Details',
    fields: [
      { key: 'maxWorkersEmployed', label: 'Maximum Workers Employed', type: 'number', required: true },
      { key: 'wageRate', label: 'Wage Rate (per day)', type: 'number', required: true },
      { key: 'workingHours', label: 'Working Hours per Day', type: 'number', required: true },
      { key: 'overtimeRate', label: 'Overtime Rate (per hour)', type: 'number', required: false },
      { key: 'restDay', label: 'Rest Day', type: 'select', options: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], required: true },
    ]
  }
];

export const shopEstablishmentFormFields = [
  {
    section: 'Shop/Establishment Details',
    fields: [
      { key: 'shopName', label: 'Shop/Establishment Name', type: 'text', required: true },
      { key: 'shopAddress', label: 'Shop Address', type: 'textarea', required: true },
      { key: 'businessType', label: 'Business Type', type: 'select', options: ['Retail Shop', 'Commercial Establishment', 'Office', 'Restaurant', 'Hotel', 'Cinema', 'Other'], required: true },
    ]
  },
  {
    section: 'Registration Details',
    fields: [
      { key: 'registrationNumber', label: 'Registration Number', type: 'text', required: true },
      { key: 'registrationDate', label: 'Registration Date', type: 'date', required: true },
      { key: 'renewalDate', label: 'Renewal Date', type: 'date', required: false },
    ]
  },
  {
    section: 'Employment Details',
    fields: [
      { key: 'numberOfEmployees', label: 'Total Number of Employees', type: 'number', required: true },
      { key: 'maleEmployees', label: 'Male Employees', type: 'number', required: false },
      { key: 'femaleEmployees', label: 'Female Employees', type: 'number', required: false },
      { key: 'workingHours', label: 'Working Hours per Day', type: 'number', required: true },
      { key: 'weeklyOffDay', label: 'Weekly Off Day', type: 'select', options: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], required: true },
    ]
  }
];

export const factoryActFormFields = [
  {
    section: 'Factory Details',
    fields: [
      { key: 'factoryName', label: 'Factory Name', type: 'text', required: true },
      { key: 'factoryAddress', label: 'Factory Address', type: 'textarea', required: true },
      { key: 'factoryLicenseNumber', label: 'Factory License Number', type: 'text', required: true },
    ]
  },
  {
    section: 'Occupier & Manager Details',
    fields: [
      { key: 'occupierName', label: 'Occupier Name', type: 'text', required: true },
      { key: 'occupierAddress', label: 'Occupier Address', type: 'textarea', required: true },
      { key: 'managerName', label: 'Manager Name', type: 'text', required: true },
      { key: 'managerQualifications', label: 'Manager Qualifications', type: 'text', required: true },
    ]
  },
  {
    section: 'Manufacturing Details',
    fields: [
      { key: 'manufacturingProcess', label: 'Manufacturing Process', type: 'textarea', required: true },
      { key: 'installedCapacity', label: 'Installed Capacity', type: 'text', required: true },
      { key: 'powerUsed', label: 'Power Used (HP)', type: 'number', required: true },
      { key: 'numberOfWorkers', label: 'Number of Workers', type: 'number', required: true },
      { key: 'workingHours', label: 'Working Hours per Day', type: 'number', required: true },
      { key: 'shifts', label: 'Number of Shifts', type: 'select', options: ['1', '2', '3'], required: true },
    ]
  },
  {
    section: 'Safety & Welfare',
    fields: [
      { key: 'safetyOfficer', label: 'Safety Officer Name', type: 'text', required: false },
      { key: 'welfareOfficer', label: 'Welfare Officer Name', type: 'text', required: false },
    ]
  }
];