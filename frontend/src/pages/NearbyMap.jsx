import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { renderToString } from 'react-dom/server';
import { MapPin, Plus, Droplet } from 'lucide-react';
import Navbar from '../components/Navbar';
import { locations } from '../data/mockData';

// Fix leaflet default icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
});

const createDivIcon = (iconComponent, bgColor) => {
  const iconStr = renderToString(React.cloneElement(iconComponent, { size: 16, color: 'white', strokeWidth: 2.5 }));
  return L.divIcon({
    html: `<div style="background-color: ${bgColor}; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; border-radius: 50%; box-shadow: 0 4px 6px rgba(0,0,0,0.3); border: 2px solid white;">${iconStr}</div>`,
    className: '',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  });
};

const createCircleIcon = (color) => {
  return L.divIcon({
    html: `<div style="background-color: ${color}; width: 16px; height: 16px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
    className: '',
    iconSize: [16, 16],
    iconAnchor: [8, 8],
    popupAnchor: [0, -8]
  });
};

// Custom icons based on user requirements
const consumerIcon = createDivIcon(<MapPin />, '#3b82f6'); // blue
const hospitalIcon = createDivIcon(<Plus />, '#ef4444'); // red
const bloodbankIcon = createDivIcon(<Droplet />, '#ef4444'); // red
const pharmacyIcon = createDivIcon(<Plus />, '#22c55e'); // green
const donorIcon = createCircleIcon('#ef4444'); // red circle

// Dummy center and data
const center = [28.6139, 77.2090];

const getIconForType = (type) => {
  switch(type) {
    case 'consumer': return consumerIcon;
    case 'hospital': return hospitalIcon;
    case 'bloodbank': return bloodbankIcon;
    case 'pharmacy': return pharmacyIcon;
    case 'donor': return donorIcon;
    default: return consumerIcon;
  }
};

const NearbyMap = () => {
  const [role, setRole] = useState('consumer');
  const [locations, setLocations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedRole = localStorage.getItem('user_role') || 'consumer';
    setRole(storedRole);

    // Fetch both vendors and requests to show on map
    Promise.all([
      fetch('http://localhost:8080/api/vendors').then(res => res.json()),
      fetch('http://localhost:8080/api/requests').then(res => res.json())
    ])
    .then(([vendors, requests]) => {
      const vendorMarkers = vendors.map(v => ({
        id: `v-${v.id}`,
        type: v.type.toLowerCase() === 'pharmacy' ? 'pharmacy' : 'hospital',
        name: v.name,
        pos: [v.latitude || 22.5726, v.longitude || 88.3639],
        contactNumber: v.license || 'Contact Vendor',
        distance: 'Local',
        details: `Type: ${v.type}`
      }));

      const requestMarkers = requests.map(r => ({
        id: `r-${r.id}`,
        type: 'donor', // Using donor icon for requests for now
        name: r.type === 'blood' ? 'Blood Needed' : 'Medicine Needed',
        pos: [r.latitude || 22.5600, r.longitude || 88.3500],
        contactNumber: r.urgency,
        distance: r.location,
        details: `Status: ${r.status}`
      }));

      setLocations([...vendorMarkers, ...requestMarkers]);
      setIsLoading(false);
    })
    .catch(err => {
      console.error("Map fetch failed:", err);
      setIsLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#f3f4f6] text-slate-800 font-sans pt-6 flex flex-col">
      <Navbar role={role} />
      
      <main className="max-w-6xl w-full mx-auto px-6 mt-10 flex-1 flex flex-col pb-10">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden flex flex-col h-full flex-1">
          <div className="p-6 border-b border-slate-100 bg-slate-50 flex-none">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Nearby Facilities & Donors</h2>
            <p className="text-gray-500 font-medium text-sm mb-4">View your proximity to active participants in the real-time emergency health network.</p>
            
            <div className="bg-slate-100/50 p-4 rounded-2xl border border-slate-100 mt-4">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Map Index</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                <div className="flex flex-col items-center justify-center bg-white p-3 rounded-xl shadow-sm border border-slate-100 gap-2 text-center transition-transform hover:-translate-y-1">
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-md"><MapPin size={16} strokeWidth={2.5}/></div>
                  <span className="text-xs font-bold text-slate-700">Consumer (You)</span>
                </div>
                <div className="flex flex-col items-center justify-center bg-white p-3 rounded-xl shadow-sm border border-slate-100 gap-2 text-center transition-transform hover:-translate-y-1">
                  <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white shadow-md"><Plus size={16} strokeWidth={2.5}/></div>
                  <span className="text-xs font-bold text-slate-700">Hospitals</span>
                </div>
                <div className="flex flex-col items-center justify-center bg-white p-3 rounded-xl shadow-sm border border-slate-100 gap-2 text-center transition-transform hover:-translate-y-1">
                  <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white shadow-md"><Droplet size={16} strokeWidth={2.5}/></div>
                  <span className="text-xs font-bold text-slate-700">Bloodbanks</span>
                </div>
                <div className="flex flex-col items-center justify-center bg-white p-3 rounded-xl shadow-sm border border-slate-100 gap-2 text-center transition-transform hover:-translate-y-1">
                  <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white shadow-md"><Plus size={16} strokeWidth={2.5}/></div>
                  <span className="text-xs font-bold text-slate-700">Medical Shops</span>
                </div>
                <div className="flex flex-col items-center justify-center bg-white p-3 rounded-xl shadow-sm border border-slate-100 gap-2 text-center transition-transform hover:-translate-y-1">
                  <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-white shadow-md mb-2 mt-2"></div>
                  <span className="text-xs font-bold text-slate-700">Donors</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="w-full flex-1 relative z-0">
            <MapContainer center={center} zoom={13} scrollWheelZoom={true} style={{ height: '600px', width: '100%' }}>
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {locations.map(loc => (
                <Marker key={loc.id} position={loc.pos} icon={getIconForType(loc.type)}>
                  <Popup className="custom-popup">
                    <div className="p-1 min-w-[200px]">
                      <h3 className="font-bold text-lg text-slate-800 mb-0.5">{loc.name}</h3>
                      <p className="text-[10px] font-extrabold text-blue-500 uppercase tracking-widest mb-3 bg-blue-50 inline-block px-2 py-0.5 rounded-full">{loc.type}</p>
                      
                      <div className="space-y-2 text-sm text-slate-600">
                        {loc.contactNumber && (
                          <div className="flex justify-between border-b border-gray-100 pb-1.5">
                            <span className="text-gray-400">Contact:</span>
                            <span className="font-medium text-slate-800">{loc.contactNumber}</span>
                          </div>
                        )}
                        {loc.bloodType && (
                          <div className="flex justify-between border-b border-gray-100 pb-1.5">
                            <span className="text-gray-400">Blood Type:</span>
                            <span className="font-bold text-red-500">{loc.bloodType}</span>
                          </div>
                        )}
                        {loc.bedsAvailable !== undefined && (
                          <div className="flex justify-between border-b border-gray-100 pb-1.5">
                            <span className="text-gray-400">Beds:</span>
                            <span className="font-bold text-green-600">{loc.bedsAvailable} available</span>
                          </div>
                        )}
                        {loc.distance && (
                          <div className="flex justify-between pt-0.5">
                            <span className="text-gray-400">Distance:</span>
                            <span className="font-bold text-slate-800">{loc.distance}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NearbyMap;
