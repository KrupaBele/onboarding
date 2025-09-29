import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building,
  User,
  Mail,
  Phone,
  FileText,
  MapPin,
  Upload,
  Calendar,
  Users,
  Clock,
  CreditCard,
} from "lucide-react";
import type { ClientDetails as ClientDetailsType } from "../types";

interface ClientDetailsProps {
  initialData: ClientDetailsType;
  onSubmit: (data: ClientDetailsType) => void;
  onBack: () => void;
}

export const ClientDetails: React.FC<ClientDetailsProps> = ({
  initialData,
  onSubmit,
  onBack,
}) => {
  const [formData, setFormData] = useState<ClientDetailsType>(initialData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [currentSection, setCurrentSection] = useState(1);
  const totalSections = 8;

  const handleInputChange = (
    field: keyof ClientDetailsType,
    value: string | boolean
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  // const validateCurrentSection = () => {
  //   const newErrors: Record<string, string> = {};

  //   switch (currentSection) {
  //     case 1: // Establishment Details
  //       if (!formData.establishmentName?.trim()) newErrors.establishmentName = 'Establishment name is required';
  //       if (!formData.establishmentContactNo?.trim()) newErrors.establishmentContactNo = 'Contact number is required';
  //       if (!formData.establishmentEmail?.trim()) newErrors.establishmentEmail = 'Email is required';
  //       if (!formData.establishmentAddress?.trim()) newErrors.establishmentAddress = 'Address is required';
  //       if (!formData.establishmentPinCode?.trim()) newErrors.establishmentPinCode = 'Pin code is required';
  //       if (!formData.establishmentState?.trim()) newErrors.establishmentState = 'State is required';
  //       if (!formData.establishmentDistrict?.trim()) newErrors.establishmentDistrict = 'District is required';
  //       break;
  //     case 2: // Employer Details
  //       if (!formData.employerName?.trim()) newErrors.employerName = 'Employer name is required';
  //       if (!formData.employerContactNo?.trim()) newErrors.employerContactNo = 'Contact number is required';
  //       if (!formData.employerEmail?.trim()) newErrors.employerEmail = 'Email is required';
  //       break;
  //     case 3: // Client POC
  //       if (!formData.pocName?.trim()) newErrors.pocName = 'POC name is required';
  //       if (!formData.pocContactNo?.trim()) newErrors.pocContactNo = 'Contact number is required';
  //       if (!formData.pocEmail?.trim()) newErrors.pocEmail = 'Email is required';
  //       break;
  //     case 8: // Account Details
  //       if (!formData.panNumber?.trim()) newErrors.panNumber = 'PAN number is required';
  //       break;
  //   }

  //   setErrors(newErrors);
  //   return Object.keys(newErrors).length === 0;
  // };

  const handleNext = () => {
    // if (validateCurrentSection()) {
    if (currentSection < totalSections) {
      setCurrentSection(currentSection + 1);
    } else {
      onSubmit(formData);
      // }
    }
  };

  const handlePrevious = () => {
    if (currentSection > 1) {
      setCurrentSection(currentSection - 1);
    } else {
      onBack();
    }
  };

  const renderSection = () => {
    switch (currentSection) {
      case 1:
        return renderEstablishmentDetails();
      case 2:
        return renderEmployerDetails();
      case 3:
        return renderClientPOC();
      case 4:
        return renderAuthorizedSignatoryOption();
      case 5:
        return renderAuthorizedSignatoryDetails();
      case 6:
        return renderAuthorizedSignatoryFor();
      case 7:
        return renderWorkingDetails();
      case 8:
        return renderAccountDetails();
      default:
        return null;
    }
  };

  const renderEstablishmentDetails = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-4">
          <div className="p-3 bg-[#c3e0e5]/30 rounded-xl">
            <Building className="w-8 h-8 text-[#274472]" />
          </div>
        </div>
        <h3 className="text-xl font-bold text-[#274472]">
          Section 1 - Establishment Details
        </h3>
        <p className="text-[#5885af]">Enter your establishment information</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Name *
          </label>
          <input
            type="text"
            value={formData.establishmentName || ""}
            onChange={(e) =>
              handleInputChange("establishmentName", e.target.value)
            }
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter establishment name"
          />
          {errors.establishmentName && (
            <p className="mt-1 text-sm text-red-600">
              {errors.establishmentName}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Contact No *
          </label>
          <input
            type="tel"
            value={formData.establishmentContactNo || ""}
            onChange={(e) =>
              handleInputChange("establishmentContactNo", e.target.value)
            }
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter contact number"
          />
          {errors.establishmentContactNo && (
            <p className="mt-1 text-sm text-red-600">
              {errors.establishmentContactNo}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Email *
          </label>
          <input
            type="email"
            value={formData.establishmentEmail || ""}
            onChange={(e) =>
              handleInputChange("establishmentEmail", e.target.value)
            }
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter email address"
          />
          {errors.establishmentEmail && (
            <p className="mt-1 text-sm text-red-600">
              {errors.establishmentEmail}
            </p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Registered Office Address *
          </label>
          <textarea
            value={formData.establishmentAddress || ""}
            onChange={(e) =>
              handleInputChange("establishmentAddress", e.target.value)
            }
            rows={3}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter complete address"
          />
          {errors.establishmentAddress && (
            <p className="mt-1 text-sm text-red-600">
              {errors.establishmentAddress}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Pin Code *
          </label>
          <input
            type="text"
            value={formData.establishmentPinCode || ""}
            onChange={(e) =>
              handleInputChange("establishmentPinCode", e.target.value)
            }
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter pin code"
          />
          {errors.establishmentPinCode && (
            <p className="mt-1 text-sm text-red-600">
              {errors.establishmentPinCode}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            State *
          </label>
          <select
            value={formData.establishmentState || ""}
            onChange={(e) =>
              handleInputChange("establishmentState", e.target.value)
            }
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
          >
            <option value="">Select State</option>
            <option value="Delhi">Delhi</option>
            <option value="Maharashtra">Maharashtra</option>
            <option value="Karnataka">Karnataka</option>
            <option value="Tamil Nadu">Tamil Nadu</option>
            <option value="Gujarat">Gujarat</option>
            <option value="West Bengal">West Bengal</option>
            <option value="Rajasthan">Rajasthan</option>
            <option value="Uttar Pradesh">Uttar Pradesh</option>
          </select>
          {errors.establishmentState && (
            <p className="mt-1 text-sm text-red-600">
              {errors.establishmentState}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            District *
          </label>
          <input
            type="text"
            value={formData.establishmentDistrict || ""}
            onChange={(e) =>
              handleInputChange("establishmentDistrict", e.target.value)
            }
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter district"
          />
          {errors.establishmentDistrict && (
            <p className="mt-1 text-sm text-red-600">
              {errors.establishmentDistrict}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Area
          </label>
          <input
            type="text"
            value={formData.establishmentArea || ""}
            onChange={(e) =>
              handleInputChange("establishmentArea", e.target.value)
            }
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter area"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Location
          </label>
          <input
            type="text"
            value={formData.establishmentLocation || ""}
            onChange={(e) =>
              handleInputChange("establishmentLocation", e.target.value)
            }
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter location"
          />
        </div>
      </div>
    </div>
  );

  const renderEmployerDetails = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-4">
          <div className="p-3 bg-[#c3e0e5]/30 rounded-xl">
            <User className="w-8 h-8 text-[#274472]" />
          </div>
        </div>
        <h3 className="text-xl font-bold text-[#274472]">
          Section 2 - Employer Details
        </h3>
        <p className="text-[#5885af]">Enter employer information</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Name *
          </label>
          <input
            type="text"
            value={formData.employerName || ""}
            onChange={(e) => handleInputChange("employerName", e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter employer name"
          />
          {errors.employerName && (
            <p className="mt-1 text-sm text-red-600">{errors.employerName}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Father's Name
          </label>
          <input
            type="text"
            value={formData.employerFatherName || ""}
            onChange={(e) =>
              handleInputChange("employerFatherName", e.target.value)
            }
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter father's name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Contact No *
          </label>
          <input
            type="tel"
            value={formData.employerContactNo || ""}
            onChange={(e) =>
              handleInputChange("employerContactNo", e.target.value)
            }
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter contact number"
          />
          {errors.employerContactNo && (
            <p className="mt-1 text-sm text-red-600">
              {errors.employerContactNo}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Email ID *
          </label>
          <input
            type="email"
            value={formData.employerEmail || ""}
            onChange={(e) => handleInputChange("employerEmail", e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter email address"
          />
          {errors.employerEmail && (
            <p className="mt-1 text-sm text-red-600">{errors.employerEmail}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Date of Birth
          </label>
          <input
            type="date"
            value={formData.employerDOB || ""}
            onChange={(e) => handleInputChange("employerDOB", e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Designation
          </label>
          <input
            type="text"
            value={formData.employerDesignation || ""}
            onChange={(e) =>
              handleInputChange("employerDesignation", e.target.value)
            }
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter designation"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-[#274472] mb-2">
            ID Proof
          </label>
          <div className="border-2 border-dashed border-[#c3e0e5] rounded-xl p-6 text-center hover:border-[#41729f] transition-colors">
            <Upload className="w-8 h-8 text-[#5885af] mx-auto mb-2" />
            <p className="text-sm text-[#5885af] mb-2">
              Drag and drop an image, or Browse
            </p>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              id="employer-id-proof"
            />
            <label
              htmlFor="employer-id-proof"
              className="inline-flex items-center px-4 py-2 bg-[#41729f] text-white rounded-lg hover:bg-[#274472] transition-colors cursor-pointer"
            >
              Browse Files
            </label>
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-[#274472] mb-3">
            Gender
          </label>
          <div className="flex space-x-6">
            <label className="flex items-center">
              <input
                type="radio"
                name="employerGender"
                value="Male"
                checked={formData.employerGender === "Male"}
                onChange={(e) =>
                  handleInputChange("employerGender", e.target.value)
                }
                className="w-4 h-4 text-[#41729f] border-[#c3e0e5] focus:ring-[#41729f]"
              />
              <span className="ml-2 text-[#274472]">Male</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="employerGender"
                value="Female"
                checked={formData.employerGender === "Female"}
                onChange={(e) =>
                  handleInputChange("employerGender", e.target.value)
                }
                className="w-4 h-4 text-[#41729f] border-[#c3e0e5] focus:ring-[#41729f]"
              />
              <span className="ml-2 text-[#274472]">Female</span>
            </label>
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Registered Office Address
          </label>
          <textarea
            value={formData.employerAddress || ""}
            onChange={(e) =>
              handleInputChange("employerAddress", e.target.value)
            }
            rows={3}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter address"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Pin Code
          </label>
          <input
            type="text"
            value={formData.employerPinCode || ""}
            onChange={(e) =>
              handleInputChange("employerPinCode", e.target.value)
            }
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter pin code"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            State
          </label>
          <select
            value={formData.employerState || ""}
            onChange={(e) => handleInputChange("employerState", e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
          >
            <option value="">Select State</option>
            <option value="Delhi">Delhi</option>
            <option value="Maharashtra">Maharashtra</option>
            <option value="Karnataka">Karnataka</option>
            <option value="Tamil Nadu">Tamil Nadu</option>
            <option value="Gujarat">Gujarat</option>
            <option value="West Bengal">West Bengal</option>
            <option value="Rajasthan">Rajasthan</option>
            <option value="Uttar Pradesh">Uttar Pradesh</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            District
          </label>
          <input
            type="text"
            value={formData.employerDistrict || ""}
            onChange={(e) =>
              handleInputChange("employerDistrict", e.target.value)
            }
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter district"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Area
          </label>
          <input
            type="text"
            value={formData.employerArea || ""}
            onChange={(e) => handleInputChange("employerArea", e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter area"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Location
          </label>
          <input
            type="text"
            value={formData.employerLocation || ""}
            onChange={(e) =>
              handleInputChange("employerLocation", e.target.value)
            }
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter location"
          />
        </div>
      </div>
    </div>
  );

  const renderClientPOC = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-4">
          <div className="p-3 bg-[#c3e0e5]/30 rounded-xl">
            <Users className="w-8 h-8 text-[#274472]" />
          </div>
        </div>
        <h3 className="text-xl font-bold text-[#274472]">
          Section 3 - Client POC
        </h3>
        <p className="text-[#5885af]">Enter point of contact details</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            POC Name *
          </label>
          <input
            type="text"
            value={formData.pocName || ""}
            onChange={(e) => handleInputChange("pocName", e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter POC name"
          />
          {errors.pocName && (
            <p className="mt-1 text-sm text-red-600">{errors.pocName}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Father's Name
          </label>
          <input
            type="text"
            value={formData.pocFatherName || ""}
            onChange={(e) => handleInputChange("pocFatherName", e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter father's name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Contact No *
          </label>
          <input
            type="tel"
            value={formData.pocContactNo || ""}
            onChange={(e) => handleInputChange("pocContactNo", e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter contact number"
          />
          {errors.pocContactNo && (
            <p className="mt-1 text-sm text-red-600">{errors.pocContactNo}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Email ID *
          </label>
          <input
            type="email"
            value={formData.pocEmail || ""}
            onChange={(e) => handleInputChange("pocEmail", e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter email address"
          />
          {errors.pocEmail && (
            <p className="mt-1 text-sm text-red-600">{errors.pocEmail}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Registered Office Address
          </label>
          <textarea
            value={formData.pocAddress || ""}
            onChange={(e) => handleInputChange("pocAddress", e.target.value)}
            rows={3}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter address"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Pin Code
          </label>
          <input
            type="text"
            value={formData.pocPinCode || ""}
            onChange={(e) => handleInputChange("pocPinCode", e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter pin code"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            State
          </label>
          <select
            value={formData.pocState || ""}
            onChange={(e) => handleInputChange("pocState", e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
          >
            <option value="">Select State</option>
            <option value="Delhi">Delhi</option>
            <option value="Maharashtra">Maharashtra</option>
            <option value="Karnataka">Karnataka</option>
            <option value="Tamil Nadu">Tamil Nadu</option>
            <option value="Gujarat">Gujarat</option>
            <option value="West Bengal">West Bengal</option>
            <option value="Rajasthan">Rajasthan</option>
            <option value="Uttar Pradesh">Uttar Pradesh</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            District
          </label>
          <input
            type="text"
            value={formData.pocDistrict || ""}
            onChange={(e) => handleInputChange("pocDistrict", e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter district"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Area
          </label>
          <input
            type="text"
            value={formData.pocArea || ""}
            onChange={(e) => handleInputChange("pocArea", e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter area"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Location
          </label>
          <input
            type="text"
            value={formData.pocLocation || ""}
            onChange={(e) => handleInputChange("pocLocation", e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter location"
          />
        </div>
      </div>
    </div>
  );

  const renderAuthorizedSignatoryOption = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-4">
          <div className="p-3 bg-[#c3e0e5]/30 rounded-xl">
            <FileText className="w-8 h-8 text-[#274472]" />
          </div>
        </div>
        <h3 className="text-xl font-bold text-[#274472]">
          Section 4 - Authorized Signatory
        </h3>
        <p className="text-[#5885af]">Do you have an authorized signatory?</p>
      </div>

      <div className="flex justify-center">
        <div className="bg-[#c3e0e5]/20 rounded-2xl p-8 border border-[#c3e0e5]/30">
          <div className="flex space-x-8">
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="hasAuthorizedSignatory"
                value="Yes"
                checked={formData.hasAuthorizedSignatory === "Yes"}
                onChange={(e) =>
                  handleInputChange("hasAuthorizedSignatory", e.target.value)
                }
                className="w-5 h-5 text-[#41729f] border-[#c3e0e5] focus:ring-[#41729f]"
              />
              <span className="ml-3 text-lg font-medium text-[#274472]">
                Yes
              </span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="hasAuthorizedSignatory"
                value="No"
                checked={formData.hasAuthorizedSignatory === "No"}
                onChange={(e) =>
                  handleInputChange("hasAuthorizedSignatory", e.target.value)
                }
                className="w-5 h-5 text-[#41729f] border-[#c3e0e5] focus:ring-[#41729f]"
              />
              <span className="ml-3 text-lg font-medium text-[#274472]">
                No
              </span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAuthorizedSignatoryDetails = () => {
    if (formData.hasAuthorizedSignatory !== "Yes") {
      return (
        <div className="text-center py-12">
          <p className="text-[#5885af] text-lg">
            No authorized signatory details required.
          </p>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 bg-[#c3e0e5]/30 rounded-xl">
              <User className="w-8 h-8 text-[#274472]" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-[#274472]">
            Section 5 - Authorized Signatory Details
          </h3>
          <p className="text-[#5885af]">
            Enter authorized signatory information
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-[#274472] mb-2">
              POC Name *
            </label>
            <input
              type="text"
              value={formData.authSignatoryName || ""}
              onChange={(e) =>
                handleInputChange("authSignatoryName", e.target.value)
              }
              className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
              placeholder="Enter signatory name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#274472] mb-2">
              Father's Name
            </label>
            <input
              type="text"
              value={formData.authSignatoryFatherName || ""}
              onChange={(e) =>
                handleInputChange("authSignatoryFatherName", e.target.value)
              }
              className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
              placeholder="Enter father's name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#274472] mb-2">
              Contact No *
            </label>
            <input
              type="tel"
              value={formData.authSignatoryContactNo || ""}
              onChange={(e) =>
                handleInputChange("authSignatoryContactNo", e.target.value)
              }
              className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
              placeholder="Enter contact number"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#274472] mb-2">
              Email *
            </label>
            <input
              type="email"
              value={formData.authSignatoryEmail || ""}
              onChange={(e) =>
                handleInputChange("authSignatoryEmail", e.target.value)
              }
              className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
              placeholder="Enter email address"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-[#274472] mb-2">
              Registered Office Address
            </label>
            <textarea
              value={formData.authSignatoryAddress || ""}
              onChange={(e) =>
                handleInputChange("authSignatoryAddress", e.target.value)
              }
              rows={3}
              className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
              placeholder="Enter address"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#274472] mb-2">
              Pin Code
            </label>
            <input
              type="text"
              value={formData.authSignatoryPinCode || ""}
              onChange={(e) =>
                handleInputChange("authSignatoryPinCode", e.target.value)
              }
              className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
              placeholder="Enter pin code"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#274472] mb-2">
              State
            </label>
            <select
              value={formData.authSignatoryState || ""}
              onChange={(e) =>
                handleInputChange("authSignatoryState", e.target.value)
              }
              className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            >
              <option value="">Select State</option>
              <option value="Delhi">Delhi</option>
              <option value="Maharashtra">Maharashtra</option>
              <option value="Karnataka">Karnataka</option>
              <option value="Tamil Nadu">Tamil Nadu</option>
              <option value="Gujarat">Gujarat</option>
              <option value="West Bengal">West Bengal</option>
              <option value="Rajasthan">Rajasthan</option>
              <option value="Uttar Pradesh">Uttar Pradesh</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#274472] mb-2">
              District
            </label>
            <input
              type="text"
              value={formData.authSignatoryDistrict || ""}
              onChange={(e) =>
                handleInputChange("authSignatoryDistrict", e.target.value)
              }
              className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
              placeholder="Enter district"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#274472] mb-2">
              Area
            </label>
            <input
              type="text"
              value={formData.authSignatoryArea || ""}
              onChange={(e) =>
                handleInputChange("authSignatoryArea", e.target.value)
              }
              className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
              placeholder="Enter area"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#274472] mb-2">
              Location
            </label>
            <input
              type="text"
              value={formData.authSignatoryLocation || ""}
              onChange={(e) =>
                handleInputChange("authSignatoryLocation", e.target.value)
              }
              className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
              placeholder="Enter location"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-[#274472] mb-3">
              Gender
            </label>
            <div className="flex space-x-6">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="authSignatoryGender"
                  value="Male"
                  checked={formData.authSignatoryGender === "Male"}
                  onChange={(e) =>
                    handleInputChange("authSignatoryGender", e.target.value)
                  }
                  className="w-4 h-4 text-[#41729f] border-[#c3e0e5] focus:ring-[#41729f]"
                />
                <span className="ml-2 text-[#274472]">Male</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="authSignatoryGender"
                  value="Female"
                  checked={formData.authSignatoryGender === "Female"}
                  onChange={(e) =>
                    handleInputChange("authSignatoryGender", e.target.value)
                  }
                  className="w-4 h-4 text-[#41729f] border-[#c3e0e5] focus:ring-[#41729f]"
                />
                <span className="ml-2 text-[#274472]">Female</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderAuthorizedSignatoryFor = () => {
    if (formData.hasAuthorizedSignatory !== "Yes") {
      return (
        <div className="text-center py-12">
          <p className="text-[#5885af] text-lg">
            No authorized signatory authorization required.
          </p>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 bg-[#c3e0e5]/30 rounded-xl">
              <FileText className="w-8 h-8 text-[#274472]" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-[#274472]">
            Section 6 - Authorized Signatory For
          </h3>
          <p className="text-[#5885af]">Select authorization scope</p>
        </div>

        <div className="space-y-4">
          {[
            { key: "authSignatoryEPF", label: "Employee Provident Fund" },
            { key: "authSignatoryESI", label: "ESI" },
            { key: "authSignatoryOtherActs", label: "Other Acts" },
          ].map((item) => (
            <div
              key={item.key}
              className="bg-[#c3e0e5]/20 rounded-xl p-4 border border-[#c3e0e5]/30"
            >
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={
                    (formData[
                      item.key as keyof ClientDetailsType
                    ] as boolean) || false
                  }
                  onChange={(e) =>
                    handleInputChange(
                      item.key as keyof ClientDetailsType,
                      e.target.checked
                    )
                  }
                  className="w-5 h-5 text-[#41729f] border-[#c3e0e5] rounded focus:ring-[#41729f]"
                />
                <span className="ml-3 text-lg font-medium text-[#274472]">
                  {item.label}
                </span>
              </label>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderWorkingDetails = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-4">
          <div className="p-3 bg-[#c3e0e5]/30 rounded-xl">
            <Clock className="w-8 h-8 text-[#274472]" />
          </div>
        </div>
        <h3 className="text-xl font-bold text-[#274472]">
          Section 7 - Working Details
        </h3>
        <p className="text-[#5885af]">Configure working hours and schedules</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Working Hours
          </label>
          <input
            type="number"
            value={formData.workingHours || ""}
            onChange={(e) => handleInputChange("workingHours", e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter working hours per day"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Interval Time
          </label>
          <input
            type="text"
            value={formData.intervalTime || ""}
            onChange={(e) => handleInputChange("intervalTime", e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter interval time"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Weekly Offs
          </label>
          <select
            multiple
            value={formData.weeklyOffs || []}
            onChange={(e) => {
              const values = Array.from(
                e.target.selectedOptions,
                (option) => option.value
              );
              handleInputChange("weeklyOffs", values);
            }}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            size={7}
          >
            <option value="Monday">Monday</option>
            <option value="Tuesday">Tuesday</option>
            <option value="Wednesday">Wednesday</option>
            <option value="Thursday">Thursday</option>
            <option value="Friday">Friday</option>
            <option value="Saturday">Saturday</option>
            <option value="Sunday">Sunday</option>
          </select>
          <p className="text-xs text-[#5885af] mt-1">
            Hold Ctrl/Cmd to select multiple days
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Weekly Half-Days
          </label>
          <select
            multiple
            value={formData.weeklyHalfDays || []}
            onChange={(e) => {
              const values = Array.from(
                e.target.selectedOptions,
                (option) => option.value
              );
              handleInputChange("weeklyHalfDays", values);
            }}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            size={7}
          >
            <option value="Monday">Monday</option>
            <option value="Tuesday">Tuesday</option>
            <option value="Wednesday">Wednesday</option>
            <option value="Thursday">Thursday</option>
            <option value="Friday">Friday</option>
            <option value="Saturday">Saturday</option>
            <option value="Sunday">Sunday</option>
          </select>
          <p className="text-xs text-[#5885af] mt-1">
            Hold Ctrl/Cmd to select multiple days
          </p>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-[#274472] mb-2">
            Public Holidays
          </label>
          <textarea
            value={formData.publicHolidays || ""}
            onChange={(e) =>
              handleInputChange("publicHolidays", e.target.value)
            }
            rows={4}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="List public holidays (one per line)"
          />
        </div>
      </div>
    </div>
  );

  const renderAccountDetails = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-4">
          <div className="p-3 bg-[#c3e0e5]/30 rounded-xl">
            <CreditCard className="w-8 h-8 text-[#274472]" />
          </div>
        </div>
        <h3 className="text-xl font-bold text-[#274472]">
          Section 8 - Account Details
        </h3>
        <p className="text-[#5885af]">
          Enter company registration and tax details
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            CIN Number
          </label>
          <input
            type="text"
            value={formData.cinNumber || ""}
            onChange={(e) => handleInputChange("cinNumber", e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter CIN number"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            PAN Number *
          </label>
          <input
            type="text"
            value={formData.panNumber || ""}
            onChange={(e) => handleInputChange("panNumber", e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter PAN number"
          />
          {errors.panNumber && (
            <p className="mt-1 text-sm text-red-600">{errors.panNumber}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            GST Number
          </label>
          <input
            type="text"
            value={formData.gstNumber || ""}
            onChange={(e) => handleInputChange("gstNumber", e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter GST number"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#274472] mb-2">
            TAN Number
          </label>
          <input
            type="text"
            value={formData.tanNumber || ""}
            onChange={(e) => handleInputChange("tanNumber", e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#c3e0e5] rounded-xl focus:border-[#41729f] focus:ring-[#41729f]/20 transition-all duration-200 bg-white/80 backdrop-blur-sm text-[#274472]"
            placeholder="Enter TAN number"
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Section Progress */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-[#5885af] mb-2">
          <span>
            Section {currentSection} of {totalSections}
          </span>
          <span>
            {Math.round((currentSection / totalSections) * 100)}% Complete
          </span>
        </div>
        <div className="w-full bg-[#c3e0e5]/30 rounded-full h-2 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#41729f] to-[#274472] rounded-full transition-all duration-500 ease-out"
            style={{ width: `${(currentSection / totalSections) * 100}%` }}
          />
        </div>
      </div>

      {/* Section Navigation */}
      <div className="flex justify-center mb-6">
        <div className="flex space-x-2 bg-[#c3e0e5]/20 rounded-xl p-2">
          {Array.from({ length: totalSections }, (_, i) => i + 1).map(
            (section) => (
              <button
                key={section}
                onClick={() => setCurrentSection(section)}
                className={`w-10 h-10 rounded-lg text-sm font-medium transition-all duration-200 ${
                  currentSection === section
                    ? "bg-gradient-to-r from-[#41729f] to-[#274472] text-white shadow-lg"
                    : currentSection > section
                    ? "bg-[#41729f] text-white"
                    : "bg-white text-[#5885af] hover:bg-[#c3e0e5]/30"
                }`}
              >
                {section}
              </button>
            )
          )}
        </div>
      </div>

      {/* Current Section Content */}
      {renderSection()}

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-6">
        <button
          type="button"
          onClick={handlePrevious}
          className="flex items-center px-6 py-3 border-2 border-[#c3e0e5] text-[#5885af] rounded-xl hover:bg-[#c3e0e5]/20 transition-all duration-200"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          {currentSection === 1 ? "Back to Act Selection" : "Previous Section"}
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="flex items-center px-8 py-3 bg-gradient-to-r from-[#41729f] to-[#274472] text-white rounded-xl font-semibold hover:scale-105 transition-all duration-200 shadow-lg"
        >
          <span>
            {currentSection === totalSections
              ? "Continue to Act Details"
              : "Next Section"}
          </span>
          <ArrowRight className="w-5 h-5 ml-2" />
        </button>
      </div>
    </div>
  );
};
