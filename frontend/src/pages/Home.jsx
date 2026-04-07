import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Bell, User } from 'lucide-react';
import Navbar from '../components/Navbar';
import ConsumerDashboard from '../components/ConsumerDashboard';
import VendorDashboard from '../components/VendorDashboard';

const Home = () => {
  const [userName, setUserName] = useState('Alex');
  const [role, setRole] = useState('consumer');

  useEffect(() => {
    const storedName = localStorage.getItem('user_name');
    const storedRole = localStorage.getItem('user_role') || 'consumer';
    
    if (storedName) {
      setUserName(storedName);
    }
    setRole(storedRole);
  }, []);

  return (
    <div className="min-h-screen bg-[#f3f4f6] text-slate-800 font-sans pt-6">
      <Navbar role={role} />

      <main className="max-w-6xl mx-auto px-6 mt-10">
        {role === 'consumer' ? (
          <ConsumerDashboard userName={userName} />
        ) : (
          <VendorDashboard userName={userName} />
        )}
      </main>
    </div>
  );
};

export default Home;
