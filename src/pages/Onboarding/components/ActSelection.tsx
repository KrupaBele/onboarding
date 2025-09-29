import React, { useState } from 'react';
import { ChevronDown, CheckSquare, Square, ArrowRight, Scale, Building, Factory } from 'lucide-react';
import type { SelectedAct } from '../types';

const availableActs: SelectedAct[] = [
  {
    id: 'clra',
    name: 'CLRA (Contract Labour Regulation & Abolition Act)',
    description: 'For establishments employing contract labour'
  },
  {
    id: 'shop_establishment',
    name: 'Shop and Establishment Act',
    description: 'For shops, commercial establishments, and offices'
  },
  {
    id: 'factory_act',
    name: 'Factory Act',
    description: 'For manufacturing establishments and factories'
  }
];

interface ActSelectionProps {
  selectedActs: SelectedAct[];
  onActSelection: (acts: SelectedAct[]) => void;
  onNext: () => void;
}

export const ActSelection: React.FC<ActSelectionProps> = ({
  selectedActs,
  onActSelection,
  onNext
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleActToggle = (act: SelectedAct) => {
    const isSelected = selectedActs.some(selected => selected.id === act.id);
    
    if (isSelected) {
      onActSelection(selectedActs.filter(selected => selected.id !== act.id));
    } else {
      onActSelection([...selectedActs, act]);
    }
  };

  const getActIcon = (actId: string) => {
    switch (actId) {
      case 'clra':
        return <Scale className="w-6 h-6 text-[#274472]" />;
      case 'shop_establishment':
        return <Building className="w-6 h-6 text-[#274472]" />;
      case 'factory_act':
        return <Factory className="w-6 h-6 text-[#274472]" />;
      default:
        return <Scale className="w-6 h-6 text-[#274472]" />;
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="text-center">
        <h2 className="text-xl sm:text-2xl font-bold text-[#274472] mb-4">
          Select Applicable Acts
        </h2>
        <p className="text-[#5885af] text-sm sm:text-lg">
          Choose the compliance acts that apply to your business
        </p>
      </div>

      <div className="space-y-6">
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="w-full flex items-center justify-between p-3 sm:p-4 bg-white border-2 border-[#c3e0e5] rounded-xl hover:border-[#41729f] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#41729f]/20"
          >
            <div className="flex items-center space-x-3">
              <Scale className="w-5 h-5 sm:w-6 sm:h-6 text-[#274472]" />
              <span className="text-[#274472] font-medium text-sm sm:text-base">
                {selectedActs.length === 0 
                  ? 'Select Compliance Acts' 
                  : `${selectedActs.length} Act${selectedActs.length > 1 ? 's' : ''} Selected`
                }
              </span>
            </div>
            <ChevronDown className={`w-5 h-5 text-[#5885af] transition-transform duration-200 ${
              isDropdownOpen ? 'rotate-180' : ''
            }`} />
          </button>

          {isDropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-[#c3e0e5] rounded-xl shadow-xl z-10 overflow-hidden max-h-80 overflow-y-auto">
              {availableActs.map((act) => {
                const isSelected = selectedActs.some(selected => selected.id === act.id);
                
                return (
                  <button
                    key={act.id}
                    onClick={() => handleActToggle(act)}
                    className="w-full p-3 sm:p-4 text-left hover:bg-[#c3e0e5]/20 transition-colors border-b border-[#c3e0e5]/30 last:border-b-0"
                  >
                    <div className="flex items-start space-x-3 sm:space-x-4">
                      <div className="mt-1">
                        {isSelected ? (
                          <CheckSquare className="w-4 h-4 sm:w-5 sm:h-5 text-[#41729f]" />
                        ) : (
                          <Square className="w-4 h-4 sm:w-5 sm:h-5 text-[#5885af]" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 sm:space-x-3 mb-2">
                          {getActIcon(act.id)}
                          <h3 className="font-semibold text-[#274472] text-sm sm:text-base">{act.name}</h3>
                        </div>
                        <p className="text-xs sm:text-sm text-[#5885af]">{act.description}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Selected Acts Display */}
        {selectedActs.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-base sm:text-lg font-semibold text-[#274472]">Selected Acts:</h3>
            <div className="grid gap-4">
              {selectedActs.map((act) => (
                <div
                  key={act.id}
                  className="flex items-center justify-between p-3 sm:p-4 bg-[#c3e0e5]/20 rounded-xl border border-[#c3e0e5]/30"
                >
                  <div className="flex items-center space-x-3 sm:space-x-4 flex-1 min-w-0">
                    {getActIcon(act.id)}
                    <div className="min-w-0 flex-1">
                      <h4 className="font-medium text-[#274472] text-sm sm:text-base truncate">{act.name}</h4>
                      <p className="text-xs sm:text-sm text-[#5885af] hidden sm:block">{act.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleActToggle(act)}
                    className="text-red-500 hover:text-red-700 transition-colors ml-2 flex-shrink-0"
                  >
                    <Square className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Next Button */}
        <div className="flex justify-center sm:justify-end pt-6">
          <button
            onClick={onNext}
            disabled={selectedActs.length === 0}
            className="flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-[#41729f] to-[#274472] text-white rounded-xl font-semibold hover:scale-105 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 text-sm sm:text-base"
          >
            <span>Continue to Client Details</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
          </button>
        </div>
      </div>
    </div>
  );
};