import React, { useState } from 'react';
import { ArrowRight, Building, User, FileText, Calendar, Clock, CheckSquare, Square } from 'lucide-react';
import type { ShopEstablishmentData, ClientDetails } from '../../types';

interface ShopEstablishmentFormProps {
  initialData?: ShopEstablishmentData;
  clientDetails: ClientDetails;
  onSubmit: (data: ShopEstablishmentData) => void;
}

export const ShopEstablishmentForm: React.FC<ShopEstablishmentFormProps> = ({
  initialData,
  clientDetails,
  onSubmit
}) => {
  const [formData, setFormData] = useState<ShopEstablishmentData>(initialData || {
    shopName: clientDetails.establishmentName || clientDetails.companyName || '',
    shopAddress: clientDetails.establishmentAddress || clientDetails.address || '',
    ownerName: clientDetails.employerName || clientDetails.contactPerson || '',
    ownerAddress: clientDetails.employerAddress || clientDetails.address || '',
    businessType: '',
    registrationNumber: '',
    registrationDate: '',
    renewalDate: '',
    workingHours: '8',
    weeklyOffDay: 'Sunday',
    numberOfEmployees: clientDetails.numberOfEmployees,
    femaleEmployees: '',
    maleEmployees: '',
    overtimeAllowed: false,
    nightShiftAllowed: false,
    holidayWorking: false,
  });

  const handleInputChange = (field: keyof ShopEstablishmentData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const workConditions = [
    { key: 'overtimeAllowed', label: 'Overtime Allowed' },
    { key: 'nightShiftAllowed', label: 'Night Shift Allowed' },
    { key: 'holidayWorking', label: 'Holiday Working Allowed' },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {/* Shop Details */}
        <div className="sm:col-span-2">
          <h3 className="text-base sm:text-lg font-semibold text-[#274472] mb-3 sm:mb-4 flex items-center">
            <Building className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
            Shop/Establishment Details
          </h3>
        </div>

        <div>
          <label className="block text-xs sm:text-sm font-medium text-[#274472] mb-2">
            Shop/Establishment Name *
          </label>
          <input
            type="text"
            value={formData.shopName}
            onChange={(e) => handleInputChange('shopName', e.target.value)}
            className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472] text-sm sm:text-base"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Business Type *
          </label>
          <select
            value={formData.businessType}
            onChange={(e) => handleInputChange('businessType', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          >
            <option value="">Select Business Type</option>
            <option value="Retail Shop">Retail Shop</option>
            <option value="Commercial Establishment">Commercial Establishment</option>
            <option value="Office">Office</option>
            <option value="Restaurant">Restaurant</option>
            <option value="Hotel">Hotel</option>
            <option value="Cinema">Cinema</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Registration Number *
          </label>
          <input
            type="text"
            value={formData.registrationNumber}
            onChange={(e) => handleInputChange('registrationNumber', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Registration Date *
          </label>
          <input
            type="date"
            value={formData.registrationDate}
            onChange={(e) => handleInputChange('registrationDate', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Renewal Date
          </label>
          <input
            type="date"
            value={formData.renewalDate}
            onChange={(e) => handleInputChange('renewalDate', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Weekly Off Day
          </label>
          <select
            value={formData.weeklyOffDay}
            onChange={(e) => handleInputChange('weeklyOffDay', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
          >
            <option value="Sunday">Sunday</option>
            <option value="Monday">Monday</option>
            <option value="Tuesday">Tuesday</option>
            <option value="Wednesday">Wednesday</option>
            <option value="Thursday">Thursday</option>
            <option value="Friday">Friday</option>
            <option value="Saturday">Saturday</option>
          </select>
        </div>

        {/* Employee Details */}
        <div className="md:col-span-2">
          <h3 className="text-lg font-semibold text-[#274472] mb-4 flex items-center">
            <User className="w-5 h-5 mr-2" />
            Employee Information
          </h3>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Total Number of Employees *
          </label>
          <input
            type="number"
            value={formData.numberOfEmployees}
            onChange={(e) => handleInputChange('numberOfEmployees', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Working Hours per Day *
          </label>
          <input
            type="number"
            value={formData.workingHours}
            onChange={(e) => handleInputChange('workingHours', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Male Employees
          </label>
          <input
            type="number"
            value={formData.maleEmployees}
            onChange={(e) => handleInputChange('maleEmployees', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Female Employees
          </label>
          <input
            type="number"
            value={formData.femaleEmployees}
            onChange={(e) => handleInputChange('femaleEmployees', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
          />
        </div>

        {/* Work Conditions */}
        <div className="sm:col-span-2">
          <h3 className="text-base sm:text-lg font-semibold text-[#274472] mb-3 sm:mb-4">
            Work Conditions
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {workConditions.map((condition) => (
              <div key={condition.key} className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => handleInputChange(condition.key as keyof ShopEstablishmentData, !formData[condition.key as keyof ShopEstablishmentData])}
                  className="flex items-center space-x-2 text-[#274472] hover:text-[#41729f] transition-colors"
                >
                  {formData[condition.key as keyof ShopEstablishmentData] ? (
                    <CheckSquare className="w-4 h-4 sm:w-5 sm:h-5 text-[#41729f]" />
                  ) : (
                    <Square className="w-4 h-4 sm:w-5 sm:h-5" />
                  )}
                  <span className="text-xs sm:text-sm font-medium">{condition.label}</span>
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