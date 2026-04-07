import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, Bell, User } from 'lucide-react';

const Navbar = ({ role }) => {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <nav className={`max-w-6xl mx-auto px-8 py-4 rounded-3xl flex items-center justify-between shadow-sm border border-white/20 transition-colors duration-500 ${role === 'vendor' ? 'bg-gradient-to-r from-bright-orange to-orange-600 text-white' : 'bg-white text-slate-800'}`}>
      <div className="flex items-center gap-12">
        <Link to="/home" className={`flex items-center gap-2 font-bold text-xl ${role === 'vendor' ? 'text-white' : 'text-brand-blue'}`}>
          <Activity size={24} />
          <span>Health Q</span>
        </Link>
        <div className={`hidden md:flex gap-6 text-sm font-bold ${role === 'vendor' ? 'text-white/80' : 'text-gray-500'}`}>
          <Link 
            to="/home" 
            className={`transition-colors ${currentPath === '/home' ? (role === 'vendor' ? 'text-white' : 'text-brand-blue') : (role === 'vendor' ? 'hover:text-white' : 'hover:text-gray-900')}`}
          >
            Dashboard
          </Link>
          <a href="#" className={`transition-colors ${role === 'vendor' ? 'hover:text-white' : 'hover:text-gray-900'}`}>Emergency</a>
          <Link 
            to="/nearby" 
            className={`transition-colors ${currentPath === '/nearby' ? (role === 'vendor' ? 'text-white' : 'text-brand-blue') : (role === 'vendor' ? 'hover:text-white' : 'hover:text-gray-900')}`}
          >
            Nearby Vendors
          </Link>
        </div>
      </div>
      <div className={`flex items-center gap-6 ${role === 'vendor' ? 'text-white/80' : 'text-gray-400'}`}>
        <button className={`transition-colors ${role === 'vendor' ? 'hover:text-white' : 'hover:text-gray-700'}`}>
          <Bell size={20} />
        </button>
        <Link to="/profile" className={`transition-colors ${role === 'vendor' ? 'hover:text-white' : 'hover:text-gray-700'}`}>
          <User size={20} />
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
