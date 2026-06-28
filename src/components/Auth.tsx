import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { Mail, Lock, User as UserIcon, Phone, MapPin, GraduationCap, Calendar, Shield, ArrowLeft } from 'lucide-react';

interface AuthProps {
  users: User[];
  onLogin: (user: User) => void;
  onRegister: (newUser: User) => void;
  isMobile: boolean;
}

export default function Auth({ users, onLogin, onRegister, isMobile }: AuthProps) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Register Form States
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regBatch, setRegBatch] = useState('2024');
  const [regCourse, setRegCourse] = useState('Computer Science');
  const [regLocation, setRegLocation] = useState('San Francisco, CA');
  const [regPhone, setRegPhone] = useState('');
  const [regHeadline, setRegHeadline] = useState('');
  const [regAbout, setRegAbout] = useState('');

  // Password reset simulation
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase().trim());
    if (!found) {
      setError('No account found with this email.');
      return;
    }
    
    // In our mock, password is correct if it matches. Pre-loaded is "admin123", "registrar123", "staff123", "moderator123", "alumni123"
    const providedPass = password.trim();
    if (found.password && found.password !== providedPass) {
      setError('Incorrect password.');
      return;
    }

    onLogin(found);
  };

  const handleQuickLogin = (role: UserRole, emailAddr: string, pass: string) => {
    const found = users.find(u => u.email === emailAddr);
    if (found) {
      onLogin(found);
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!regName || !regEmail || !regPassword) {
      setError('Name, Email, and Password are required.');
      return;
    }

    const exists = users.some(u => u.email.toLowerCase() === regEmail.toLowerCase().trim());
    if (exists) {
      setError('An account with this email already exists.');
      return;
    }

    const newUser: User = {
      id: 'user-' + Math.random().toString(36).substr(2, 9),
      email: regEmail.trim(),
      password: regPassword,
      name: regName,
      role: 'alumni', // default new account
      batch: regBatch,
      course: regCourse,
      location: regLocation,
      phone: regPhone,
      headline: regHeadline || "Alumnus of St. Cecilia's College",
      about: regAbout || 'Hello! I am proud to join our global alumni portal.',
      profilePic: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80', // Default modern avatar
      coverPhoto: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=600&auto=format&fit=crop&q=80',
      isVerified: false, // New registrations need admin verification!
      experience: [],
      education: [
        {
          id: 'edu-' + Math.random().toString(36).substr(2, 9),
          school: "St. Cecilia's College",
          degree: 'B.S. ' + regCourse,
          duration: `${parseInt(regBatch) - 4} - ${regBatch}`
        }
      ],
      friends: [],
      sentRequests: [],
      receivedRequests: [],
      following: []
    };

    onRegister(newUser);
    setSuccess('Registration submitted! Directing you to your workspace. (Verification is pending approval by admin)');
    setTimeout(() => {
      onLogin(newUser);
    }, 1500);
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setSuccess(`Password reset link successfully generated and dispatched to: ${forgotEmail}`);
    setForgotEmail('');
    setTimeout(() => {
      setSuccess('');
      setShowForgot(false);
    }, 4000);
  };

  return (
    <div className={`flex flex-col justify-center h-full ${isMobile ? 'px-6 py-8' : 'px-12 py-12 max-w-lg mx-auto bg-white rounded-2xl shadow-xl border border-gray-100'}`}>
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200 mb-4">
          <GraduationCap className="w-8 h-8" id="auth-logo" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">St. Cecilia's College Alumni Portal</h2>
        <p className="text-xs text-gray-500 mt-1">Reconnecting Generations of Excellence</p>
      </div>

      {success && (
        <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-lg font-medium">
          {success}
        </div>
      )}

      {error && (
        <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-lg font-medium animate-pulse">
          {error}
        </div>
      )}

      {showForgot ? (
        <form onSubmit={handleForgotPassword} className="space-y-4">
          <button
            type="button"
            onClick={() => setShowForgot(false)}
            className="flex items-center text-xs text-gray-500 hover:text-indigo-600 transition-colors mb-2"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to login
          </button>
          <div className="text-left">
            <h3 className="text-sm font-semibold text-gray-900 mb-1">Forgot Password?</h3>
            <p className="text-xs text-gray-500">Enter your email and we'll send you simulated links to securely reset your credentials.</p>
          </div>
          <div className="relative">
            <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="email"
              placeholder="Email address"
              required
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 bg-indigo-600 text-white font-medium text-xs rounded-xl shadow-md shadow-indigo-100 hover:bg-indigo-700 transition-all cursor-pointer"
          >
            Send Reset Instructions
          </button>
        </form>
      ) : !isRegistering ? (
        <div className="space-y-5">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-3">
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  placeholder="Email address"
                  required
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-gray-800"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  placeholder="Password"
                  required
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-gray-800"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="text-right">
              <button
                type="button"
                onClick={() => setShowForgot(true)}
                className="text-xs text-indigo-600 hover:underline font-medium cursor-pointer"
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-indigo-600 text-white font-medium text-xs rounded-xl shadow-md shadow-indigo-100 hover:bg-indigo-700 hover:shadow-indigo-200 transition-all cursor-pointer"
            >
              Sign In to Network
            </button>
          </form>

          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-gray-100"></div>
            <span className="flex-shrink mx-3 text-gray-400 text-[10px] uppercase tracking-wider font-semibold">Or Registered Alumni</span>
            <div className="flex-grow border-t border-gray-100"></div>
          </div>

          <button
            onClick={() => setIsRegistering(true)}
            className="w-full py-2.5 bg-white border border-gray-200 text-gray-700 font-medium text-xs rounded-xl hover:bg-gray-50 transition-all cursor-pointer"
          >
            Create Alumni Account
          </button>

          {/* Quick Demo Logins Section */}
          <div className="pt-2">
            <h4 className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mb-2 text-center">Quick Demo Access (1-Click)</h4>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <button
                onClick={() => handleQuickLogin('admin', 'admin@alumni.com', 'admin123')}
                className="flex items-center justify-between p-2 bg-indigo-50/50 hover:bg-indigo-50 rounded-lg text-indigo-900 border border-indigo-100 transition-colors cursor-pointer text-left"
              >
                <div className="truncate">
                  <div className="font-semibold">Alex (Admin)</div>
                  <div className="text-[9px] text-indigo-500">Web Dashboard</div>
                </div>
                <Shield className="w-3.5 h-3.5 text-indigo-600 shrink-0 ml-1" />
              </button>
              <button
                onClick={() => handleQuickLogin('alumni', 'alumni@alumni.com', 'alumni123')}
                className="flex items-center justify-between p-2 bg-amber-50/50 hover:bg-amber-50 rounded-lg text-amber-950 border border-amber-100 transition-colors cursor-pointer text-left"
              >
                <div className="truncate">
                  <div className="font-semibold">Marcus (Alumni)</div>
                  <div className="text-[9px] text-amber-600">Mobile Portal</div>
                </div>
                <UserIcon className="w-3.5 h-3.5 text-amber-600 shrink-0 ml-1" />
              </button>
              <button
                onClick={() => handleQuickLogin('registrar', 'registrar@alumni.com', 'registrar123')}
                className="flex items-center justify-between p-2 bg-emerald-50/50 hover:bg-emerald-50 rounded-lg text-emerald-950 border border-emerald-100 transition-colors cursor-pointer text-left"
              >
                <div className="truncate">
                  <div className="font-semibold">Diana (Registrar)</div>
                  <div className="text-[9px] text-emerald-600">Verification Console</div>
                </div>
                <Shield className="w-3.5 h-3.5 text-emerald-600 shrink-0 ml-1" />
              </button>
              <button
                onClick={() => handleQuickLogin('staff', 'staff@alumni.com', 'staff123')}
                className="flex items-center justify-between p-2 bg-blue-50/50 hover:bg-blue-50 rounded-lg text-blue-950 border border-blue-100 transition-colors cursor-pointer text-left"
              >
                <div className="truncate">
                  <div className="font-semibold">Ethan (Staff)</div>
                  <div className="text-[9px] text-blue-600">Jobs & Events</div>
                </div>
                <Shield className="w-3.5 h-3.5 text-blue-600 shrink-0 ml-1" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleRegister} className="space-y-3 overflow-y-auto max-h-[70vh] pr-1 scrollbar-thin">
          <div className="flex items-center justify-between pb-1 border-b border-gray-100">
            <h3 className="text-sm font-bold text-gray-900">Alumni Registration</h3>
            <button
              type="button"
              onClick={() => setIsRegistering(false)}
              className="text-xs text-indigo-600 font-medium hover:underline cursor-pointer"
            >
              Sign In Instead
            </button>
          </div>

          <div className="space-y-2">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500">Basic Credentials</label>
            <div className="relative">
              <UserIcon className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Full Name"
                required
                className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
              />
            </div>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <input
                type="email"
                placeholder="Email Address"
                required
                className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <input
                type="password"
                placeholder="Account Password"
                required
                className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500">Academic Details</label>
            <div className="grid grid-cols-2 gap-2">
              <div className="relative">
                <Calendar className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-gray-400" />
                <select
                  className="w-full pl-8 pr-2 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500 text-gray-700"
                  value={regBatch}
                  onChange={(e) => setRegBatch(e.target.value)}
                >
                  {Array.from({ length: 27 }, (_, i) => 2000 + i).reverse().map(yr => (
                    <option key={yr} value={yr.toString()}>Batch {yr}</option>
                  ))}
                </select>
              </div>
              <div className="relative">
                <GraduationCap className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-gray-400" />
                <select
                  className="w-full pl-8 pr-2 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500 text-gray-700"
                  value={regCourse}
                  onChange={(e) => setRegCourse(e.target.value)}
                >
                  <option value="Computer Science">Comp Sci (CS)</option>
                  <option value="Electrical Engineering">Electrical (EE)</option>
                  <option value="Mechanical Engineering">Mechanical (ME)</option>
                  <option value="Business Administration">Business (BBA)</option>
                  <option value="Communications">Communications</option>
                  <option value="Civil Engineering">Civil Eng</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500">Contact & Headline</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Current Location (e.g. San Francisco, CA)"
                className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                value={regLocation}
                onChange={(e) => setRegLocation(e.target.value)}
              />
            </div>
            <div className="relative">
              <Phone className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Phone Number"
                className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                value={regPhone}
                onChange={(e) => setRegPhone(e.target.value)}
              />
            </div>
            <input
              type="text"
              placeholder="Headline (e.g. Software Developer at Stripe)"
              className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-indigo-500"
              value={regHeadline}
              onChange={(e) => setRegHeadline(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-indigo-600 text-white font-medium text-xs rounded-xl shadow-md hover:bg-indigo-700 transition-all cursor-pointer mt-3"
          >
            Submit Application
          </button>
        </form>
      )}
    </div>
  );
}
