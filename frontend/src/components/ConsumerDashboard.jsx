import React, { useState } from 'react';
import { Activity, Droplet, Pill, MapPin } from 'lucide-react';
import CreateRequestModal from './CreateRequestModal';
import { locations } from '../data/mockData';

const ConsumerDashboard = ({ userName }) => {
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  
  const [recentRequests, setRecentRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    // Fetch requests from backend for User 1 (mocking logged in user)
    fetch('http://localhost:8080/api/requests/user/1')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch requests');
        return res.json();
      })
      .then(data => {
        // Map backend schema (id, type, status, urgency, location) to frontend fields
        const mappedRequests = data.map(req => ({
          id: req.id,
          type: req.type.toLowerCase(),
          title: req.type.toLowerCase() === 'blood' ? 'Blood Request' : 'Medicine Request',
          location: req.location || 'Unknown location',
          status: req.status || 'Pending',
          time: req.urgency || 'Normal'
        }));
        // Show most recent 5
        setRecentRequests(mappedRequests.reverse().slice(0, 5));
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Integration error:", err);
        setIsLoading(false);
      });
  }, []);

  const [nearbyVendorResult, setNearbyVendorResult] = useState(null);
  const [chosenVendor, setChosenVendor] = useState(null);
  const [choosingVendorId, setChoosingVendorId] = useState(null);

  const handleAddRequest = (newRequest) => {
    const userId = parseInt(localStorage.getItem('user_id') || '1');
    let mappedType = 'blood';
    if (newRequest.type === 'medicine' || newRequest.title?.toLowerCase().includes('medicine')) mappedType = 'medicine';

    const payload = {
      user: { id: userId },
      type: mappedType,
      status: 'Pending',
      urgency: newRequest.time || 'Normal',
      location: newRequest.location || 'Unknown location',
      details: newRequest.details || '',
      // Use user's stored location or default Park Street coords
      latitude: parseFloat(localStorage.getItem('user_lat') || '22.5535'),
      longitude: parseFloat(localStorage.getItem('user_lon') || '88.3512'),
    };

    fetch('http://localhost:8080/api/requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    .then(res => res.json())
    .then(data => {
      // data is now RequestResponseDTO: { request: {...}, nearestVendors: [...] }
      const req = data.request || data; // fallback if old format
      const addedRequest = {
        id: req.id,
        type: req.type?.toLowerCase(),
        title: newRequest.title,
        location: req.location,
        status: req.status,
        time: req.urgency
      };
      setRecentRequests(prev => [addedRequest, ...prev].slice(0, 5));

      // Show nearest vendor results
      if (data.nearestVendors && data.nearestVendors.length > 0) {
        setNearbyVendorResult({
          requestId: req.id,
          requestTitle: newRequest.title,
          vendors: data.nearestVendors
        });
        // Auto-dismiss after 12 seconds
        setTimeout(() => setNearbyVendorResult(null), 12000);
      }
    })
    .catch(err => console.error("POST failed:", err));
  };

  const handleChooseVendor = (vendor) => {
    if (!nearbyVendorResult?.requestId) return;
    const consumerId = parseInt(localStorage.getItem('user_id') || '1');
    setChoosingVendorId(vendor.id);

    fetch('http://localhost:8080/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        requestId: nearbyVendorResult.requestId,
        vendorId: vendor.id,
        consumerId
      })
    })
    .then(res => res.json())
    .then(() => {
      setChosenVendor(vendor);
      setChoosingVendorId(null);
      // Auto-dismiss after 15s
      setTimeout(() => { setNearbyVendorResult(null); setChosenVendor(null); }, 15000);
    })
    .catch(err => { console.error('Order failed:', err); setChoosingVendorId(null); });
  };

  const handleCancelRequest = (id) => {
    // Delete from backend API
    fetch(`http://localhost:8080/api/requests/${id}`, { method: 'DELETE' })
      .then(res => {
        if (res.ok) {
          setRecentRequests(prev => prev.filter(req => req.id !== id));
        }
      })
      .catch(err => console.error("Cancel failed:", err));
  };

  // Dynamically calculate stats based on state & mock map data
  const activeBloodRequestsCount = recentRequests.filter(req => req.type === 'blood').length;
  const activeMedicineRequestsCount = recentRequests.filter(req => req.type === 'medicine').length;
  const nearbyParticipantsCount = locations.filter(loc => loc.type !== 'consumer').length;

  return (
    <>
      {/* Welcome Section */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, <span className="text-brand-blue">{userName}</span>
        </h1>
        <p className="text-gray-500 font-medium">Here is an overview of nearby medical activity</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {/* Blood Requests */}
        <div className="bg-white rounded-2xl p-6 flex items-center gap-5 shadow-sm border border-gray-100">
          <div className="w-16 h-16 rounded-2xl bg-orange-50 text-bright-orange flex items-center justify-center">
            <Droplet size={28} />
          </div>
          <div>
            <p className="text-3xl font-bold mb-1">{activeBloodRequestsCount}</p>
            <p className="text-sm font-medium text-gray-500">Active Blood Requests</p>
          </div>
        </div>

        {/* Medicine Requests */}
        <div className="bg-white rounded-2xl p-6 flex items-center gap-5 shadow-sm border border-gray-100">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 text-brand-blue flex items-center justify-center">
            <Pill size={28} />
          </div>
          <div>
            <p className="text-3xl font-bold mb-1">{activeMedicineRequestsCount}</p>
            <p className="text-sm font-medium text-gray-500">Medicine Requests</p>
          </div>
        </div>

        {/* Nearby Donors */}
        <div className="bg-white rounded-2xl p-6 flex items-center gap-5 shadow-sm border border-gray-100">
          <div className="w-16 h-16 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center">
            <MapPin size={28} />
          </div>
          <div>
            <p className="text-3xl font-bold mb-1">{nearbyParticipantsCount}</p>
            <p className="text-sm font-medium text-gray-500">Nearby Donors/Vendors</p>
          </div>
        </div>
      </div>

      {/* Nearby Vendor Results Panel */}
      {nearbyVendorResult && (
        <div className="mb-8 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-6 shadow-sm animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse inline-block"></span>
                <h3 className="font-bold text-green-800 text-lg">
                  {chosenVendor ? '✅ Order Placed!' : 'Select a Nearby Vendor'}
                </h3>
              </div>
              <p className="text-green-700 text-sm font-medium">For: <span className="font-bold">{nearbyVendorResult.requestTitle}</span></p>
              {chosenVendor && (
                <p className="text-green-600 text-sm mt-1 font-medium">
                  Your order has been sent to <strong>{chosenVendor.name}</strong>. They will contact you shortly.
                </p>
              )}
            </div>
            <button onClick={() => { setNearbyVendorResult(null); setChosenVendor(null); }} className="text-green-400 hover:text-green-700 text-xl font-bold leading-none">×</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {nearbyVendorResult.vendors.map((nv, idx) => {
              const isChosen = chosenVendor?.id === nv.vendor.id;
              const isLoading = choosingVendorId === nv.vendor.id;
              return (
                <div key={idx} className={`bg-white rounded-xl p-4 border shadow-sm flex flex-col gap-3 transition-all ${
                  isChosen ? 'border-green-400 ring-2 ring-green-300' : 'border-green-100'
                }`}>
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl shrink-0 ${nv.vendor.type === 'Blood Bank' ? 'bg-red-50' : 'bg-blue-50'}`}>
                      {nv.vendor.type === 'Blood Bank' ? '🩸' : '💊'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-slate-800 truncate">{nv.vendor.name}</p>
                      <p className="text-xs text-gray-500 font-medium">{nv.vendor.type}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded-full">
                          📍 {nv.distanceKm} km away
                        </span>
                        {nv.vendor.availabilityStatus && (
                          <span className="text-xs bg-emerald-100 text-emerald-700 font-bold px-2 py-0.5 rounded-full">Available</span>
                        )}
                      </div>
                    </div>
                    <span className="text-2xl font-black text-green-300">#{idx + 1}</span>
                  </div>
                  {!chosenVendor && (
                    <button
                      onClick={() => handleChooseVendor(nv.vendor)}
                      disabled={!!choosingVendorId}
                      className={`w-full py-2.5 rounded-lg text-white text-sm font-bold transition-all ${
                        isLoading
                          ? 'bg-gray-300 cursor-wait'
                          : 'bg-brand-blue hover:bg-blue-700 shadow-md shadow-blue-500/20'
                      }`}
                    >
                      {isLoading ? 'Sending Order...' : '✓ Choose This Vendor'}
                    </button>
                  )}
                  {isChosen && (
                    <div className="w-full py-2 rounded-lg bg-green-100 text-green-700 text-sm font-bold text-center">
                      ✅ Order Sent
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="bg-transparent mb-6 flex justify-between items-end">
        <h2 className="text-2xl font-bold">Recent Requests</h2>
        <button 
          onClick={() => setIsRequestModalOpen(true)}
          className="bg-brand-blue hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-md transition-colors"
        >
          Create New Request
        </button>
      </div>

      <div className="space-y-4">
        {recentRequests.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-gray-100 italic text-gray-400">
            No active requests at the moment.
          </div>
        ) : (
          recentRequests.map(req => (
            <div key={req.id} className="bg-white rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between shadow-sm border border-gray-100 gap-4">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 shrink-0 rounded-full flex items-center justify-center ${req.type === 'blood' ? 'bg-orange-50 text-bright-orange' : 'bg-blue-50 text-brand-blue'}`}>
                  {req.type === 'blood' ? <Droplet size={20} fill="currentColor" /> : <Pill size={20} fill="currentColor" />}
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-lg mb-0.5">{req.title}</p>
                  <div className="flex items-center gap-1.5 text-sm text-gray-500 font-medium">
                    <MapPin size={14} /> {req.location}
                  </div>
                </div>
              </div>
              <div className="w-full md:w-auto flex md:flex-col items-center justify-between md:items-end gap-2 md:mt-0 mt-2">
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${req.status === 'Pending' ? 'bg-yellow-50 text-yellow-600' : 'bg-green-50 text-green-600'}`}>
                    {req.status}
                  </span>
                  <button 
                    onClick={() => handleCancelRequest(req.id)}
                    className="text-xs text-red-500 hover:text-red-700 hover:bg-red-50 px-2 py-1 rounded transition-colors font-bold"
                  >
                    Cancel
                  </button>
                </div>
                <span className="text-xs text-gray-400 font-medium flex items-center gap-1"><Activity size={12}/> {req.time}</span>
              </div>
            </div>
          ))
        )}
      </div>

      <CreateRequestModal 
        isOpen={isRequestModalOpen} 
        onClose={() => setIsRequestModalOpen(false)} 
        onAddRequest={handleAddRequest}
      />
    </>
  );
};

export default ConsumerDashboard;
