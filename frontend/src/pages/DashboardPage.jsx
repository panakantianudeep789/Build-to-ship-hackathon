import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FolderSearch, 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle, 
  Plus, 
  ArrowRight,
  TrendingUp,
  FileText,
  Filter
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, PieChart, Pie } from 'recharts';
import StatsCard from '../components/StatsCard';
import { caseAPI } from '../services/api';
import { getStoredCases } from '../utils/caseStore';

export default function DashboardPage() {
  const navigate = useNavigate();
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCases = async () => {
      let apiCases = [];
      try {
        const res = await caseAPI.getCases();
        apiCases = res.data.cases || [];
      } catch (err) {
        console.warn('Failed to fetch cases from API, using fallback data.');
      }

      const localCases = getStoredCases();

      // Seed default demo cases if needed
      const seedCases = [
        { caseId: 'DS-1042', subjectName: 'Rahul Kumar', documentCount: 6, riskScore: 78, riskLevel: 'HIGH', status: 'Review Required', updatedAt: '2 min ago' },
        { caseId: 'DS-1041', subjectName: 'Ananya Verma', documentCount: 4, riskScore: 12, riskLevel: 'LOW', status: 'VERIFIED', updatedAt: '1 hour ago' },
        { caseId: 'DS-1040', subjectName: 'Priya Sharma', documentCount: 5, riskScore: 45, riskLevel: 'MEDIUM', status: 'Review Required', updatedAt: '3 hours ago' },
        { caseId: 'DS-1039', subjectName: 'Vikram Mehta', documentCount: 7, riskScore: 88, riskLevel: 'CRITICAL', status: 'HIGH RISK', updatedAt: '5 hours ago' }
      ];

      // Merge local cases first, then API cases, then seed cases (deduplicated by caseId)
      const combined = [...localCases];
      
      apiCases.forEach(ac => {
        if (!combined.some(c => c.caseId === ac.caseId)) {
          combined.push(ac);
        }
      });

      seedCases.forEach(sc => {
        if (!combined.some(c => c.caseId === sc.caseId)) {
          combined.push(sc);
        }
      });

      setCases(combined);
      setLoading(false);
    };
    fetchCases();
  }, []);

  const riskData = [
    { name: 'LOW', count: 87, color: '#3FB950' },
    { name: 'MEDIUM', count: 24, color: '#D29922' },
    { name: 'HIGH', count: 12, color: '#F85149' },
    { name: 'CRITICAL', count: 5, color: '#A855F7' }
  ];

  return (
    <div className="space-y-6 font-mono">
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#263241] pb-4">
        <div>
          <h1 className="text-xl font-bold text-[#E6EDF3]">SECURITY OPERATIONS CONSOLE</h1>
          <p className="text-xs text-[#8B949E]">Multi-Document Verification Overview & Risk Surveillance</p>
        </div>
        <Link
          to="/cases/new"
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-lg shadow-blue-600/20"
        >
          <Plus className="w-4 h-4" />
          <span>New Verification Case</span>
        </Link>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="TOTAL CASES"
          value="128"
          subtext="Active verification cases"
          icon={FolderSearch}
          color="blue"
          trend="+12 this week"
        />
        <StatsCard
          title="VERIFIED"
          value="87"
          subtext="Passed zero-anomaly threshold"
          icon={CheckCircle2}
          color="green"
          trend="68% pass rate"
        />
        <StatsCard
          title="REVIEW REQUIRED"
          value="24"
          subtext="Medium severity variances"
          icon={AlertTriangle}
          color="amber"
          trend="18.7% review"
        />
        <StatsCard
          title="HIGH RISK"
          value="17"
          subtext="Critical contradictions flagged"
          icon={ShieldAlert}
          color="red"
          trend="Action required"
        />
      </div>

      {/* Analytics Chart & Risk Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Distribution Bar Chart */}
        <div className="lg:col-span-2 bg-[#151B23] border border-[#263241] rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#E6EDF3] uppercase tracking-wider">RISK SEVERITY DISTRIBUTION</span>
            <span className="text-[10px] text-[#8B949E]">128 Cases Analyzed</span>
          </div>

          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={riskData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#8B949E" fontSize={11} tickLine={false} />
                <YAxis stroke="#8B949E" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0B0F14', borderColor: '#263241', borderRadius: '8px', color: '#E6EDF3', fontSize: '12px' }}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {riskData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Demo Case Banner */}
        <div className="bg-[#151B23] border border-amber-500/30 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-amber-300">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>HACKATHON LIVE DEMO CASE</span>
            </div>
            <h3 className="text-base font-bold text-[#E6EDF3] mt-2">Case DS-1042 (Rahul Kumar)</h3>
            <p className="text-xs text-[#8B949E] font-sans mt-1 leading-relaxed">
              Pre-loaded multi-document case with 6 documents demonstrating live income inflation (+118%), employer variation, and timeline conflicts.
            </p>
          </div>

          <div className="bg-[#0B0F14] p-3 rounded-lg border border-[#263241] text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-[#8B949E]">Subject:</span>
              <span className="text-[#E6EDF3] font-bold">Rahul Kumar</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8B949E]">Risk Score:</span>
              <span className="text-red-400 font-bold">78 / 100 HIGH</span>
            </div>
          </div>

          <button
            onClick={() => navigate('/cases/DS-1042')}
            className="w-full py-2.5 bg-gradient-to-r from-amber-500/20 to-orange-500/20 hover:from-amber-500/30 hover:to-orange-500/30 border border-amber-500/40 text-amber-300 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 transition-all shadow-sm"
          >
            <span>Open Demo Investigation WorkSpace</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Recent Investigations Table */}
      <div className="bg-[#151B23] border border-[#263241] rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#E6EDF3] uppercase tracking-wider">RECENT INVESTIGATIONS</span>
          <span className="text-[11px] text-[#8B949E]">Showing latest cases</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0B0F14] text-[#8B949E] text-[10px] uppercase border-b border-[#263241]">
              <tr>
                <th className="p-3">Case ID</th>
                <th className="p-3">Subject</th>
                <th className="p-3">Documents</th>
                <th className="p-3">Risk Score</th>
                <th className="p-3">Status</th>
                <th className="p-3">Updated</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#263241]">
              {cases.map((c) => {
                const isHigh = (c.riskScore || 0) >= 60 || c.riskLevel === 'HIGH' || c.riskLevel === 'CRITICAL';
                return (
                  <tr key={c.caseId} className="hover:bg-[#0B0F14]/50 transition-colors">
                    <td className="p-3 font-bold text-blue-400">{c.caseId}</td>
                    <td className="p-3 font-bold text-[#E6EDF3]">{c.subjectName}</td>
                    <td className="p-3 text-[#8B949E]">{c.documentCount || 6} files</td>
                    <td className="p-3">
                      <span className={`font-bold ${isHigh ? 'text-red-400' : 'text-emerald-400'}`}>
                        {c.riskScore || (isHigh ? 78 : 15)} / 100
                      </span>
                    </td>
                    <td className="p-3">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${
                          isHigh
                            ? 'bg-red-500/20 text-red-300 border-red-500/40'
                            : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        }`}
                      >
                        {c.status || 'REVIEW REQUIRED'}
                      </span>
                    </td>
                    <td className="p-3 text-[#8B949E]">
                      {(() => {
                        if (!c.updatedAt) return 'Recently';
                        const d = new Date(c.updatedAt);
                        return isNaN(d.getTime()) ? String(c.updatedAt) : d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                      })()}
                    </td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => navigate(`/cases/${c.caseId}`)}
                        className="px-3 py-1 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/40 text-blue-300 rounded-md transition-colors"
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
