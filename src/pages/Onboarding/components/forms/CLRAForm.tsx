import React, { useState } from 'react';
import { ArrowRight, Building, User, FileText, Calendar, DollarSign, Clock, CheckSquare, Square } from 'lucide-react';
import type { CLRAData, ClientDetails } from '../../types';

interface CLRAFormProps {
  initialData?: CLRAData;
  clientDetails: ClientDetails;
  onSubmit: (data: CLRAData) => void;
}

export const CLRAForm: React.FC<CLRAFormProps> = ({
  initialData,
  clientDetails,
  onSubmit
}) => {
  const [formData, setFormData] = useState<CLRAData>(initialData || {
    principalEmployerName: clientDetails.establishmentName || clientDetails.companyName || '',
    principalEmployerAddress: clientDetails.establishmentAddress || clientDetails.address || '',
    contractorName: '',
    contractorAddress: '',
    contractorLicenseNumber: '',
    workOrderNumber: '',
    workOrderDate: '',
    contractPeriod: '',
    natureOfWork: '',
    maxWorkersEmployed: '',
    wageRate: '',
    workingHours: '8',
    overtimeRate: '',
    restDay: 'Sunday',
    canteenFacility: false,
    restRoomFacility: false,
    washingFacility: false,
    drinkingWaterFacility: false,
    firstAidFacility: false,
  });

  const handleInputChange = (field: keyof CLRAData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const facilitiesFields = [
    { key: 'canteenFacility', label: 'Canteen Facility' },
    { key: 'restRoomFacility', label: 'Rest Room Facility' },
    { key: 'washingFacility', label: 'Washing Facility' },
    { key: 'drinkingWaterFacility', label: 'Drinking Water Facility' },
    { key: 'firstAidFacility', label: 'First Aid Facility' },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {/* Principal Employer Details */}
        <div className="sm:col-span-2">
          <h3 className="text-base sm:text-lg font-semibold text-[#274472] mb-3 sm:mb-4 flex items-center">
            <Building className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
            Principal Employer Details
          </h3>
        </div>

        <div>
          <label className="block text-xs sm:text-sm font-medium text-[#274472] mb-2">
            Principal Employer Name *
          </label>
          <input
            type="text"
            value={formData.principalEmployerName}
            onChange={(e) => handleInputChange('principalEmployerName', e.target.value)}
            className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472] text-sm sm:text-base"
            required
          />
        </div>

        <div>
          <label className="block text-xs sm:text-sm font-medium text-[#274472] mb-2">
            Principal Employer Address *
          </label>
          <textarea
            value={formData.principalEmployerAddress}
            onChange={(e) => handleInputChange('principalEmployerAddress', e.target.value)}
            rows={3}
            className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472] text-sm sm:text-base"
            required
          />
        </div>

        {/* Contractor Details */}
        <div className="sm:col-span-2">
          <h3 className="text-base sm:text-lg font-semibold text-[#274472] mb-3 sm:mb-4 flex items-center">
            <User className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
            Contractor Details
          </h3>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Contractor Name *
          </label>
          <input
            type="text"
            value={formData.contractorName}
            onChange={(e) => handleInputChange('contractorName', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Contractor License Number *
          </label>
          <input
            type="text"
            value={formData.contractorLicenseNumber}
            onChange={(e) => handleInputChange('contractorLicenseNumber', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Work Order Number *
          </label>
          <input
            type="text"
            value={formData.workOrderNumber}
            onChange={(e) => handleInputChange('workOrderNumber', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Work Order Date *
          </label>
          <input
            type="date"
            value={formData.workOrderDate}
            onChange={(e) => handleInputChange('workOrderDate', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Contract Period *
          </label>
          <input
            type="text"
            value={formData.contractPeriod}
            onChange={(e) => handleInputChange('contractPeriod', e.target.value)}
            placeholder="e.g., 12 months"
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Maximum Workers Employed *
          </label>
          <input
            type="number"
            value={formData.maxWorkersEmployed}
            onChange={(e) => handleInputChange('maxWorkersEmployed', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Nature of Work *
          </label>
          <textarea
            value={formData.natureOfWork}
            onChange={(e) => handleInputChange('natureOfWork', e.target.value)}
            rows={3}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          />
        </div>

        {/* Work Conditions */}
        <div className="md:col-span-2">
          <h3 className="text-lg font-semibold text-[#274472] mb-4 flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            Work Conditions
          </h3>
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
            Rest Day
          </label>
          <select
            value={formData.restDay}
            onChange={(e) => handleInputChange('restDay', e.target.value)}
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

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Wage Rate (per day) *
          </label>
          <input
            type="number"
            value={formData.wageRate}
            onChange={(e) => handleInputChange('wageRate', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Overtime Rate (per hour)
          </label>
          <input
            type="number"
            value={formData.overtimeRate}
            onChange={(e) => handleInputChange('overtimeRate', e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
          />
        </div>

        {/* Facilities */}
        <div className="sm:col-span-2">
          <h3 className="text-base sm:text-lg font-semibold text-[#274472] mb-3 sm:mb-4">
            Welfare Facilities
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {facilitiesFields.map((facility) => (
              <div key={facility.key} className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => handleInputChange(facility.key as keyof CLRAData, !formData[facility.key as keyof CLRAData])}
                  className="flex items-center space-x-2 text-[#274472] hover:text-[#41729f] transition-colors"
                >
                  {formData[facility.key as keyof CLRAData] ? (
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