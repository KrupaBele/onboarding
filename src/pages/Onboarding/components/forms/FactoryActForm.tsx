import React, { useState } from 'react';
import { ArrowRight, Building, User, FileText, Zap, Shield, CheckSquare, Square } from 'lucide-react';
import type { FactoryActData, ClientDetails } from '../../types';

interface FactoryActFormProps {
  initialData?: FactoryActData;
  clientDetails: ClientDetails;
  onSubmit: (data: FactoryActData) => void;
}

export const FactoryActForm: React.FC<FactoryActFormProps> = ({
  initialData,
  clientDetails,
  onSubmit
}) => {
  const [formData, setFormData] = useState<FactoryActData>(initialData || {
    factoryName: clientDetails.establishmentName || clientDetails.companyName || '',
    factoryAddress: clientDetails.establishmentAddress || clientDetails.address || '',
    occupierName: clientDetails.employerName || clientDetails.contactPerson || '',
    occupierAddress: clientDetails.employerAddress || clientDetails.address || '',
    managerName: '',
    managerQualifications: '',
    factoryLicenseNumber: '',
    manufacturingProcess: '',
    installedCapacity: '',
    powerUsed: '',
    numberOfWorkers: clientDetails.numberOfEmployees,
    workingHours: '8',
    shifts: '1',
    hazardousProcess: false,
    safetyOfficer: '',
    welfareOfficer: '',
    medicalFacilities: false,
    canteenFacility: false,
    creche: false,
  });

  const handleInputChange = (field: keyof FactoryActData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const facilities = [
    { key: 'medicalFacilities', label: 'Medical Facilities' },
    { key: 'canteenFacility', label: 'Canteen Facility' },
    { key: 'creche', label: 'Creche (if 30+ women employed)' },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {/* Factory Details */}
        <div className="sm:col-span-2">
          <h3 className="text-base sm:text-lg font-semibold text-[#274472] mb-3 sm:mb-4 flex items-center">
            <Building className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
            Factory Details
          </h3>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Factory Name *
          </label>
          <input
            type="text"
            value={formData.factoryName}
            onChange={(e) => handleInputChange('factoryName', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Factory License Number *
          </label>
          <input
            type="text"
            value={formData.factoryLicenseNumber}
            onChange={(e) => handleInputChange('factoryLicenseNumber', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Factory Address *
          </label>
          <textarea
            value={formData.factoryAddress}
            onChange={(e) => handleInputChange('factoryAddress', e.target.value)}
            rows={3}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          />
        </div>

        {/* Occupier Details */}
        <div className="md:col-span-2">
          <h3 className="text-lg font-semibold text-[#274472] mb-4 flex items-center">
            <User className="w-5 h-5 mr-2" />
            Occupier & Manager Details
          </h3>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Occupier Name *
          </label>
          <input
            type="text"
            value={formData.occupierName}
            onChange={(e) => handleInputChange('occupierName', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Manager Name *
          </label>
          <input
            type="text"
            value={formData.managerName}
            onChange={(e) => handleInputChange('managerName', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Manager Qualifications *
          </label>
          <input
            type="text"
            value={formData.managerQualifications}
            onChange={(e) => handleInputChange('managerQualifications', e.target.value)}
            placeholder="Educational and technical qualifications"
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          />
        </div>

        {/* Manufacturing Details */}
        <div className="md:col-span-2">
          <h3 className="text-lg font-semibold text-[#274472] mb-4 flex items-center">
            <Zap className="w-5 h-5 mr-2" />
            Manufacturing Details
          </h3>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Manufacturing Process *
          </label>
          <textarea
            value={formData.manufacturingProcess}
            onChange={(e) => handleInputChange('manufacturingProcess', e.target.value)}
            rows={3}
            placeholder="Describe the manufacturing process"
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Installed Capacity *
          </label>
          <input
            type="text"
            value={formData.installedCapacity}
            onChange={(e) => handleInputChange('installedCapacity', e.target.value)}
            placeholder="e.g., 1000 units per day"
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Power Used (HP) *
          </label>
          <input
            type="number"
            value={formData.powerUsed}
            onChange={(e) => handleInputChange('powerUsed', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Number of Workers *
          </label>
          <input
            type="number"
            value={formData.numberOfWorkers}
            onChange={(e) => handleInputChange('numberOfWorkers', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Number of Shifts *
          </label>
          <select
            value={formData.shifts}
            onChange={(e) => handleInputChange('shifts', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          >
            <option value="1">Single Shift</option>
            <option value="2">Double Shift</option>
            <option value="3">Triple Shift</option>
          </select>
        </div>

        {/* Safety Officers */}
        <div className="md:col-span-2">
          <h3 className="text-lg font-semibold text-[#274472] mb-4 flex items-center">
            <Shield className="w-5 h-5 mr-2" />
            Safety & Welfare Officers
          </h3>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Safety Officer Name
          </label>
          <input
            type="text"
            value={formData.safetyOfficer}
            onChange={(e) => handleInputChange('safetyOfficer', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Welfare Officer Name
          </label>
          <input
            type="text"
            value={formData.welfareOfficer}
            onChange={(e) => handleInputChange('welfareOfficer', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
          />
        </div>

        {/* Hazardous Process */}
        <div className="md:col-span-2">
          <div className="flex items-center space-x-3 p-4 bg-[#c3e0e5]/20 rounded-xl">
            <button
              type="button"
              onClick={() => handleInputChange('hazardousProcess', !formData.hazardousProcess)}
              className="flex items-center space-x-2 text-[#274472] hover:text-[#41729f] transition-colors"
            >
              {formData.hazardousProcess ? (
                <CheckSquare className="w-5 h-5 text-[#41729f]" />
              ) : (
                <Square className="w-5 h-5" />
              )}
              <span className="font-medium">Hazardous Manufacturing Process</span>
            </button>
          </div>
        </div>

        {/* Welfare Facilities */}
        <div className="sm:col-span-2">
          <h3 className="text-base sm:text-lg font-semibold text-[#274472] mb-3 sm:mb-4">
            Welfare Facilities
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {facilities.map((facility) => (
              <div key={facility.key} className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => handleInputChange(facility.key as keyof FactoryActData, !formData[facility.key as keyof FactoryActData])}
                  className="flex items-center space-x-2 text-[#274472] hover:text-[#41729f] transition-colors"
                >
                  {formData[facility.key as keyof FactoryActData] ? (
                    <CheckSquare className="w-4 h-4 sm:w-5 sm:h-5 text-[#41729f]" />
                  ) : (
                    <Square className="w-4 h-4 sm:w-5 sm:h-5" />
                  )}
                  <span className="text-xs sm:text-sm font-medium">{facility.label}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-center sm:justify-end pt-4 sm:pt-6">
        <button
          type="submit"
          className="flex items-center px-6 sm:px-8 py-2 sm:py-3 bg-gradient-to-r from-[#41729f] to-[#274472] text-white rounded-xl font-semibold hover:scale-105 transition-all duration-200 shadow-lg text-sm sm:text-base"
        >
          <span>Continue</span>
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
        </button>
      </div>
    </form>
  );
};