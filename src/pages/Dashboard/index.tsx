import React, { useState } from 'react';
import { DashboardTabs } from '../../components/dashboard/DashboardTabs';
import { ComplianceOverview } from '../../components/ComplianceOverview';
import { ComplianceStateMap } from '../../components/ComplianceStateMap';
import { ComplianceByAct } from '../../components/ComplianceByAct';
import { useDataManagement } from '../../hooks/useDataManagement';
import { useAuthContext } from '../../hooks/useAuth';
import { Filter, ChevronDown, TrendingUp, AlertTriangle, CheckCircle, Clock, MapPin, BarChart3, Users, Layout, FileText, FileCheck, SendHorizontal, CreditCard, ExternalLink, Calendar } from 'lucide-react';
import { PermissionGate } from '../../components/auth/PermissionGate';
import { EmployeeAnalytics } from '../../components/dashboard/EmployeeAnalytics';

export const DashboardPage = () => {
  const [activeTab, setActiveTab] = useState('license');
  const { authState } = useAuthContext();
  const { 
    filteredData, 
    data,
    filters, 
    dateRange,
    handleFilterChange,
    handleDateRangeChange,
    getUniqueValues 
  } = useDataManagement();

  const [dashboardFilters, setDashboardFilters] = useState({
    clientName: 'SkyTech Industries',
    state: 'Delhi',
    branch: 'Headquarters',
    dateRange: '2025-05'
  });
  
  const [selectedMonth, setSelectedMonth] = useState('May 2025');
  const [geoFilters, setGeoFilters] = useState({
    clientName: 'All Clients',
    state: 'All States',
    branch: 'All Branches',
    dateRange: '2025-05'
  });
  
  const [geoSelectedMonth, setGeoSelectedMonth] = useState('May 2025');

  const handleDashboardFilterChange = (key: string, value: string) => {
    setDashboardFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleGeoFilterChange = (key: string, value: string) => {
    setGeoFilters(prev => ({ ...prev, [key]: value }));
  };

  // Section 1: Stats Cards
  const stats = [
    {
      title: 'Total Compliance',
      value: '247',
      change: '+12%',
      trend: 'up',
      icon: CheckCircle,
      color: 'from-[#41729f] to-[#274472]',
      bgColor: 'bg-[#c3e0e5]/20',
      iconColor: 'text-[#274472]'
    },
    {
      title: 'Compliance Rate',
      value: '94.2%',
      change: '+5.1%',
      trend: 'up',
      icon: TrendingUp,
      color: 'from-[#5885af] to-[#41729f]',
      bgColor: 'bg-[#c3e0e5]/20',
      iconColor: 'text-[#274472]'
    },
    {
      title: 'Pending Actions',
      value: '23',
      change: '-8%',
      trend: 'down',
      icon: Clock,
      color: 'from-[#274472] to-[#41729f]',
      bgColor: 'bg-[#c3e0e5]/20',
      iconColor: 'text-[#274472]'
    }
  ];

  // Generate monthly compliance data based on selected month and filters
  const getMonthlyComplianceData = (month: string) => {
    // Simulate different compliance data for different months
    const monthVariations = {
      'Jan 2025': { license: 82, abstract: 41, register: 69, return: 61, remittance: 73 },
      'Feb 2025': { license: 84, abstract: 43, register: 71, return: 63, remittance: 75 },
      'Mar 2025': { license: 83, abstract: 42, register: 70, return: 62, remittance: 74 },
      'Apr 2025': { license: 86, abstract: 45, register: 73, return: 65, remittance: 77 },
      'May 2025': { license: 85, abstract: 44, register: 72, return: 64, remittance: 76 },
      'Jun 2025': { license: 87, abstract: 46, register: 74, return: 66, remittance: 78 }
    };
    
    const monthData = monthVariations[month as keyof typeof monthVariations] || monthVariations['May 2025'];
    
    return [
      { 
        name: 'License & Registration', 
        compliant: Math.round(monthData.license * 0.27), 
        nonCompliant: Math.round((100 - monthData.license) * 0.27), 
        percentage: monthData.license, 
        icon: Layout,
        bgColor: 'bg-[#c3e0e5]/20',
        link: '/compliance/license',
        monthlyTrend: Math.round((Math.random() - 0.5) * 10)
      },
      { 
        name: 'Abstract & Notices', 
        compliant: Math.round(monthData.abstract * 0.25), 
        nonCompliant: Math.round((100 - monthData.abstract) * 0.25), 
        percentage: monthData.abstract, 
        icon: FileText,
        bgColor: 'bg-[#5885af]/10',
        link: '/compliance/abstract',
        monthlyTrend: Math.round((Math.random() - 0.5) * 10)
      },
      { 
        name: 'Register & Records', 
        compliant: Math.round(monthData.register * 0.25), 
        nonCompliant: Math.round((100 - monthData.register) * 0.25), 
        percentage: monthData.register, 
        icon: FileCheck,
        bgColor: 'bg-[#274472]/10',
        link: '/compliance/register',
        monthlyTrend: Math.round((Math.random() - 0.5) * 10)
      },
      { 
        name: 'Return', 
        compliant: Math.round(monthData.return * 0.25), 
        nonCompliant: Math.round((100 - monthData.return) * 0.25), 
        percentage: monthData.return, 
        icon: SendHorizontal,
        bgColor: 'bg-[#41729f]/10',
        link: '/compliance/return',
        monthlyTrend: Math.round((Math.random() - 0.5) * 10)
      },
      { 
        name: 'Remittance', 
        compliant: Math.round(monthData.remittance * 0.25), 
        nonCompliant: Math.round((100 - monthData.remittance) * 0.25), 
        percentage: monthData.remittance, 
        icon: CreditCard,
        bgColor: 'bg-[#c3e0e5]/30',
        link: '/compliance/remittance',
        monthlyTrend: Math.round((Math.random() - 0.5) * 10)
      }
    ];
  };

  // Generate geographic compliance data based on selected month and filters
  const getGeoComplianceData = (month: string, filters: any) => {
    // Simulate different compliance data based on filters and month
    const baseData = {
      'Jan 2025': { license: 78, abstract: 65, register: 82, return: 71, remittance: 76 },
      'Feb 2025': { license: 81, abstract: 68, register: 85, return: 74, remittance: 79 },
      'Mar 2025': { license: 79, abstract: 66, register: 83, return: 72, remittance: 77 },
      'Apr 2025': { license: 84, abstract: 71, register: 88, return: 77, remittance: 82 },
      'May 2025': { license: 82, abstract: 69, register: 86, return: 75, remittance: 80 },
      'Jun 2025': { license: 86, abstract: 73, register: 90, return: 79, remittance: 84 }
    };
    
    // Apply filter variations
    let multiplier = 1;
    if (filters.clientName !== 'All Clients') multiplier *= 0.95;
    if (filters.state !== 'All States') multiplier *= 0.98;
    if (filters.branch !== 'All Branches') multiplier *= 0.97;
    
    const monthData = baseData[month as keyof typeof baseData] || baseData['May 2025'];
    
    return [
      { 
        name: 'License & Registration', 
        compliant: Math.round(monthData.license * multiplier * 0.28), 
        nonCompliant: Math.round((100 - monthData.license * multiplier) * 0.28), 
        percentage: Math.round(monthData.license * multiplier), 
        icon: Layout,
        bgColor: 'bg-[#c3e0e5]/20',
        link: '/compliance/license',
        monthlyTrend: Math.round((Math.random() - 0.5) * 12)
      },
      { 
        name: 'Abstract & Notices', 
        compliant: Math.round(monthData.abstract * multiplier * 0.26), 
        nonCompliant: Math.round((100 - monthData.abstract * multiplier) * 0.26), 
        percentage: Math.round(monthData.abstract * multiplier), 
        icon: FileText,
        bgColor: 'bg-[#5885af]/10',
        link: '/compliance/abstract',
        monthlyTrend: Math.round((Math.random() - 0.5) * 12)
      },
      { 
        name: 'Register & Records', 
        compliant: Math.round(monthData.register * multiplier * 0.27), 
        nonCompliant: Math.round((100 - monthData.register * multiplier) * 0.27), 
        percentage: Math.round(monthData.register * multiplier), 
        icon: FileCheck,
        bgColor: 'bg-[#274472]/10',
        link: '/compliance/register',
        monthlyTrend: Math.round((Math.random() - 0.5) * 12)
      },
      { 
        name: 'Return', 
        compliant: Math.round(monthData.return * multiplier * 0.24), 
        nonCompliant: Math.round((100 - monthData.return * multiplier) * 0.24), 
        percentage: Math.round(monthData.return * multiplier), 
        icon: SendHorizontal,
        bgColor: 'bg-[#41729f]/10',
        link: '/compliance/return',
        monthlyTrend: Math.round((Math.random() - 0.5) * 12)
      },
      { 
        name: 'Remittance', 
        compliant: Math.round(monthData.remittance * multiplier * 0.25), 
        nonCompliant: Math.round((100 - monthData.remittance * multiplier) * 0.25), 
        percentage: Math.round(monthData.remittance * multiplier), 
        icon: CreditCard,
        bgColor: 'bg-[#c3e0e5]/30',
        link: '/compliance/remittance',
        monthlyTrend: Math.round((Math.random() - 0.5) * 12)
      }
    ];
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#c3e0e5]/30 via-white to-[#c3e0e5]/20">
      <div className="p-8 space-y-8">
        {/* Welcome Header */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-[#c3e0e5]/30 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-[#274472] to-[#41729f] bg-clip-text text-transparent mb-2">
                Welcome back, {authState.user?.name}
              </h1>
              <p className="text-[#5885af] text-lg">
                Role: <span className="font-medium text-[#274472]">{authState.user?.role.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}</span>
                {authState.user?.department && <span className="text-[#5885af]"> • {authState.user.department}</span>}
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-[#5885af] font-medium">Last login</div>
              <div className="text-lg font-semibold text-[#274472]">{authState.user?.lastLogin}</div>
            </div>
          </div>
        </div>

        {/* Section 1: Stats Cards */}
        <div className="space-y-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-[#c3e0e5]/30 rounded-xl">
              <BarChart3 className="w-6 h-6 text-[#274472]" />
            </div>
            <h2 className="text-2xl font-bold text-[#274472]">Compliance Overview</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-[#c3e0e5]/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                    <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
                  </div>
                  <div className={`text-sm font-medium px-3 py-1 rounded-full ${
                    stat.trend === 'up' ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'
                  }`}>
                    {stat.change}
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-[#5885af]">{stat.title}</p>
                  <p className="text-3xl font-bold text-[#274472]">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Map, Donut Chart, and Compliance by Act */}
        <div className="space-y-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-[#c3e0e5]/30 rounded-xl">
              <MapPin className="w-6 h-6 text-[#274472]" />
            </div>
            <h2 className="text-2xl font-bold text-[#274472]">Geographic & Category Analysis</h2>
          </div>

          {/* Geographic Analysis Filters */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-[#c3e0e5]/30 shadow-lg">
            <div className="flex items-center mb-6">
              <div className="p-2 bg-[#c3e0e5]/30 rounded-xl mr-3">
                <Filter className="w-5 h-5 text-[#274472]" />
              </div>
              <h3 className="text-xl font-semibold text-[#274472]">Geographic Analysis Filters</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#274472]">Client Name</label>
                <div className="relative">
                  <select
                    value={geoFilters.clientName}
                    onChange={(e) => handleGeoFilterChange('clientName', e.target.value)}
                    className="w-full rounded-xl border-[#c3e0e5] focus:border-[#41729f] focus:ring-[#41729f]/20 pr-10 appearance-none bg-white/80 backdrop-blur-sm text-[#274472]"
                  >
                    <option value="All Clients">All Clients</option>
                    <option value="SkyTech Industries">SkyTech Industries</option>
                    <option value="ABC Manufacturing">ABC Manufacturing</option>
                    <option value="XYZ Corp">XYZ Corp</option>
                    <option value="TechFlow Solutions">TechFlow Solutions</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5885af]" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#274472]">State</label>
                <div className="relative">
                  <select
                    value={geoFilters.state}
                    onChange={(e) => handleGeoFilterChange('state', e.target.value)}
                    className="w-full rounded-xl border-[#c3e0e5] focus:border-[#41729f] focus:ring-[#41729f]/20 pr-10 appearance-none bg-white/80 backdrop-blur-sm text-[#274472]"
                  >
                    <option value="All States">All States</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Gujarat">Gujarat</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5885af]" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#274472]">Branch</label>
                <div className="relative">
                  <select
                    value={geoFilters.branch}
                    onChange={(e) => handleGeoFilterChange('branch', e.target.value)}
                    className="w-full rounded-xl border-[#c3e0e5] focus:border-[#41729f] focus:ring-[#41729f]/20 pr-10 appearance-none bg-white/80 backdrop-blur-sm text-[#274472]"
                  >
                    <option value="All Branches">All Branches</option>
                    <option value="Headquarters">Headquarters</option>
                    <option value="Branch Office 1">Branch Office 1</option>
                    <option value="Branch Office 2">Branch Office 2</option>
                    <option value="Regional Office">Regional Office</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5885af]" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#274472]">Date Range</label>
                <input
                  type="month"
                  value={geoFilters.dateRange}
                  onChange={(e) => handleGeoFilterChange('dateRange', e.target.value)}
                  className="w-full rounded-xl border-[#c3e0e5] focus:border-[#41729f] focus:ring-[#41729f]/20 bg-white/80 backdrop-blur-sm text-[#274472]"
                />
              </div>
            </div>

            {/* Compliance Categories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {getGeoComplianceData(geoSelectedMonth, geoFilters).map((category) => (
                <div key={category.name} className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-[#c3e0e5]/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl ${category.bgColor} group-hover:scale-110 transition-transform duration-200`}>
                      <category.icon className="w-6 h-6 text-[#274472]" />
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-[#274472]">{category.percentage}%</div>
                      <div className="text-xs text-[#5885af]">Compliance</div>
                    </div>
                  </div>
                  
                  <h3 className="font-semibold text-[#274472] mb-3 group-hover:text-[#41729f] transition-colors">
                    {category.name}
                  </h3>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-green-600 font-medium">
                        {category.compliant} Compliant
                      </span>
                      <span className="text-red-600 font-medium">
                        {category.nonCompliant} Non-Compliant
                      </span>
                    </div>
                    
                    <div className="relative">
                      <div className="overflow-hidden h-3 text-xs flex rounded-full bg-[#c3e0e5]/30">
                        <div
                          style={{ width: `${category.percentage}%` }}
                          className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center transition-all duration-500 bg-gradient-to-r ${
                            category.percentage >= 80 ? 'from-[#41729f] to-[#5885af]' :
                            category.percentage >= 60 ? 'from-[#5885af] to-[#41729f]' : 
                            'from-red-500 to-red-600'
                          }`}
                        />
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-xs text-[#5885af]">
                        Total: {category.compliant + category.nonCompliant} records
                      </span>
                      <button 
                        onClick={() => window.location.href = category.link}
                        className="text-xs text-[#41729f] hover:text-[#274472] font-medium flex items-center group-hover:underline"
                      >
                        View Details
                        <ExternalLink className="w-3 h-3 ml-1" />
                      </button>
                    </div>
                    
                    {/* Monthly Trend Indicator */}
                    <div className="flex items-center justify-between pt-2 border-t border-[#c3e0e5]/30">
                      <span className="text-xs text-[#5885af]">vs Last Month</span>
                      <span className={`text-xs font-medium flex items-center ${
                        category.monthlyTrend >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {category.monthlyTrend >= 0 ? '↗' : '↘'} {Math.abs(category.monthlyTrend)}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <PermissionGate resource="compliance" action="update">
                <button className="px-6 py-3 bg-gradient-to-r from-[#41729f] to-[#274472] text-white rounded-xl hover:scale-105 transition-all duration-200 shadow-lg flex items-center font-medium">
                  <Filter className="w-4 h-4 mr-2" />
                  Apply Geographic Filters
                </button>
              </PermissionGate>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* India Map and Overall Compliance */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl border border-[#c3e0e5]/30 shadow-lg overflow-hidden">
              <ComplianceStateMap />
            </div>
            
            {/* Donut Chart for Overall Compliance */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-[#c3e0e5]/30 shadow-lg">
              <ComplianceOverview data={filteredData} />
            </div>
          </div>

          {/* Compliance by Act - Full Width */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl border border-[#c3e0e5]/30 shadow-lg overflow-hidden">
            <ComplianceByAct data={data.license} />
          </div>
        </div>

        {/* Section 3: Filters and Individual Compliance Status */}
        <div className="space-y-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-[#c3e0e5]/30 rounded-xl">
              <Filter className="w-6 h-6 text-[#274472]" />
            </div>
            <h2 className="text-2xl font-bold text-[#274472]">Detailed Compliance Analysis</h2>
          </div>

          {/* Enhanced Filter Section */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-[#c3e0e5]/30 shadow-lg">
            <div className="flex items-center mb-6">
              <div className="p-2 bg-[#c3e0e5]/30 rounded-xl mr-3">
                <Filter className="w-5 h-5 text-[#274472]" />
              </div>
              <h3 className="text-xl font-semibold text-[#274472]">Filter Compliance Data</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#274472]">Client Name</label>
                <div className="relative">
                  <select
                    value={dashboardFilters.clientName}
                    onChange={(e) => handleDashboardFilterChange('clientName', e.target.value)}
                    className="w-full rounded-xl border-[#c3e0e5] focus:border-[#41729f] focus:ring-[#41729f]/20 pr-10 appearance-none bg-white/80 backdrop-blur-sm text-[#274472]"
                  >
                    <option value="SkyTech Industries">SkyTech Industries</option>
                    <option value="ABC Manufacturing">ABC Manufacturing</option>
                    <option value="XYZ Corp">XYZ Corp</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5885af]" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#274472]">State</label>
                <div className="relative">
                  <select
                    value={dashboardFilters.state}
                    onChange={(e) => handleDashboardFilterChange('state', e.target.value)}
                    className="w-full rounded-xl border-[#c3e0e5] focus:border-[#41729f] focus:ring-[#41729f]/20 pr-10 appearance-none bg-white/80 backdrop-blur-sm text-[#274472]"
                  >
                    <option value="Delhi">Delhi</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5885af]" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#274472]">Branch</label>
                <div className="relative">
                  <select
                    value={dashboardFilters.branch}
                    onChange={(e) => handleDashboardFilterChange('branch', e.target.value)}
                    className="w-full rounded-xl border-[#c3e0e5] focus:border-[#41729f] focus:ring-[#41729f]/20 pr-10 appearance-none bg-white/80 backdrop-blur-sm text-[#274472]"
                  >
                    <option value="Headquarters">Headquarters</option>
                    <option value="Branch Office 1">Branch Office 1</option>
                    <option value="Branch Office 2">Branch Office 2</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5885af]" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#274472]">Date Range</label>
                <input
                  type="month"
                  value={dashboardFilters.dateRange}
                  onChange={(e) => handleDashboardFilterChange('dateRange', e.target.value)}
                  className="w-full rounded-xl border-[#c3e0e5] focus:border-[#41729f] focus:ring-[#41729f]/20 bg-white/80 backdrop-blur-sm text-[#274472]"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <PermissionGate resource="compliance" action="update">
                <button className="px-6 py-3 bg-gradient-to-r from-[#41729f] to-[#274472] text-white rounded-xl hover:scale-105 transition-all duration-200 shadow-lg flex items-center font-medium">
                  <Filter className="w-4 h-4 mr-2" />
                  Apply Filters
                </button>
              </PermissionGate>
            </div>
          </div>

          {/* Monthly Compliance Tabs */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl border border-[#c3e0e5]/30 shadow-lg overflow-hidden">
            <div className="p-6 border-b border-[#c3e0e5]/30">
              <div className="flex items-center mb-4">
                <div className="p-2 bg-[#c3e0e5]/30 rounded-xl mr-3">
                  <Calendar className="w-5 h-5 text-[#274472]" />
                </div>
                <h3 className="text-xl font-semibold text-[#274472]">Monthly Compliance Status</h3>
              </div>
              
              {/* Month Tabs */}
              <div className="flex space-x-2 overflow-x-auto pb-2">
                {['Jan 2025', 'Feb 2025', 'Mar 2025', 'Apr 2025', 'May 2025', 'Jun 2025'].map((month) => (
                  <button
                    key={month}
                    onClick={() => setSelectedMonth(month)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                      selectedMonth === month
                        ? 'bg-gradient-to-r from-[#41729f] to-[#274472] text-white shadow-lg'
                        : 'bg-[#c3e0e5]/20 text-[#5885af] hover:bg-[#c3e0e5]/40 hover:text-[#274472]'
                    }`}
                  >
                    {month}
                  </button>
                ))}
              </div>
            </div>

            {/* Monthly Compliance Data */}
            <div className="p-6">
              <div className="text-sm text-[#5885af] mb-6">
                Showing compliance status for: <span className="font-medium text-[#274472]">{selectedMonth}</span> • 
                <span className="font-medium text-[#274472]"> {dashboardFilters.clientName}</span> • 
                <span className="font-medium text-[#274472]"> {dashboardFilters.state}</span> • 
                <span className="font-medium text-[#274472]"> {dashboardFilters.branch}</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {getMonthlyComplianceData(selectedMonth).map((category) => (
                  <div key={category.name} className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-[#c3e0e5]/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-xl ${category.bgColor} group-hover:scale-110 transition-transform duration-200`}>
                        <category.icon className="w-6 h-6 text-[#274472]" />
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-[#274472]">{category.percentage}%</div>
                        <div className="text-xs text-[#5885af]">Compliance</div>
                      </div>
                    </div>
                    
                    <h3 className="font-semibold text-[#274472] mb-3 group-hover:text-[#41729f] transition-colors">
                      {category.name}
                    </h3>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-green-600 font-medium">
                          {category.compliant} Compliant
                        </span>
                        <span className="text-red-600 font-medium">
                          {category.nonCompliant} Non-Compliant
                        </span>
                      </div>
                      
                      <div className="relative">
                        <div className="overflow-hidden h-3 text-xs flex rounded-full bg-[#c3e0e5]/30">
                          <div
                            style={{ width: `${category.percentage}%` }}
                            className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center transition-all duration-500 bg-gradient-to-r ${
                              category.percentage >= 80 ? 'from-[#41729f] to-[#5885af]' :
                              category.percentage >= 60 ? 'from-[#5885af] to-[#41729f]' : 
                              'from-red-500 to-red-600'
                            }`}
                          />
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center pt-2">
                        <span className="text-xs text-[#5885af]">
                          Total: {category.compliant + category.nonCompliant} records
                        </span>
                        <button 
                          onClick={() => window.location.href = category.link}
                          className="text-xs text-[#41729f] hover:text-[#274472] font-medium flex items-center group-hover:underline"
                        >
                          View Details
                          <ExternalLink className="w-3 h-3 ml-1" />
                        </button>
                      </div>
                      
                      {/* Monthly Trend Indicator */}
                      <div className="flex items-center justify-between pt-2 border-t border-[#c3e0e5]/30">
                        <span className="text-xs text-[#5885af]">vs Last Month</span>
                        <span className={`text-xs font-medium flex items-center ${
                          category.monthlyTrend >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {category.monthlyTrend >= 0 ? '↗' : '↘'} {Math.abs(category.monthlyTrend)}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Individual Compliance Status Cards */}
        </div>

        {/* Section 4: Employee Analytics */}
        <div className="space-y-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-[#c3e0e5]/30 rounded-xl">
              <Users className="w-6 h-6 text-[#274472]" />
            </div>
            <h2 className="text-2xl font-bold text-[#274472]">Employee Analytics Dashboard</h2>
          </div>
          
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-[#c3e0e5]/30 shadow-lg">
            <EmployeeAnalytics />
          </div>
        </div>
      </div>
    </div>
  );
};