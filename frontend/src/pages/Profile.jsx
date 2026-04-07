import React, { useEffect, useState } from 'react';
import { ArrowLeft, Save, Edit3, UserCircle, MapPin, Phone, Mail, Droplet, HeartPulse, Stethoscope, Building2, LogOut, Activity } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('consumer');
  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  
  // Consumer State
  const [consumerData, setConsumerData] = useState({
    firstName: 'Alex',
    surname: 'Demo',
    age: '28',
    weight: '72',
    height: '175',
    bloodGroup: 'O+',
    chronicDisease: 'None declared',
    address: '123 Health Ave, Wellness City',
    phone: '9876543210',
    email: 'alex.demo@example.com',
    gender: 'Male',
    donateBlood: true
  });

  // Vendor State
  const [vendorData, setVendorData] = useState({
    vendorName: 'City Hospital Blood Bank',
    registrationId: 'REG-9923K-2026',
    ownerFirstName: 'Sarah',
    ownerSurname: 'Connor',
    contactNumber: '9876543210',
    email: 'admin@cityhospital.com',
    address: '456 Emergency Blvd, Medical District'
  });

  useEffect(() => {
    const storedRole = localStorage.getItem('user_role') || 'consumer';
    const storedName = localStorage.getItem('user_name');
    setRole(storedRole);
    if (storedName && storedRole === 'consumer') {
      setConsumerData(prev => ({ ...prev, firstName: storedName }));
    }
  }, []);

  const handleConsumerChange = (e) => {
    const { name, value, type, checked } = e.target;
    setConsumerData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleVendorChange = (e) => {
    const { name, value } = e.target;
    setVendorData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setIsEditing(false);
  };

  const handleSignOut = () => {
    localStorage.removeItem('user_role');
    localStorage.removeItem('user_name');
    navigate('/');
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  };

  // Extract variables for easy rendering
  const activeName = role === 'consumer' ? `${consumerData.firstName} ${consumerData.surname}` : vendorData.vendorName;
  const activePhone = role === 'consumer' ? consumerData.phone : vendorData.contactNumber;
  const activeEmail = role === 'consumer' ? consumerData.email : vendorData.email;

  return (
    <div className="min-h-screen bg-[#f3f4f6] font-sans pt-6 pb-12">
      {/* Dynamic Header Toolbar */}
      <nav className={`max-w-6xl mx-auto px-8 py-4 rounded-3xl shadow-sm border border-white/20 flex flex-wrap items-center justify-between text-white transition-colors duration-500 mb-8 ${role === 'vendor' ? 'bg-gradient-to-r from-bright-orange to-orange-600' : 'bg-gradient-to-r from-brand-blue to-[#457B9D]'}`}>
        <div className="flex items-center gap-4">
          <Link to="/home" className="text-white/80 hover:text-white transition-colors drop-shadow-md">
            <ArrowLeft size={28} />
          </Link>
          <h1 className="text-2xl font-bold tracking-wide">My Profile</h1>
        </div>
        <div className="text-sm font-extrabold bg-white/20 px-5 py-2 rounded-full uppercase tracking-widest backdrop-blur-sm border border-white/20 shadow-inner">
          {role}
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 mt-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* LEFT SIDEBAR - Quick Profile Overview */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col items-center relative overflow-hidden">
              {/* Decorative background circle */}
              <div className={`absolute -top-16 -right-16 w-32 h-32 rounded-full opacity-10 ${role === 'vendor' ? 'bg-bright-orange' : 'bg-brand-blue'}`}></div>
              
              <div className="relative group cursor-pointer w-32 h-32 mb-6">
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageUpload} 
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                  title="Upload Profile Picture"
                />
                
                {profileImage ? (
                  <img src={profileImage} alt="Profile" className="w-32 h-32 rounded-full object-cover shadow-inner border-4 border-white z-0 relative" />
                ) : (
                  <div className={`w-32 h-32 rounded-full flex items-center justify-center shadow-inner z-0 relative ${role === 'vendor' ? 'bg-orange-50 text-bright-orange' : 'bg-blue-50 text-brand-blue'}`}>
                    {role === 'vendor' ? <Building2 size={56} strokeWidth={1.5} /> : <UserCircle size={64} strokeWidth={1.5} />}
                  </div>
                )}
                
                {/* Hover overlay indicator */}
                <div className="absolute inset-0 rounded-full bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-0 pointer-events-none">
                  <span className="text-white text-xs font-bold text-center px-2">Change Photo</span>
                </div>
              </div>
              
              <h2 className="text-2xl font-bold text-center text-slate-800 mb-1 leading-tight">{activeName}</h2>
              <p className={`text-sm font-semibold mb-6 ${role === 'vendor' ? 'text-bright-orange' : 'text-brand-blue'}`}>
                {role === 'consumer' ? 'Patient / Consumer' : 'Registered Vendor'}
              </p>

              <div className="w-full space-y-4">
                <div className="flex items-center gap-3 text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <Phone size={18} className="text-gray-400" />
                  <span className="font-medium text-sm">{activePhone || 'Not provided'}</span>
                </div>
                {role === 'consumer' ? (
                  <div className="flex items-center gap-3 text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <Mail size={18} className="text-gray-400" />
                    <span className="font-medium text-sm truncate">{activeEmail || 'Not provided'}</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <UserCircle size={18} className="text-gray-400" />
                    <span className="font-medium text-sm truncate">{vendorData.ownerFirstName} {vendorData.ownerSurname}</span>
                  </div>
                )}
                <div className="flex items-start gap-3 text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <MapPin size={18} className="text-gray-400 shrink-0 mt-0.5" />
                  <span className="font-medium text-sm leading-relaxed">{role === 'consumer' ? consumerData.address : vendorData.address}</span>
                </div>
              </div>

              {!isEditing && (
                <div className="w-full space-y-3 mt-8">
                  <button 
                    onClick={() => setIsEditing(true)} 
                    className={`w-full py-3.5 rounded-xl text-white font-bold text-base transition-all flex justify-center items-center gap-2 shadow-lg hover:-translate-y-0.5 ${role === 'vendor' ? 'bg-bright-orange hover:bg-orange-700 shadow-orange-500/30' : 'bg-brand-blue hover:bg-blue-700 shadow-blue-500/30'}`}
                  >
                    <Edit3 size={18} /> Edit Profile
                  </button>
                  <button 
                    onClick={handleSignOut} 
                    className="w-full py-3.5 rounded-xl text-slate-600 font-bold text-base bg-slate-100 hover:bg-orange-50 hover:text-bright-orange transition-all flex justify-center items-center gap-2 shadow-sm"
                  >
                    <LogOut size={18} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT CONTENT - Detailed Information Form / View */}
          <div className="w-full lg:w-2/3">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 h-full">
              
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
                <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                  {role === 'consumer' ? <HeartPulse className="text-brand-blue" /> : <Stethoscope className="text-bright-orange" />}
                  {role === 'consumer' ? 'Clinical Profile' : 'Business Essentials'}
                </h2>
                {isEditing && (
                  <span className="text-sm font-semibold bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full animate-pulse">Edit Mode</span>
                )}
              </div>

              {/* READ ONLY VIEW */}
              {!isEditing ? (
                 <div className="space-y-8 animate-in fade-in duration-300">
                    {role === 'consumer' ? (
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                           <p className="text-xs text-gray-400 font-bold uppercase mb-1">Age</p>
                           <p className="font-bold text-lg text-slate-800">{consumerData.age || '--'} yrs</p>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                           <p className="text-xs text-gray-400 font-bold uppercase mb-1">Gender</p>
                           <p className="font-bold text-lg text-slate-800">{consumerData.gender || '--'}</p>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                           <p className="text-xs text-gray-400 font-bold uppercase mb-1">Blood Group</p>
                           <p className="font-bold text-lg text-bright-orange">{consumerData.bloodGroup || '--'}</p>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                           <p className="text-xs text-gray-400 font-bold uppercase mb-1">Weight</p>
                           <p className="font-bold text-lg text-slate-800">{consumerData.weight || '--'} kg</p>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                           <p className="text-xs text-gray-400 font-bold uppercase mb-1">Height</p>
                           <p className="font-bold text-lg text-slate-800">{consumerData.height || '--'} cm</p>
                        </div>
                        <div className="col-span-2 md:col-span-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                           <p className="text-xs text-gray-400 font-bold uppercase mb-1">Chronic Diseases / Medical History</p>
                           <p className="font-bold text-base text-slate-800">{consumerData.chronicDisease || 'None reported'}</p>
                        </div>
                        
                        <div className={`col-span-2 md:col-span-3 mt-4 p-5 rounded-2xl border flex items-center gap-4 ${consumerData.donateBlood ? 'bg-orange-50 border-orange-100' : 'bg-gray-50 border-gray-200'}`}>
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${consumerData.donateBlood ? 'bg-orange-100 text-bright-orange' : 'bg-gray-200 text-gray-400'}`}>
                            <Droplet size={24} fill={consumerData.donateBlood ? "currentColor" : "none"} />
                          </div>
                          <div>
                            <p className={`font-bold text-lg ${consumerData.donateBlood ? 'text-bright-orange' : 'text-gray-500'}`}>
                              {consumerData.donateBlood ? 'Registered Blood Donor' : 'Not Registered for Emergency Blood Donation'}
                            </p>
                            {consumerData.donateBlood && <p className="text-sm text-orange-700/70 font-medium tracking-tight">Active for immediate proximity alerts when life-saving drops are needed.</p>}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                           <p className="text-xs text-gray-400 font-bold uppercase mb-1">Vendor Name</p>
                           <p className="font-bold text-lg text-slate-800">{vendorData.vendorName}</p>
                        </div>
                        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                           <p className="text-xs text-gray-400 font-bold uppercase mb-1">Owner Name</p>
                           <p className="font-bold text-lg text-slate-800">{vendorData.ownerFirstName} {vendorData.ownerSurname}</p>
                        </div>
                        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                           <p className="text-xs text-gray-400 font-bold uppercase mb-1">Registration ID</p>
                           <p className="font-mono font-bold text-lg text-slate-800 tracking-wide">{vendorData.registrationId || 'PENDING'}</p>
                        </div>
                        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                           <p className="text-xs text-gray-400 font-bold uppercase mb-1">Contact Number</p>
                           <p className="font-bold text-lg text-slate-800">{vendorData.contactNumber}</p>
                        </div>
                        <div className="md:col-span-2 bg-slate-50 p-5 rounded-2xl border border-slate-100">
                           <p className="text-xs text-gray-400 font-bold uppercase mb-1">Address</p>
                           <p className="font-bold text-lg text-slate-800">{vendorData.address}</p>
                        </div>
                         <div className="md:col-span-2 bg-indigo-50 p-5 rounded-2xl border border-indigo-100 flex items-center gap-4 mt-2">
                          <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                            <Activity size={24} />
                          </div>
                          <div>
                            <p className="font-bold text-lg text-indigo-900">Verified Health Partner</p>
                            <p className="text-sm text-indigo-700/80 font-medium tracking-tight">Your facility is actively monitoring local emergency and medicine requests.</p>
                          </div>
                        </div>
                      </div>
                    )}
                 </div>
              ) : (

              /* EDIT MODE VIEW */
              <form onSubmit={handleSave} className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                {role === 'consumer' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-bold text-gray-600 mb-1.5 ml-1">First Name</label>
                      <input type="text" name="firstName" value={consumerData.firstName} onChange={handleConsumerChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-blue bg-slate-50 focus:bg-white transition-colors" required />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-600 mb-1.5 ml-1">Surname</label>
                      <input type="text" name="surname" value={consumerData.surname} onChange={handleConsumerChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-blue bg-slate-50 focus:bg-white transition-colors" required />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-600 mb-1.5 ml-1">Age</label>
                      <input type="number" name="age" value={consumerData.age} onChange={handleConsumerChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-blue bg-slate-50 focus:bg-white transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-600 mb-1.5 ml-1">Gender</label>
                      <select name="gender" value={consumerData.gender} onChange={handleConsumerChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-blue bg-slate-50 focus:bg-white transition-colors">
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-600 mb-1.5 ml-1">Weight (kg)</label>
                      <input type="number" name="weight" value={consumerData.weight} onChange={handleConsumerChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-blue bg-slate-50 focus:bg-white transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-600 mb-1.5 ml-1">Height (cm)</label>
                      <input type="number" name="height" value={consumerData.height} onChange={handleConsumerChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-blue bg-slate-50 focus:bg-white transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-600 mb-1.5 ml-1">Blood Group</label>
                      <select name="bloodGroup" value={consumerData.bloodGroup} onChange={handleConsumerChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-blue bg-slate-50 focus:bg-white transition-colors">
                        <option value="">Select</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-600 mb-1.5 ml-1">Phone Number</label>
                      <input type="tel" name="phone" value={consumerData.phone} onChange={handleConsumerChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-blue bg-slate-50 focus:bg-white transition-colors" required />
                    </div>
                    <div className="md:col-span-2">
                       <label className="block text-sm font-bold text-gray-600 mb-1.5 ml-1">Chronic Diseases / Medical History</label>
                       <textarea name="chronicDisease" rows="2" placeholder="Describe any chronic conditions like Asthma, Diabetes, etc. (Leave blank if none)" value={consumerData.chronicDisease} onChange={handleConsumerChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-blue bg-slate-50 focus:bg-white transition-colors"></textarea>
                    </div>
                    <div className="md:col-span-2">
                       <label className="block text-sm font-bold text-gray-600 mb-1.5 ml-1">Email <span className="text-gray-400 font-normal">(Optional)</span></label>
                       <input type="email" name="email" value={consumerData.email} onChange={handleConsumerChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-blue bg-slate-50 focus:bg-white transition-colors" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-bold text-gray-600 mb-1.5 ml-1">Address</label>
                      <textarea name="address" rows="2" value={consumerData.address} onChange={handleConsumerChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-blue bg-slate-50 focus:bg-white transition-colors"></textarea>
                    </div>
                    <div className="md:col-span-2 pt-2">
                      <label className="flex items-center gap-4 cursor-pointer p-5 bg-orange-50/50 rounded-2xl border border-orange-100 hover:bg-orange-50 transition-colors group">
                        <input type="checkbox" name="donateBlood" checked={consumerData.donateBlood} onChange={handleConsumerChange} className="w-6 h-6 text-bright-orange rounded-md border-orange-200 focus:ring-bright-orange cursor-pointer" />
                        <span className="font-bold text-orange-900 select-none text-lg">I am willing to donate blood in case of a local emergency</span>
                      </label>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-bold text-gray-600 mb-1.5 ml-1">Vendor/Business Name</label>
                      <input type="text" name="vendorName" value={vendorData.vendorName} onChange={handleVendorChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-bright-orange bg-slate-50 focus:bg-white transition-colors" required />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-bold text-gray-600 mb-1.5 ml-1">Vendor Registration ID</label>
                      <input type="text" name="registrationId" value={vendorData.registrationId} onChange={handleVendorChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-bright-orange bg-slate-50 focus:bg-white transition-colors font-mono font-bold text-lg" required />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-600 mb-1.5 ml-1">Owner First Name</label>
                      <input type="text" name="ownerFirstName" value={vendorData.ownerFirstName} onChange={handleVendorChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-bright-orange bg-slate-50 focus:bg-white transition-colors" required />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-600 mb-1.5 ml-1">Owner Surname</label>
                      <input type="text" name="ownerSurname" value={vendorData.ownerSurname} onChange={handleVendorChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-bright-orange bg-slate-50 focus:bg-white transition-colors" required />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-600 mb-1.5 ml-1">Contact Number</label>
                      <input type="tel" name="contactNumber" value={vendorData.contactNumber} onChange={handleVendorChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-bright-orange bg-slate-50 focus:bg-white transition-colors" required />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-600 mb-1.5 ml-1">Email Address</label>
                      <input type="email" name="email" value={vendorData.email} onChange={handleVendorChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-bright-orange bg-slate-50 focus:bg-white transition-colors" required />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-bold text-gray-600 mb-1.5 ml-1">Full Facility Address</label>
                      <textarea name="address" rows="3" value={vendorData.address} onChange={handleVendorChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-bright-orange bg-slate-50 focus:bg-white transition-colors" required></textarea>
                    </div>
                  </div>
                )}

                <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end gap-4">
                  <button type="button" onClick={() => setIsEditing(false)} className="px-6 py-3 rounded-xl font-bold text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors">
                     Cancel
                  </button>
                  <button type="submit" className={`text-white font-bold py-3 px-8 rounded-xl shadow-lg transition-all flex items-center gap-2 hover:-translate-y-0.5 ${role === 'vendor' ? 'bg-bright-orange hover:bg-orange-700 shadow-orange-500/30' : 'bg-brand-blue hover:bg-blue-700 shadow-blue-500/30'}`}>
                    <Save size={20} /> Save Changes
                  </button>
                </div>
              </form>
              )}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Profile;
