import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Lock, Mail, ArrowRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, startDemoSession } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemo = () => {
    startDemoSession();
    navigate('/cases/DS-1042');
  };

  return (
    <div className="min-h-screen bg-[#0B0F14] text-[#E6EDF3] flex items-center justify-center p-4 font-mono">
      <div className="w-full max-w-md bg-[#151B23] border border-[#263241] rounded-2xl p-8 space-y-6 shadow-2xl">
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center space-x-2">
            <div className="w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
              <Shield className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg text-[#E6EDF3]">DOCSHIELD</span>
          </Link>
          <h2 className="text-xl font-bold text-[#E6EDF3]">Investigator Portal Login</h2>
          <p className="text-xs text-[#8B949E]">Access Cross-Document Fraud Intelligence Console</p>
        </div>

        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/40 rounded-xl text-red-300 text-xs flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="space-y-1">
            <label className="text-[#8B949E]">INVESTIGATOR EMAIL</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-[#8B949E]" />
              <input
                type="email"
                required
                placeholder="analyst@docshield.ai"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#0B0F14] border border-[#263241] focus:border-blue-500 rounded-xl pl-9 pr-4 py-2.5 text-[#E6EDF3] placeholder-[#8B949E] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[#8B949E]">PASSWORD</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-[#8B949E]" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#0B0F14] border border-[#263241] focus:border-blue-500 rounded-xl pl-9 pr-4 py-2.5 text-[#E6EDF3] placeholder-[#8B949E] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20 text-xs flex items-center justify-center space-x-2"
          >
            <span>{submitting ? 'Authenticating...' : 'Sign In to Console'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-4 border-t border-[#263241] flex flex-col space-y-3 text-center text-xs">
          <button
            onClick={handleDemo}
            className="w-full py-2.5 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-xl hover:bg-amber-500/20 transition-colors"
          >
            ⚡ Bypass Login with Hackathon Demo Mode
          </button>

          <p className="text-[#8B949E]">
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-400 hover:underline font-bold">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
