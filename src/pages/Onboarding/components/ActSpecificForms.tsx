import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CLRAForm } from './forms/CLRAForm';
import { ShopEstablishmentForm } from './forms/ShopEstablishmentForm';
import { FactoryActForm } from './forms/FactoryActForm';
import type { SelectedAct, ClientDetails, CLRAData, ShopEstablishmentData, FactoryActData } from '../types';

interface ActSpecificFormsProps {
  selectedActs: SelectedAct[];
  clientDetails: ClientDetails;
  onSubmit: (data: any) => void;
  onBack: () => void;
}

export const ActSpecificForms: React.FC<ActSpecificFormsProps> = ({
  selectedActs,
  clientDetails,
  onSubmit,
  onBack
}) => {
  const [currentActIndex, setCurrentActIndex] = useState(0);
  const [actData, setActData] = useState<{
    clra?: CLRAData;
    shopEstablishment?: ShopEstablishmentData;
    factoryAct?: FactoryActData;
  }>({});

  const currentAct = selectedActs[currentActIndex];
  const isLastAct = currentActIndex === selectedActs.length - 1;

  const handleFormSubmit = (data: any) => {
    const updatedActData = {
      ...actData,
      [currentAct.id]: data
    };
    setActData(updatedActData);

    if (isLastAct) {
      onSubmit(updatedActData);
    } else {
      setCurrentActIndex(currentActIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentActIndex > 0) {
      setCurrentActIndex(currentActIndex - 1);
    } else {
      onBack();
    }
  };

  const renderForm = () => {
    switch (currentAct.id) {
      case 'clra':
        return (
          <CLRAForm
            initialData={actData.clra}
            clientDetails={clientDetails}
            onSubmit={handleFormSubmit}
          />
        );
      case 'shop_establishment':
        return (
          <ShopEstablishmentForm
            initialData={actData.shopEstablishment}
            clientDetails={clientDetails}
            onSubmit={handleFormSubmit}
          />
        );
      case 'factory_act':
        return (
          <FactoryActForm
            initialData={actData.factoryAct}
            clientDetails={clientDetails}
            onSubmit={handleFormSubmit}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="text-center">
        <h2 className="text-xl sm:text-2xl font-bold text-[#274472] mb-4">
          {currentAct.name} Details
        </h2>
        <p className="text-[#5885af] text-sm sm:text-lg">
          Step {currentActIndex + 1} of {selectedActs.length} selected acts
        </p>
      </div>

      {/* Act Progress Indicator */}
      {selectedActs.length > 1 && (
        <div className="flex justify-center space-x-2 mb-4 sm:mb-6">
          {selectedActs.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index < currentActIndex 
                  ? 'bg-[#41729f]' 
                  : index === currentActIndex
                  ? 'bg-[#274472]'
                  : 'bg-[#c3e0e5]'
              }`}
            />
          ))}
        </div>
      )}

      {renderForm()}

      {/* Navigation */}
      <div className="flex flex-col sm:flex-row justify-between pt-6 space-y-3 sm:space-y-0">
        <button
          type="button"
          onClick={handlePrevious}
          className="flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 border-2 border-[#c3e0e5] text-[#5885af] rounded-xl hover:bg-[#c3e0e5]/20 transition-all duration-200 text-sm sm:text-base order-2 sm:order-1"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
          {currentActIndex === 0 ? 'Back to Client Details' : 'Previous Act'}
        </button>
      </div>
    </div>
  );
};