import React from 'react';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps }) => {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="mb-6 sm:mb-8">
      <div className="flex justify-between text-xs sm:text-sm text-[#5885af] mb-2">
        <span>Step {currentStep} of {totalSteps}</span>
        <span>{Math.round(progress)}% Complete</span>
      </div>
      <div className="w-full bg-[#c3e0e5]/30 rounded-full h-2 sm:h-3 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-[#41729f] to-[#274472] rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};