import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

interface StateComplianceData {
  state: string;
  status: 'Compliant' | 'Non-Compliant' | 'Not Applicable';
  lat: number;
  lng: number;
}

const stateData: StateComplianceData[] = [
  { state: 'Delhi', status: 'Compliant', lat: 28.6139, lng: 77.2090 },
  { state: 'Maharashtra', status: 'Non-Compliant', lat: 19.7515, lng: 75.7139 },
  { state: 'Karnataka', status: 'Compliant', lat: 12.9716, lng: 77.5946 },
  { state: 'Tamil Nadu', status: 'Compliant', lat: 13.0827, lng: 80.2707 },
  { state: 'Gujarat', status: 'Non-Compliant', lat: 23.2156, lng: 72.6369 },
  { state: 'West Bengal', status: 'Not Applicable', lat: 22.5726, lng: 88.3639 },
  { state: 'Rajasthan', status: 'Compliant', lat: 26.9124, lng: 75.7873 },
  { state: 'Uttar Pradesh', status: 'Non-Compliant', lat: 26.8467, lng: 80.9462 },
  { state: 'Kerala', status: 'Compliant', lat: 10.8505, lng: 76.2711 },
  { state: 'Punjab', status: 'Not Applicable', lat: 31.1471, lng: 75.3412 },
];

const getStatusColor = (status: string): string => {
  switch (status) {
    case 'Compliant':
      return '#22c55e';
    case 'Non-Compliant':
      return '#f97316';
    default:
      return '#9ca3af';
  }
};

export const ComplianceStateMap: React.FC = () => {
  const stats = {
    compliant: 13,
    nonCompliant: 10,
    notApplicable: 6,
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold text-[#274472] mb-4">Compliance by State</h2>
      <p className="text-sm text-[#5885af] mb-6">
        Overview of compliance status across Indian states
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <div className="rounded-xl overflow-hidden h-[500px]">
            <MapContainer
              center={[20.5937, 78.9629]}
              zoom={5}
              style={{ height: '100%', width: '100%' }}
              scrollWheelZoom={false}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {stateData.map((state, index) => (
                <CircleMarker
                  key={index}
                  center={[state.lat, state.lng]}
                  radius={10}
                  fillColor={getStatusColor(state.status)}
                  fillOpacity={0.8}
                  stroke={false}
                >
                  <Popup>
                    <div className="p-2">
                      <h3 className="font-semibold text-gray-900">{state.state}</h3>
                      <p className="text-sm text-gray-600 mt-1">Status: {state.status}</p>
                    </div>
                  </Popup>
                </CircleMarker>
              ))}
            </MapContainer>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-[#c3e0e5]/20 rounded-xl p-4">
            <div className="text-2xl font-bold text-[#274472]">{stats.compliant}</div>
            <div className="text-sm text-[#5885af]">Compliant States</div>
          </div>

          <div className="bg-red-50 rounded-xl p-4">
            <div className="text-2xl font-bold text-red-600">{stats.nonCompliant}</div>
            <div className="text-sm text-red-600">Non-Compliant</div>
          </div>

          <div className="bg-[#5885af]/10 rounded-xl p-4">
            <div className="text-2xl font-bold text-[#5885af]">{stats.notApplicable}</div>
            <div className="text-sm text-[#5885af]">Not Applicable</div>
          </div>

          <div className="mt-6 space-y-2">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-[#41729f]"></span>
              <span className="text-sm">Compliant</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-orange-500"></span>
              <span className="text-sm">Non-Compliant</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-[#5885af]"></span>
              <span className="text-sm">Not Applicable</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};