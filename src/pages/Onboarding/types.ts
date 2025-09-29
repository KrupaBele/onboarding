export interface SelectedAct {
  id: string;
  name: string;
  description: string;
}

export interface ClientDetails {
  // Section 1 - Establishment Details
  establishmentName?: string;
  establishmentContactNo?: string;
  establishmentEmail?: string;
  establishmentAddress?: string;
  establishmentPinCode?: string;
  establishmentState?: string;
  establishmentDistrict?: string;
  establishmentArea?: string;
  establishmentLocation?: string;

  // Section 2 - Employer Details
  employerName?: string;
  employerFatherName?: string;
  employerContactNo?: string;
  employerEmail?: string;
  employerIdProof?: string;
  employerDOB?: string;
  employerDesignation?: string;
  employerGender?: string;
  employerAddress?: string;
  employerPinCode?: string;
  employerState?: string;
  employerDistrict?: string;
  employerArea?: string;
  employerLocation?: string;

  // Section 3 - Client POC
  pocName?: string;
  pocFatherName?: string;
  pocContactNo?: string;
  pocEmail?: string;
  pocAddress?: string;
  pocPinCode?: string;
  pocState?: string;
  pocDistrict?: string;
  pocArea?: string;
  pocLocation?: string;

  // Section 4 - Authorized Signatory Option
  hasAuthorizedSignatory?: string;

  // Section 5 - Authorized Signatory Details
  authSignatoryName?: string;
  authSignatoryFatherName?: string;
  authSignatoryContactNo?: string;
  authSignatoryEmail?: string;
  authSignatoryAddress?: string;
  authSignatoryPinCode?: string;
  authSignatoryState?: string;
  authSignatoryDistrict?: string;
  authSignatoryArea?: string;
  authSignatoryLocation?: string;
  authSignatoryGender?: string;

  // Section 6 - Authorized Signatory For
  authSignatoryEPF?: boolean;
  authSignatoryESI?: boolean;
  authSignatoryOtherActs?: boolean;

  // Section 7 - Working Details
  workingHours?: string;
  intervalTime?: string;
  weeklyOffs?: string[];
  weeklyHalfDays?: string[];
  publicHolidays?: string;

  // Section 8 - Account Details
  cinNumber?: string;
  panNumber?: string;
  gstNumber?: string;
  tanNumber?: string;

  // Legacy fields for backward compatibility
  companyName?: string;
  address?: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  industryType?: string;
  establishmentType?: string;
  numberOfEmployees?: string;
  registrationDate?: string;
}

export interface CLRAData {
  principalEmployerName: string;
  principalEmployerAddress: string;
  contractorName: string;
  contractorAddress: string;
  contractorLicenseNumber: string;
  workOrderNumber: string;
  workOrderDate: string;
  contractPeriod: string;
  natureOfWork: string;
  maxWorkersEmployed: string;
  wageRate: string;
  workingHours: string;
  overtimeRate: string;
  restDay: string;
  canteenFacility: boolean;
  restRoomFacility: boolean;
  washingFacility: boolean;
  drinkingWaterFacility: boolean;
  firstAidFacility: boolean;
}

export interface ShopEstablishmentData {
  shopName: string;
  shopAddress: string;
  ownerName: string;
  ownerAddress: string;
  businessType: string;
  registrationNumber: string;
  registrationDate: string;
  renewalDate: string;
  workingHours: string;
  weeklyOffDay: string;
  numberOfEmployees: string;
  femaleEmployees: string;
  maleEmployees: string;
  overtimeAllowed: boolean;
  nightShiftAllowed: boolean;
  holidayWorking: boolean;
}

export interface FactoryActData {
  factoryName: string;
  factoryAddress: string;
  occupierName: string;
  occupierAddress: string;
  managerName: string;
  managerQualifications: string;
  factoryLicenseNumber: string;
  manufacturingProcess: string;
  installedCapacity: string;
  powerUsed: string;
  numberOfWorkers: string;
  workingHours: string;
  shifts: string;
  hazardousProcess: boolean;
  safetyOfficer: string;
  welfareOfficer: string;
  medicalFacilities: boolean;
  canteenFacility: boolean;
  creche: boolean;
}

export interface OnboardingState {
  selectedActs: SelectedAct[];
  clientDetails: ClientDetails;
  actSpecificData: {
    clra?: CLRAData;
    shopEstablishment?: ShopEstablishmentData;
    factoryAct?: FactoryActData;
  };
}