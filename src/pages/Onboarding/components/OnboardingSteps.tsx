import React from 'react';
import { CheckCircle, Circle } from 'lucide-react';

interface OnboardingStepsProps {
  currentStep: number;
}

const steps = [
  { id: 1, title: 'Select Acts', description: 'Choose applicable compliance acts' },
  { id: 2, title: 'Client Details', description: 'Enter basic company information' },
  { id: 3, title: 'Act-Specific Info', description: 'Complete act-specific requirements' },
  { id: 4, title: 'Complete', description: 'Review and finalize setup' },
];

export const OnboardingSteps: React.FC<OnboardingStepsProps> = ({ currentStep }) => {
  return (
    <div className="mb-6 sm:mb-8">
      {/* Desktop/Tablet View */}
      <div className="hidden sm:flex items-center justify-between">
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <div className="flex flex-col items-center">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                currentStep > step.id 
                  ? 'bg-[#41729f] border-[#41729f] text-white' 
                  : currentStep === step.id
                  ? 'bg-white border-[#41729f] text-[#41729f]'
                  : 'bg-white border-[#c3e0e5] text-[#5885af]'
              }`}>
                {currentStep > step.id ? (
                  <CheckCircle className="w-6 h-6" />
                ) : (
                  <span className="text-sm font-semibold">{step.id}</span>
                )}
              </div>
              <div className="mt-3 text-center">
                <div className={`text-sm font-medium ${
                  currentStep >= step.id ? 'text-[#274472]' : 'text-[#5885af]'
                }`}>
                  {step.title}
                </div>
                <div className="text-xs text-[#5885af] mt-1">
                  {step.description}
                </div>
              </div>
            </div>
            {index < steps.length - 1 && (
              <div className={`flex-1 h-0.5 mx-4 transition-all duration-300 ${
                currentStep > step.id ? 'bg-[#41729f]' : 'bg-[#c3e0e5]'
              }`} />
            )}
          </React.Fragment>
        ))}
      </div>
      
      {/* Mobile View */}
      <div className="sm:hidden">
        <div className="flex items-center justify-center space-x-2 mb-4">
          {steps.map((step) => (
            <div
              key={step.id}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentStep > step.id 
                  ? 'bg-[#41729f]' 
                  : currentStep === step.id
                  ? 'bg-[#274472]'
                  : 'bg-[#c3e0e5]'
              }`}
            />
          ))}
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-[#274472]">
            {steps[currentStep - 1]?.title}
          </div>
          <div className="text-sm text-[#5885af] mt-1">
            {steps[currentStep - 1]?.description}
          </div>
        </div>
      </div>
    </div>
  );
};