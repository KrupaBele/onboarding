import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users, UserPlus, UserMinus, Shield, TrendingUp } from 'lucide-react';

// Generate random data for last 6 months
const generateMonthlyData = () => {
  const months = ['Aug 2024', 'Sep 2024', 'Oct 2024', 'Nov 2024', 'Dec 2024', 'Jan 2025'];
  
  return months.map(month => ({
    month,
    totalEmployees: Math.floor(Math.random() * 50) + 150, // 150-200
    male: Math.floor(Math.random() * 30) + 80, // 80-110
    female: Math.floor(Math.random() * 30) + 60, // 60-90
    newJoined: Math.floor(Math.random() * 15) + 5, // 5-20
    resigned: Math.floor(Math.random() * 10) + 2, // 2-12
    pfEmployees: Math.floor(Math.random() * 40) + 120, // 120-160
    nonPfEmployees: Math.floor(Math.random() * 20) + 20, // 20-40
    maternityLeave: Math.floor(Math.random() * 5) + 1, // 1-6
    esiCoverage: Math.floor(Math.random() * 35) + 100, // 100-135
  }));
};

const monthlyData = generateMonthlyData();

interface ChartCardProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  description?: string;
}

const ChartCard: React.FC<ChartCardProps> = ({ title, icon, children, description }) => (
  <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-[#c3e0e5]/30 shadow-lg hover:shadow-xl transition-all duration-300">
    <div className="flex items-center mb-6">
      <div className="p-2 bg-[#c3e0e5]/30 rounded-xl mr-3">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-semibold text-[#274472]">{title}</h3>
        {description && <p className="text-sm text-[#5885af]">{description}</p>}
      </div>
    </div>
    <div className="h-80">
      {children}
    </div>
  </div>
);

// Custom tooltip component for Apple-style appearance
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/95 backdrop-blur-sm border border-[#c3e0e5] rounded-xl p-3 shadow-lg">
        <p className="font-medium text-[#274472] mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            <span className="font-medium">{entry.name}:</span> {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const EmployeeAnalytics: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Monthly Total Employees Trend */}
        <ChartCard
          title="Monthly Total Employees"
          icon={<Users className="w-5 h-5 text-[#274472]" />}
          description="Track workforce size over time"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#c3e0e5" vertical={false} />
              <XAxis 
                dataKey="month" 
                stroke="#5885af"
                tick={{ fontSize: 12, fill: '#5885af' }}
                angle={-45}
                textAnchor="end"
                height={60}
                axisLine={false}
                tickLine={false}
              />
              <YAxis 
                stroke="#5885af"
                tick={{ fontSize: 12, fill: '#5885af' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone"
                dataKey="totalEmployees" 
               stroke="#274472"
                strokeWidth={3}
               dot={{ fill: '#274472', strokeWidth: 2, r: 4 }}
               activeDot={{ r: 6, stroke: '#274472', strokeWidth: 2, fill: '#ffffff' }}
                name="Total Employees"
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Male Female Ratio Trend */}
        <ChartCard
          title="Male Female Ratio Trend"
          icon={<TrendingUp className="w-5 h-5 text-[#274472]" />}
          description="Gender distribution analysis"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#c3e0e5" vertical={false} />
              <XAxis 
                dataKey="month" 
                stroke="#5885af"
                tick={{ fontSize: 12, fill: '#5885af' }}
                angle={-45}
                textAnchor="end"
                height={60}
                axisLine={false}
                tickLine={false}
              />
              <YAxis 
                stroke="#5885af"
                tick={{ fontSize: 12, fill: '#5885af' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                wrapperStyle={{ paddingTop: '20px' }}
                iconType="rect"
              />
              <Line 
                type="monotone"
                dataKey="male" 
               stroke="#274472"
                strokeWidth={3}
               dot={{ fill: '#274472', strokeWidth: 2, r: 4 }}
               activeDot={{ r: 6, stroke: '#274472', strokeWidth: 2, fill: '#ffffff' }}
                name="Male"
              />
              <Line 
                type="monotone"
                dataKey="female" 
               stroke="#5885af"
                strokeWidth={3}
               dot={{ fill: '#5885af', strokeWidth: 2, r: 4 }}
               activeDot={{ r: 6, stroke: '#5885af', strokeWidth: 2, fill: '#ffffff' }}
                name="Female"
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Joinee and Resigned Trend */}
        <ChartCard
          title="Joinee & Resigned Employees Trend"
          icon={<UserPlus className="w-5 h-5 text-[#274472]" />}
          description="Track hiring and attrition patterns"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#c3e0e5" vertical={false} />
              <XAxis 
                dataKey="month" 
                stroke="#5885af"
                tick={{ fontSize: 12, fill: '#5885af' }}
                angle={-45}
                textAnchor="end"
                height={60}
                axisLine={false}
                tickLine={false}
              />
              <YAxis 
                stroke="#5885af"
                tick={{ fontSize: 12, fill: '#5885af' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                wrapperStyle={{ paddingTop: '20px' }}
                iconType="rect"
              />
              <Line 
                type="monotone"
                dataKey="newJoined" 
                stroke="#41729f"
                strokeWidth={3}
                dot={{ fill: '#41729f', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#41729f', strokeWidth: 2, fill: '#ffffff' }}
                name="New Joined"
              />
              <Line 
                type="monotone"
                dataKey="resigned" 
               stroke="#c3e0e5"
                strokeWidth={3}
               dot={{ fill: '#c3e0e5', strokeWidth: 2, r: 4 }}
               activeDot={{ r: 6, stroke: '#c3e0e5', strokeWidth: 2, fill: '#ffffff' }}
                name="Resigned"
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Employee Coverage Status */}
        <ChartCard
          title="Employee Coverage Status"
          icon={<Shield className="w-5 h-5 text-[#274472]" />}
          description="PF, ESI and other benefit coverage"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#c3e0e5" vertical={false} />
              <XAxis 
                dataKey="month" 
                stroke="#5885af"
                tick={{ fontSize: 12, fill: '#5885af' }}
                angle={-45}
                textAnchor="end"
                height={60}
                axisLine={false}
                tickLine={false}
              />
              <YAxis 
                stroke="#5885af"
                tick={{ fontSize: 12, fill: '#5885af' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                wrapperStyle={{ paddingTop: '20px' }}
                iconType="rect"
              />
              <Line 
                type="monotone"
                dataKey="pfEmployees" 
               stroke="#274472"
                strokeWidth={3}
               dot={{ fill: '#274472', strokeWidth: 2, r: 4 }}
               activeDot={{ r: 6, stroke: '#274472', strokeWidth: 2, fill: '#ffffff' }}
                name="PF Employees"
              />
              <Line 
                type="monotone"
                dataKey="nonPfEmployees" 
               stroke="#41729f"
                strokeWidth={3}
               dot={{ fill: '#41729f', strokeWidth: 2, r: 4 }}
               activeDot={{ r: 6, stroke: '#41729f', strokeWidth: 2, fill: '#ffffff' }}
                name="Non-PF Employees"
              />
              <Line 
                type="monotone"
                dataKey="maternityLeave" 
               stroke="#5885af"
                strokeWidth={3}
               dot={{ fill: '#5885af', strokeWidth: 2, r: 4 }}
               activeDot={{ r: 6, stroke: '#5885af', strokeWidth: 2, fill: '#ffffff' }}
                name="Maternity Leave"
              />
              <Line 
                type="monotone"
                dataKey="esiCoverage" 
                stroke="#c3e0e5"
                strokeWidth={3}
                dot={{ fill: '#c3e0e5', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#c3e0e5', strokeWidth: 2, fill: '#ffffff' }}
                name="ESI Coverage"
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 text-center border border-[#c3e0e5]/30 shadow-lg">
          <div className="text-2xl font-bold text-[#41729f] mb-2">
            {monthlyData[monthlyData.length - 1].totalEmployees}
          </div>
          <div className="text-sm text-[#5885af]">Current Total</div>
        </div>
        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 text-center border border-[#c3e0e5]/30 shadow-lg">
          <div className="text-2xl font-bold text-[#274472] mb-2">
            {monthlyData[monthlyData.length - 1].newJoined}
          </div>
          <div className="text-sm text-[#5885af]">This Month Joined</div>
        </div>
        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 text-center border border-[#c3e0e5]/30 shadow-lg">
          <div className="text-2xl font-bold text-[#5885af] mb-2">
            {monthlyData[monthlyData.length - 1].resigned}
          </div>
          <div className="text-sm text-[#5885af]">This Month Resigned</div>
        </div>
        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 text-center border border-[#c3e0e5]/30 shadow-lg">
          <div className="text-2xl font-bold text-[#274472] mb-2">
            {Math.round((monthlyData[monthlyData.length - 1].pfEmployees / monthlyData[monthlyData.length - 1].totalEmployees) * 100)}%
          </div>
          <div className="text-sm text-[#5885af]">PF Coverage</div>
        </div>
      </div>
    </div>
  );
};