import React from 'react';
import { CheckCircle, Download, Home, FileText, Building, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { OnboardingState } from '../types';

interface OnboardingCompleteProps {
  onboardingData: OnboardingState;
}

export const OnboardingComplete: React.FC<OnboardingCompleteProps> = ({
  onboardingData
}) => {
  const navigate = useNavigate();

  const handleGoToDashboard = () => {
    navigate('/dashboard');
  };

  const handleDownloadSummary = () => {
    // Generate and download onboarding summary
    const summary = {
      clientDetails: onboardingData.clientDetails,
      selectedActs: onboardingData.selectedActs,
      actSpecificData: onboardingData.actSpecificData,
      completedAt: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(summary, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${onboardingData.clientDetails.companyName}_onboarding_summary.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="text-center space-y-6 sm:space-y-8">
      {/* Success Icon */}
      <div className="flex justify-center">
        <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-r from-[#41729f] to-[#274472] rounded-full flex items-center justify-center shadow-xl">
          <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
        </div>
      </div>

      {/* Success Message */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#274472] mb-4">
          Onboarding Complete!
        </h2>
        <p className="text-[#5885af] text-base sm:text-lg">
          Welcome to ComplianceHub, {onboardingData.clientDetails.establishmentName || onboardingData.clientDetails.companyName}
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-6 sm:mt-8">
        <div className="bg-[#c3e0e5]/20 rounded-xl p-4 sm:p-6 border border-[#c3e0e5]/30">
          <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-[#41729f]/20 rounded-xl mx-auto mb-3 sm:mb-4">
            <Building className="w-5 h-5 sm:w-6 sm:h-6 text-[#274472]" />
          </div>
          <h3 className="font-semibold text-[#274472] mb-2 text-sm sm:text-base">Company Setup</h3>
          <p className="text-xs sm:text-sm text-[#5885af]">
            {onboardingData.clientDetails.establishmentName || onboardingData.clientDetails.companyName} profile created
          </p>
        </div>

        <div className="bg-[#c3e0e5]/20 rounded-xl p-6 border border-[#c3e0e5]/30">
          <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-[#41729f]/20 rounded-xl mx-auto mb-3 sm:mb-4">
            <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-[#274472]" />
          </div>
          <h3 className="font-semibold text-[#274472] mb-2 text-sm sm:text-base">Acts Configured</h3>
          <p className="text-xs sm:text-sm text-[#5885af]">
            {onboardingData.selectedActs.length} compliance act{onboardingData.selectedActs.length > 1 ? 's' : ''} setup
          </p>
        </div>

        <div className="bg-[#c3e0e5]/20 rounded-xl p-6 border border-[#c3e0e5]/30">
          <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-[#41729f]/20 rounded-xl mx-auto mb-3 sm:mb-4">
            <User className="w-5 h-5 sm:w-6 sm:h-6 text-[#274472]" />
          </div>
          <h3 className="font-semibold text-[#274472] mb-2 text-sm sm:text-base">Ready to Use</h3>
          <p className="text-xs sm:text-sm text-[#5885af]">
            Your compliance dashboard is ready
          </p>
        </div>
      </div>

      {/* Selected Acts Summary */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-[#c3e0e5]/30">
        <h3 className="text-base sm:text-lg font-semibold text-[#274472] mb-3 sm:mb-4">Configured Acts</h3>
        <div className="space-y-3">
          {onboardingData.selectedActs.map((act) => (
            <div key={act.id} className="flex items-center justify-between p-2 sm:p-3 bg-[#c3e0e5]/20 rounded-lg">
              <span className="font-medium text-[#274472] text-sm sm:text-base truncate pr-2">{act.name}</span>
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#41729f] flex-shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pt-4 sm:pt-6">
        <button
          onClick={handleDownloadSummary}
          className="flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 border-2 border-[#c3e0e5] text-[#5885af] rounded-xl hover:bg-[#c3e0e5]/20 transition-all duration-200 text-sm sm:text-base order-2 sm:order-1"
        >
          <Download className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
          Download Summary
        </button>
        
        <button
          onClick={handleGoToDashboard}
          className="flex items-center justify-center px-6 sm:px-8 py-2 sm:py-3 bg-gradient-to-r from-[#41729f] to-[#274472] text-white rounded-xl font-semibold hover:scale-105 transition-all duration-200 shadow-lg text-sm sm:text-base order-1 sm:order-2"
        >
          <Home className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
          Go to Dashboard
        </button>
      </div>

      {/* Next Steps */}
      <div className="bg-blue-50 rounded-xl p-4 sm:p-6 border border-blue-200">
        <h3 className="text-base sm:text-lg font-semibold text-blue-900 mb-3">What's Next?</h3>
        <div className="text-left space-y-2 text-xs sm:text-sm text-blue-800">
          <p>• Upload required documents for each act</p>
          <p>• Set up compliance calendar and deadlines</p>
          <p>• Configure notification preferences</p>
          <p>• Review and submit initial compliance reports</p>
        </div>
      </div>
    </div>
  );
};