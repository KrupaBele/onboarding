import React, { useState } from 'react';
import { Download, Folder, FileText, Search, Filter, X, CheckSquare, Square } from 'lucide-react';
import { useAuthContext } from '../../hooks/useAuth';

interface Region {
  id: string;
  name: string;
  type: 'state' | 'ut';
  formCount: number;
}

interface Form {
  id: string;
  name: string;
  category: string;
  size: string;
  lastUpdated: string;
}

const states: Region[] = [
  { id: 'ap', name: 'Andhra Pradesh', type: 'state', formCount: 15 },
  { id: 'ar', name: 'Arunachal Pradesh', type: 'state', formCount: 8 },
  { id: 'as', name: 'Assam', type: 'state', formCount: 12 },
  { id: 'br', name: 'Bihar', type: 'state', formCount: 18 },
  { id: 'ct', name: 'Chhattisgarh', type: 'state', formCount: 10 },
  { id: 'ga', name: 'Goa', type: 'state', formCount: 6 },
  { id: 'gj', name: 'Gujarat', type: 'state', formCount: 22 },
  { id: 'hr', name: 'Haryana', type: 'state', formCount: 14 },
  { id: 'hp', name: 'Himachal Pradesh', type: 'state', formCount: 9 },
  { id: 'jh', name: 'Jharkhand', type: 'state', formCount: 11 },
  { id: 'ka', name: 'Karnataka', type: 'state', formCount: 20 },
  { id: 'kl', name: 'Kerala', type: 'state', formCount: 16 },
  { id: 'mp', name: 'Madhya Pradesh', type: 'state', formCount: 19 },
  { id: 'mh', name: 'Maharashtra', type: 'state', formCount: 25 },
  { id: 'mn', name: 'Manipur', type: 'state', formCount: 7 },
  { id: 'ml', name: 'Meghalaya', type: 'state', formCount: 6 },
  { id: 'mz', name: 'Mizoram', type: 'state', formCount: 5 },
  { id: 'nl', name: 'Nagaland', type: 'state', formCount: 6 },
  { id: 'or', name: 'Odisha', type: 'state', formCount: 13 },
  { id: 'pb', name: 'Punjab', type: 'state', formCount: 17 },
  { id: 'rj', name: 'Rajasthan', type: 'state', formCount: 21 },
  { id: 'sk', name: 'Sikkim', type: 'state', formCount: 4 },
  { id: 'tn', name: 'Tamil Nadu', type: 'state', formCount: 23 },
  { id: 'tg', name: 'Telangana', type: 'state', formCount: 16 },
  { id: 'tr', name: 'Tripura', type: 'state', formCount: 7 },
  { id: 'up', name: 'Uttar Pradesh', type: 'state', formCount: 28 },
  { id: 'uk', name: 'Uttarakhand', type: 'state', formCount: 12 },
  { id: 'wb', name: 'West Bengal', type: 'state', formCount: 20 }
];

const unionTerritories: Region[] = [
  { id: 'an', name: 'Andaman and Nicobar Islands', type: 'ut', formCount: 5 },
  { id: 'ch', name: 'Chandigarh', type: 'ut', formCount: 8 },
  { id: 'dd', name: 'Dadra and Nagar Haveli and Daman and Diu', type: 'ut', formCount: 6 },
  { id: 'dl', name: 'Delhi', type: 'ut', formCount: 18 },
  { id: 'jk', name: 'Jammu and Kashmir', type: 'ut', formCount: 14 },
  { id: 'la', name: 'Ladakh', type: 'ut', formCount: 4 },
  { id: 'ld', name: 'Lakshadweep', type: 'ut', formCount: 3 },
  { id: 'py', name: 'Puducherry', type: 'ut', formCount: 7 }
];

// Sample forms data
const generateForms = (regionName: string, count: number): Form[] => {
  const categories = ['Labor License', 'Registration', 'Compliance', 'Tax Forms', 'Safety Forms'];
  const forms: Form[] = [];
  
  for (let i = 1; i <= count; i++) {
    forms.push({
      id: `${regionName.toLowerCase().replace(/\s+/g, '-')}-form-${i}`,
      name: `${categories[i % categories.length]} Form ${i} - ${regionName}`,
      category: categories[i % categories.length],
      size: `${Math.floor(Math.random() * 500) + 100} KB`,
      lastUpdated: `2024-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`
    });
  }
  
  return forms;
};

