import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Shield, 
  ArrowRight, 
  Play, 
  Zap, 
  Layers, 
  AlertTriangle, 
  CheckCircle2, 
  FileText, 
  Lock,
  Search,
  ChevronRight,
  Sparkles,
  Network
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LandingPage() {
  const navigate = useNavigate();
  const { startDemoSession } = useAuth();

  const handleDemoLaunch = () => {
    startDemoSession();
    navigate('/cases/DS-1042');
  };

  return (
    <div className="min-h-screen bg-[#0B0F14] text-[#E6EDF3] font-sans selection:bg-blue-600 selection:text-white">
      {/* Landing Navbar */}
      <nav className="border-b border-[#263241] bg-[#0B0F14]/90 backdrop-blur-md sticky top-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
              <Shield className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg font-mono tracking-wider text-[#E6EDF3]">DOCSHIELD</span>
          </div>

          <div className="hidden md:flex items-center space-x-8 text-xs font-mono text-[#8B949E]">
            <a href="#features" className="hover:text-blue-400 transition-colors">FEATURES</a>
            <a href="#architecture" className="hover:text-blue-400 transition-colors">CROSS-DOC AI</a>
            <a href="#demo" className="hover:text-blue-400 transition-colors">LIVE DEMO</a>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleDemoLaunch}
              className="flex items-center space-x-1.5 bg-gradient-to-r from-amber-500/20 to-orange-500/20 hover:from-amber-500/30 hover:to-orange-500/30 border border-amber-500/40 text-amber-300 text-xs font-mono px-3.5 py-2 rounded-xl transition-all"
            >
              <Play className="w-3.5 h-3.5 fill-amber-300" />
              <span>TRY LIVE DEMO</span>
            </button>
            <Link
              to="/login"
              className="text-xs font-mono text-[#8B949E] hover:text-[#E6EDF3] px-3 py-2"
            >
              Sign In
            </Link>
            <Link
              to="/cases/new"
              className="text-xs font-mono bg-blue-600 hover:bg-blue-500 text-white font-bold px-4 py-2 rounded-xl transition-all shadow-lg shadow-blue-600/20"
            >
              Start Verification
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 px-6 max-w-7xl mx-auto text-center space-y-8">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>NEXT-GEN ENTERPRISE FRAUD INTELLIGENCE</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight text-[#E6EDF3]">
          Trust Every Document.
        </h1>

        <p className="text-base sm:text-xl text-[#8B949E] max-w-2xl mx-auto leading-relaxed">
          AI-powered cross-document intelligence that detects inconsistencies, anomalies and verification risks before they become costly decisions.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            to="/cases/new"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold font-mono text-sm flex items-center justify-center space-x-2 shadow-xl shadow-blue-600/25 transition-all"
          >
            <span>Start Verification</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <button
            onClick={handleDemoLaunch}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#151B23] border border-[#263241] hover:border-amber-500/40 text-amber-300 font-mono text-sm flex items-center justify-center space-x-2 transition-all"
          >
            <Play className="w-4 h-4 fill-amber-300" />
            <span>View Interactive Demo (DS-1042)</span>
          </button>
        </div>

        {/* Animated Multi-Document Processing Visual */}
        <div className="pt-12 max-w-5xl mx-auto">
          <div className="bg-[#151B23] border border-[#263241] rounded-2xl p-6 sm:p-8 font-mono text-left space-y-6 shadow-2xl relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#263241] pb-4">
              <div className="flex items-center space-x-2 text-xs">
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                <span className="text-[#8B949E] ml-2">DOCSHIELD_CORE_PIPELINE.LOG</span>
              </div>
              <span className="text-xs text-blue-400">STATUS: CROSS_CHECK_ACTIVE</span>
            </div>

            {/* Visual Process Grid */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
              {/* 1. Multi-Docs */}
              <div className="bg-[#0B0F14] p-4 rounded-xl border border-[#263241] space-y-2">
                <span className="text-[10px] text-[#8B949E]">01 INGEST</span>
                <p className="text-xs font-bold text-[#E6EDF3]">5 Case Docs Uploaded</p>
                <div className="text-[10px] text-blue-400 space-y-1 pt-1">
                  <p>• PAN Card.pdf</p>
                  <p>• Salary_Slip.pdf</p>
                  <p>• Bank_Statement.pdf</p>
                  <p>• Loan_App.pdf</p>
                </div>
              </div>

              <ChevronRight className="w-6 h-6 text-[#263241] mx-auto hidden md:block" />

              {/* 2. AI Extraction */}
              <div className="bg-[#0B0F14] p-4 rounded-xl border border-blue-500/30 space-y-2">
                <span className="text-[10px] text-blue-400 font-bold">02 AI EXTRACTION</span>
                <p className="text-xs font-bold text-[#E6EDF3]">Gemini Field Parsing</p>
                <div className="text-[10px] text-[#8B949E] space-y-1 pt-1">
                  <p>Name: Rahul Kumar</p>
                  <p>Salary: ₹85,000</p>
                  <p>Declared: ₹1,85,000</p>
                </div>
              </div>

              <ChevronRight className="w-6 h-6 text-[#263241] mx-auto hidden md:block" />

              {/* 3. Cross-Check Result */}
              <div className="bg-red-500/10 p-4 rounded-xl border border-red-500/40 space-y-2">
                <span className="text-[10px] text-red-400 font-bold">03 ANOMALY DETECTED</span>
                <p className="text-xs font-bold text-red-300">Salary Mismatch (+118%)</p>
                <div className="text-[10px] text-red-400 pt-1 font-bold">
                  RISK SCORE: 78 / 100 HIGH
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Pillar Highlights */}
      <section id="features" className="py-16 px-6 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">WHY DOCSHIELD</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-mono text-[#E6EDF3]">
            Individual Documents Look Fine. Cross-Document Intelligence Exposes Fraud.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#151B23] border border-[#263241] p-6 rounded-2xl space-y-3 font-mono hover:border-blue-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#E6EDF3]">Cross-Document Intelligence</h3>
            <p className="text-xs font-sans text-[#8B949E] leading-relaxed">
              Connects data across salary slips, bank statements, tax documents, identity proofs, and loan applications to construct a unified entity truth.
            </p>
          </div>

          <div className="bg-[#151B23] border border-[#263241] p-6 rounded-2xl space-y-3 font-mono hover:border-red-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-400">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#E6EDF3]">Evidence-Backed Anomalies</h3>
            <p className="text-xs font-sans text-[#8B949E] leading-relaxed">
              Never outputs unexplained verdicts. Every flagged issue shows exact Source A vs Source B values, absolute difference deltas, and confidence scores.
            </p>
          </div>

          <div className="bg-[#151B23] border border-[#263241] p-6 rounded-2xl space-y-3 font-mono hover:border-emerald-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Network className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#E6EDF3]">Interactive Knowledge Graph</h3>
            <p className="text-xs font-sans text-[#8B949E] leading-relaxed">
              Visualizes non-linear relationships between Person, Employer, Bank Accounts, Addresses, and Documents to pinpoint hidden identity conflicts.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#263241] py-8 px-6 text-center text-xs font-mono text-[#8B949E]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Shield className="w-4 h-4 text-blue-400" />
            <span className="font-bold text-[#E6EDF3]">DOCSHIELD</span>
            <span>— AI Cross-Document Fraud Intelligence</span>
          </div>
          <p>© 2026 DocShield Inc. Enterprise Security Architecture.</p>
        </div>
      </footer>
    </div>
  );
}
