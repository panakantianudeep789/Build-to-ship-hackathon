import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Search, Play, User, LogOut, Terminal, Bell, AlertTriangle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout, startDemoSession } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      if (searchQuery.toLowerCase().includes('rahul') || searchQuery.toLowerCase().includes('1042')) {
        navigate('/cases/DS-1042');
      } else {
        navigate(`/dashboard?search=${encodeURIComponent(searchQuery)}`);
      }
    }
  };

  const handleDemoClick = () => {
    startDemoSession();
    navigate('/cases/DS-1042');
  };

  return (
    <header className="bg-[#111827] border-b border-[#263241] h-16 sticky top-0 z-40 px-4 md:px-6 flex items-center justify-between">
      {/* Brand & System Status */}
      <div className="flex items-center space-x-6">
        <Link to="/" className="flex items-center space-x-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 group-hover:border-blue-400 transition-colors">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-bold text-lg tracking-wider text-[#E6EDF3] font-mono">DOCSHIELD</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 font-mono border border-blue-500/30">v2.4</span>
            </div>
            <p className="text-[10px] text-[#8B949E] tracking-tight -mt-0.5">FRAUD & CONSISTENCY INTELLIGENCE</p>
          </div>
        </Link>

        <div className="hidden lg:flex items-center space-x-2 px-3 py-1 rounded-md bg-[#0B0F14] border border-[#263241] font-mono text-xs text-[#8B949E]">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-[#3FB950] font-medium">SYSTEM ONLINE</span>
          <span className="text-gray-600">|</span>
          <span>GEMINI AI ACTIVE</span>
        </div>
      </div>

      {/* Global Search */}
      <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-md mx-6">
        <div className="relative w-full">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-[#8B949E]" />
          <input
            type="text"
            placeholder="Search by Case ID (DS-1042), Subject, Employer, Bank..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#0B0F14] border border-[#263241] focus:border-blue-500 rounded-lg pl-9 pr-4 py-1.5 text-xs text-[#E6EDF3] placeholder-[#8B949E] focus:outline-none transition-colors font-mono"
          />
          <span className="absolute right-2.5 top-2 text-[10px] bg-[#151B23] border border-[#263241] text-[#8B949E] px-1.5 py-0.5 rounded font-mono">⌘K</span>
        </div>
      </form>

      {/* Actions & User */}
      <div className="flex items-center space-x-3">
        <button
          onClick={handleDemoClick}
          className="flex items-center space-x-1.5 bg-gradient-to-r from-amber-500/20 to-orange-500/20 hover:from-amber-500/30 hover:to-orange-500/30 border border-amber-500/40 text-amber-300 text-xs font-mono px-3 py-1.5 rounded-lg transition-all shadow-sm"
        >
          <Play className="w-3.5 h-3.5 fill-amber-300" />
          <span>TRY LIVE DEMO</span>
        </button>

        {user ? (
          <div className="flex items-center space-x-3 pl-2 border-l border-[#263241]">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-medium text-[#E6EDF3] leading-none">{user.name}</p>
              <p className="text-[10px] text-[#8B949E] font-mono leading-tight mt-0.5">{user.role || 'Investigator'}</p>
            </div>
            <button
              onClick={logout}
              title="Logout"
              className="p-1.5 rounded-lg bg-[#151B23] border border-[#263241] hover:bg-red-500/10 hover:border-red-500/40 hover:text-red-400 text-[#8B949E] transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center space-x-2">
            <Link
              to="/login"
              className="text-xs text-[#8B949E] hover:text-[#E6EDF3] font-mono px-3 py-1.5 rounded-lg border border-transparent hover:border-[#263241] transition-colors"
            >
              Log In
            </Link>
            <Link
              to="/register"
              className="text-xs bg-blue-600 hover:bg-blue-500 text-white font-mono px-3 py-1.5 rounded-lg transition-colors shadow-sm"
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