export const DownloadFormsPage = () => {
  const { authState } = useAuthContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<'all' | 'state' | 'ut'>('all');
  const [selectedRegion, setSelectedRegion] = useState<Region | null>(null);
  const [selectedForms, setSelectedForms] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const allRegions = [...states, ...unionTerritories];
  
  const filteredRegions = allRegions.filter(region => {
    const matchesSearch = region.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || region.type === selectedType;
    return matchesSearch && matchesType;
  });

  const handleRegionClick = (region: Region) => {
    setSelectedRegion(region);
    setSelectedForms([]);
    setIsModalOpen(true);
  };

  const handleFormToggle = (formId: string) => {
    setSelectedForms(prev => 
      prev.includes(formId) 
        ? prev.filter(id => id !== formId)
        : [...prev, formId]
    );
  };

  const handleSelectAll = (forms: Form[]) => {
    const allFormIds = forms.map(form => form.id);
    setSelectedForms(prev => 
      prev.length === allFormIds.length 
        ? []
        : allFormIds
    );
  };

  const handleDownloadSelected = () => {
    if (selectedForms.length === 0) return;
    
    // Simulate download
    alert(`Downloading ${selectedForms.length} selected forms...`);
    setSelectedForms([]);
    setIsModalOpen(false);
  };

  const regionForms = selectedRegion ? generateForms(selectedRegion.name, selectedRegion.formCount) : [];

  const totalForms = allRegions.reduce((sum, region) => sum + region.formCount, 0);
  const stateFormsCount = states.reduce((sum, state) => sum + state.formCount, 0);
  const utFormsCount = unionTerritories.reduce((sum, ut) => sum + ut.formCount, 0);

  return (
    <div className="p-6 space-y-6 page-transition">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Download Forms</h1>
          <p className="text-gray-500 mt-1">
            Access and download compliance forms by state and union territory
          </p>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500">Total Available Forms</div>
          <div className="text-2xl font-bold text-indigo-600">{totalForms}</div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-6">
        <div className="apple-card rounded-xl p-6 text-center">
          <div className="text-2xl font-bold text-blue-600 mb-2">{states.length}</div>
          <div className="text-sm text-gray-600">States</div>
          <div className="text-xs text-gray-500 mt-1">{stateFormsCount} forms</div>
        </div>
        <div className="apple-card rounded-xl p-6 text-center">
          <div className="text-2xl font-bold text-purple-600 mb-2">{unionTerritories.length}</div>
          <div className="text-sm text-gray-600">Union Territories</div>
          <div className="text-xs text-gray-500 mt-1">{utFormsCount} forms</div>
        </div>
        <div className="apple-card rounded-xl p-6 text-center">
          <div className="text-2xl font-bold text-green-600 mb-2">{totalForms}</div>
          <div className="text-sm text-gray-600">Total Forms</div>
          <div className="text-xs text-gray-500 mt-1">All regions</div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="apple-card rounded-xl p-6">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search states and union territories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as 'all' | 'state' | 'ut')}
              className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="all">All Regions</option>
              <option value="state">States Only</option>
              <option value="ut">Union Territories Only</option>
            </select>
          </div>
        </div>
      </div>

      {/* Regions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredRegions.map((region) => (
          <div
            key={region.id}
            onClick={() => handleRegionClick(region)}
            className="apple-card rounded-xl p-6 cursor-pointer hover:scale-105 transition-all duration-200 group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${
                region.type === 'state' ? 'bg-blue-100' : 'bg-purple-100'
              }`}>
                <Folder className={`w-6 h-6 ${
                  region.type === 'state' ? 'text-blue-600' : 'text-purple-600'
                }`} />
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                region.type === 'state' 
                  ? 'bg-blue-100 text-blue-800' 
                  : 'bg-purple-100 text-purple-800'
              }`}>
                {region.type === 'state' ? 'State' : 'UT'}
              </span>
            </div>
            
            <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
              {region.name}
            </h3>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">
                {region.formCount} forms available
              </span>
              <Download className="w-4 h-4 text-gray-400 group-hover:text-indigo-600 transition-colors" />
            </div>
          </div>
        ))}
      </div>

      {/* Forms Modal */}
      {isModalOpen && selectedRegion && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[80vh] overflow-hidden">
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-xl ${
                    selectedRegion.type === 'state' ? 'bg-blue-100' : 'bg-purple-100'
                  }`}>
                    <Folder className={`w-6 h-6 ${
                      selectedRegion.type === 'state' ? 'text-blue-600' : 'text-purple-600'
                    }`} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{selectedRegion.name}</h2>
                    <p className="text-sm text-gray-500">{regionForms.length} forms available</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              {/* Select All and Download Actions */}
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={() => handleSelectAll(regionForms)}
                  className="flex items-center space-x-2 text-sm text-indigo-600 hover:text-indigo-700"
                >
                  {selectedForms.length === regionForms.length ? (
                    <CheckSquare className="w-4 h-4" />
                  ) : (
                    <Square className="w-4 h-4" />
                  )}
                  <span>
                    {selectedForms.length === regionForms.length ? 'Deselect All' : 'Select All'}
                  </span>
                </button>
                
                {selectedForms.length > 0 && (
                  <button
                    onClick={handleDownloadSelected}
                    className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Selected ({selectedForms.length})</span>
                  </button>
                )}
              </div>

              {/* Forms List */}
              <div className="space-y-3">
                {regionForms.map((form) => (
                  <div
                    key={form.id}
                    className="flex items-center space-x-4 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={selectedForms.includes(form.id)}
                      onChange={() => handleFormToggle(form.id)}
                      className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                    />
                    
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <FileText className="w-5 h-5 text-gray-600" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{form.name}</h3>
                      <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                        <span>Category: {form.category}</span>
                        <span>Size: {form.size}</span>
                        <span>Updated: {form.lastUpdated}</span>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => alert(`Downloading ${form.name}...`)}
                      className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                    >
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};