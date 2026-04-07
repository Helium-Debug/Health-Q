import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('consumer');
  const [mode, setMode] = useState('login');
  
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [email, setEmail] = useState('');
  const [regId, setRegId] = useState('');
  const [error, setError] = useState('');

  const handleSendOtp = (e) => {
    e.preventDefault();
    setError('');
    
    fetch('http://localhost:8080/api/auth/send-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone })
    })
    .then(res => {
      if (res.ok) {
        setOtpSent(true);
      } else {
        throw new Error('Failed to send OTP');
      }
    })
    .catch(err => setError(err.message));
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    setError('');

    const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
    const body = mode === 'login' 
      ? { phone, otp, role } 
      : { name, phone, email, role, license: regId, otp };

    fetch(`http://localhost:8080${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })
    .then(res => {
      if (res.ok) return res.json();
      return res.text().then(text => { throw new Error(text) });
    })
    .then(user => {
      localStorage.setItem('user_id', user.id);
      localStorage.setItem('user_name', user.name);
      localStorage.setItem('user_role', user.role);
      navigate('/home');
    })
    .catch(err => setError(err.message));
  };

  return (
    <div className="min-h-screen flex text-slate-800 bg-slate-50">
      {/* LEFT SIDE - Branding */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-slate-900 to-brand-blue text-white flex-col justify-center items-center p-12">
        <div className="max-w-md">
          <h1 className="text-6xl font-extrabold mb-4 tracking-tight flex items-center gap-3">
             <span className="text-bright-orange">HEALTH</span> Q
          </h1>
          <h2 className="text-3xl font-light mb-8 text-blue-200">
            Answering Care with Innovation
          </h2>
          <p className="text-lg opacity-90 leading-relaxed mb-8">
            A unified platform connecting you with emergency blood donors, vital medicines, and priority hospital beds exactly when every second counts.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20">
              <span className="block text-2xl mb-2">🩸</span>
              <p className="font-semibold">Blood Bank</p>
            </div>
            <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20">
              <span className="block text-2xl mb-2">💊</span>
              <p className="font-semibold">Pharmacies</p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - Auth Forms */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 bg-slate-100">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
          
          <div className="flex p-1 bg-gray-100 rounded-xl mb-8">
            <button
              onClick={() => { setRole('consumer'); setMode('login'); setError(''); }}
              className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${
                role === 'consumer' ? 'bg-white shadow text-brand-blue' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              For Consumers
            </button>
            <button
              onClick={() => { setRole('vendor'); setMode('login'); setError(''); }}
              className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${
                role === 'vendor' ? 'bg-bright-orange shadow text-white' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              For Vendors
            </button>
          </div>

          <h3 className="text-2xl font-bold mb-2">
            {role === 'consumer' ? 'Consumer' : 'Vendor'} {mode === 'login' ? 'Login' : 'Signup'}
          </h3>
          <p className="text-gray-500 mb-6 text-sm">
            {mode === 'login' 
              ? 'Enter your phone number to receive a verification code.' 
              : 'Fill in your details to create an account.'}
          </p>

          {error && (
            <div className={`p-3 rounded-lg text-sm font-medium mb-4 ${error.includes('successful') ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'}`}>
              {error}
            </div>
          )}

          <form onSubmit={otpSent ? handleVerifyOtp : handleSendOtp} className="space-y-4">
            {mode === 'signup' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-blue outline-none transition-all"
                    placeholder={`Enter ${role === 'vendor' ? 'Vendor/Business' : 'your'} name`}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address (Optional)</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-blue outline-none transition-all"
                    placeholder="your@email.com"
                  />
                </div>
                
                {role === 'vendor' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Registration ID</label>
                    <input
                      type="text"
                      required
                      value={regId}
                      onChange={(e) => setRegId(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-blue outline-none transition-all"
                      placeholder="Enter License / Registration ID"
                    />
                  </div>
                )}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input
                type="tel"
                required
                disabled={otpSent}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border outline-none transition-all ${
                  otpSent ? 'bg-gray-100 border-gray-200 text-gray-500' : 'border-gray-200 focus:ring-2 focus:ring-brand-blue'
                }`}
                placeholder="e.g. 9876543210"
              />
              {!otpSent && <p className="text-[10px] text-gray-400 mt-1">Demo: 9876543210</p>}
            </div>

            {otpSent && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Enter OTP</label>
                <input
                  type="text"
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-bright-orange outline-none transition-all text-center tracking-widest text-lg font-bold"
                  placeholder="------"
                  maxLength={6}
                />
                <div className="flex justify-between mt-2">
                   <p className="text-[10px] text-gray-400">Demo OTP: 123456</p>
                   <button 
                    type="button"
                    onClick={() => setOtpSent(false)}
                    className="text-[10px] font-bold text-brand-blue hover:underline"
                   >
                     Change Number
                   </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              className={`w-full py-3.5 rounded-xl text-white font-bold text-lg transition-all shadow-lg ${
                role === 'vendor' ? 'bg-bright-orange hover:bg-orange-700 shadow-orange-500/20' : 'bg-brand-blue hover:bg-blue-700 shadow-blue-500/20'
              }`}
            >
              {otpSent ? 'Verify & Continue' : 'Send OTP'}
            </button>
          </form>

          <div className="mt-8 text-center bg-gray-50 p-4 rounded-xl border border-gray-100">
            <p className="text-sm text-gray-600">
              {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
              <button 
                onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setOtpSent(false); setError(''); }}
                className="font-bold text-brand-blue hover:underline transition-all"
              >
                {mode === 'login' ? 'Sign up here' : 'Login here'}
              </button>
            </p>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Login;
