import React, { useState } from 'react';
import { Pill, Droplet, Store, UserPlus, HeartPulse, Building2, MapPin, X } from 'lucide-react';

const CreateRequestModal = ({ isOpen, onClose, onAddRequest }) => {
  const [requestType, setRequestType] = useState('medicine'); // 'medicine' or 'blood'

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    let newRequest;
    if (requestType === 'medicine') {
      const medicineName = formData.get('medicineName');
      newRequest = {
        id: Date.now(),
        type: 'medicine',
        details: medicineName,
        title: `${medicineName} x${formData.get('quantity')}`,
        location: formData.get('vendorPreference') || 'Any nearby pharmacy',
        status: 'Pending',
        time: 'Just now'
      };
    } else {
      const bloodType = formData.get('bloodType');
      newRequest = {
        id: Date.now(),
        type: 'blood',
        details: bloodType,
        title: `${bloodType} Blood Needed (${formData.get('unitsNeeded')} units)`,
        location: formData.get('targetHospital'),
        status: 'Pending',
        time: 'Just now'
      };
    }
    
    if (onAddRequest) onAddRequest(newRequest);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-xl overflow-hidden relative animate-in fade-in zoom-in duration-300">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-slate-800 transition-colors p-2 rounded-full hover:bg-slate-100"
        >
          <X size={20} />
        </button>

        {/* Header Section */}
        <div className={`p-8 pb-6 transition-colors duration-500 ${requestType === 'medicine' ? 'bg-gradient-to-r from-brand-blue to-blue-600 text-white' : 'bg-gradient-to-r from-red-500 to-red-600 text-white'}`}>
          <h2 className="text-2xl font-bold mb-1">Create New Request</h2>
          <p className="text-white/80 font-medium text-sm">Please provide the details for your emergency request.</p>
        </div>

        {/* Form Section */}
        <div className="p-8 pt-6">
          
          {/* Toggle Type */}
          <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
            <button
              onClick={() => setRequestType('medicine')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${
                requestType === 'medicine' 
                  ? 'bg-white text-brand-blue shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Pill size={16} /> Medicine
            </button>
            <button
              onClick={() => setRequestType('blood')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${
                requestType === 'blood' 
                  ? 'bg-white text-red-500 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Droplet size={16} /> Blood
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {requestType === 'medicine' ? (
              <>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Medicine Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                      <Pill size={18} />
                    </div>
                    <input 
                      type="text" 
                      name="medicineName"
                      placeholder="e.g. Paracetamol 500mg" 
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-blue/50 focus:bg-white transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Quantity</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                      <UserPlus size={18} />
                    </div>
                    <input 
                      type="number" 
                      name="quantity"
                      placeholder="Number of strips/vials" 
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-blue/50 focus:bg-white transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Shop Vendor Preference <span className="text-[10px] text-gray-400 normal-case">(optional)</span></label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                      <Store size={18} />
                    </div>
                    <input 
                      type="text" 
                      name="vendorPreference"
                      placeholder="Any nearby pharmacy" 
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-blue/50 focus:bg-white transition-all"
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Blood Type</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-red-400">
                      <Droplet size={18} fill="currentColor"/>
                    </div>
                    <select 
                      name="bloodType"
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:bg-white transition-all appearance-none"
                      required
                      defaultValue=""
                    >
                      <option value="" disabled>Select Blood Type</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Units Needed</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                      <HeartPulse size={18} />
                    </div>
                    <input 
                      type="number" 
                      name="unitsNeeded"
                      placeholder="Number of units" 
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:bg-white transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Target Hospital / Bloodbank</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                      <Building2 size={18} />
                    </div>
                    <input 
                      type="text" 
                      name="targetHospital"
                      placeholder="Specify facility name" 
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:bg-white transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Hospital Bed Required?</label>
                  <div className="relative">
                     <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                      <MapPin size={18} />
                    </div>
                    <select 
                      name="bedRequired"
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:bg-white transition-all appearance-none"
                    >
                      <option value="no">No, Just Blood Required</option>
                      <option value="yes">Yes, Need Bed Booking</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            <button 
              type="submit"
              className={`w-full mt-4 py-3.5 rounded-xl text-white font-bold text-sm shadow-lg transition-transform hover:-translate-y-0.5 ${
                requestType === 'medicine' 
                  ? 'bg-brand-blue hover:bg-blue-600 shadow-blue-500/30' 
                  : 'bg-red-500 hover:bg-red-600 shadow-red-500/30'
              }`}
            >
              Submit {requestType === 'medicine' ? 'Medicine' : 'Blood'} Request
            </button>
          </form>

        </div>
      </div>
    </div>
  );
};

export default CreateRequestModal;
