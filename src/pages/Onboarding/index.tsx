import React, { useState } from 'react';
import { OnboardingSteps } from './components/OnboardingSteps';
import { ActSelection } from './components/ActSelection';
import { ClientDetails } from './components/ClientDetails';
import { ActSpecificForms } from './components/ActSpecificForms';
import { OnboardingComplete } from './components/OnboardingComplete';
import { ProgressBar } from './components/ProgressBar';
import type { OnboardingState, SelectedAct } from './types';

export const OnboardingPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [onboardingData, setOnboardingData] = useState<OnboardingState>({
    selectedActs: [],
    clientDetails: {
      establishmentName: '',
      establishmentContactNo: '',
      establishmentEmail: '',
      establishmentAddress: '',
      establishmentPinCode: '',
      establishmentState: '',
      establishmentDistrict: '',
      establishmentArea: '',
      establishmentLocation: '',
      employerName: '',
      employerFatherName: '',
      employerContactNo: '',
      employerEmail: '',
      employerIdProof: '',
      employerDOB: '',
      employerDesignation: '',
      employerGender: '',
      employerAddress: '',
      employerPinCode: '',
      employerState: '',
      employerDistrict: '',
      employerArea: '',
      employerLocation: '',
      pocName: '',
      pocFatherName: '',
      pocContactNo: '',
      pocEmail: '',
      pocAddress: '',
      pocPinCode: '',
      pocState: '',
      pocDistrict: '',
      pocArea: '',
      pocLocation: '',
      hasAuthorizedSignatory: '',
      authSignatoryName: '',
      authSignatoryFatherName: '',
      authSignatoryContactNo: '',
      authSignatoryEmail: '',
      authSignatoryAddress: '',
      authSignatoryPinCode: '',
      authSignatoryState: '',
      authSignatoryDistrict: '',
      authSignatoryArea: '',
      authSignatoryLocation: '',
      authSignatoryGender: '',
      authSignatoryEPF: false,
      authSignatoryESI: false,
      authSignatoryOtherActs: false,
      workingHours: '',
      intervalTime: '',
      weeklyOffs: [],
      weeklyHalfDays: [],
      publicHolidays: '',
      cinNumber: '',
      panNumber: '',
      gstNumber: '',
      tanNumber: '',
    },
    actSpecificData: {},
  });

  const totalSteps = 4;

  const handleActSelection = (acts: SelectedAct[]) => {
    setOnboardingData(prev => ({
      ...prev,
      selectedActs: acts
    }));
  };

  const handleClientDetailsSubmit = (details: any) => {
    setOnboardingData(prev => ({
      ...prev,
      clientDetails: details
    }));
    setCurrentStep(3);
  };

  const handleActSpecificSubmit = (actData: any) => {
    setOnboardingData(prev => ({
      ...prev,
      actSpecificData: actData
    }));
    setCurrentStep(4);
  };

  const handleNext = () => {
    if (currentStep === 1 && onboardingData.selectedActs.length > 0) {
      setCurrentStep(2);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <ActSelection
            selectedActs={onboardingData.selectedActs}
            onActSelection={handleActSelection}
            onNext={handleNext}
          />
        );
      case 2:
        return (
          <ClientDetails
            initialData={onboardingData.clientDetails}
            onSubmit={handleClientDetailsSubmit}
            onBack={handleBack}
          />
        );
      case 3:
        return (
          <ActSpecificForms
            selectedActs={onboardingData.selectedActs}
            clientDetails={onboardingData.clientDetails}
            onSubmit={handleActSpecificSubmit}
            onBack={handleBack}
          />
        );
      case 4:
        return (
          <OnboardingComplete
            onboardingData={onboardingData}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#c3e0e5]/30 via-white to-[#c3e0e5]/20">
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-[#274472] to-[#41729f] bg-clip-text text-transparent mb-4">
              Client Onboarding
            </h1>
            <p className="text-[#5885af] text-base sm:text-lg">
              Let's get your compliance setup started
            </p>
          </div>

          {/* Progress Bar */}
          <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />

          {/* Step Indicator */}
          <OnboardingSteps currentStep={currentStep} />

          {/* Main Content */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-[#c3e0e5]/30 shadow-xl">
            {renderCurrentStep()}
          </div>
        </div>
      </div>
    </div>
  );
};