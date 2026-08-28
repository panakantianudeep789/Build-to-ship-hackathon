import React from 'react';
import { BarChart3, TrendingUp, Cpu, Clock, ShieldCheck, AlertTriangle } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, PieChart, Pie, AreaChart, Area } from 'recharts';
import StatsCard from '../components/StatsCard';

export default function AnalyticsPage() {
  const anomalyCategoryData = [
    { category: 'Salary Mismatch', count: 42, color: '#F85149' },
    { category: 'Address Variance', count: 28, color: '#D29922' },
    { category: 'Employer Conflict', count: 22, color: '#58A6FF' },
    { category: 'Tenure Timeline', count: 18, color: '#A855F7' },
    { category: 'DOB Mismatch', count: 8, color: '#3FB950' }
  ];

  const docTypeData = [
    { name: 'SALARY_SLIP', value: 32 },
    { name: 'BANK_STATEMENT', value: 28 },
    { name: 'IDENTITY', value: 25 },
    { name: 'ADDRESS_PROOF', value: 20 },
    { name: 'LOAN_APPLICATION', value: 18 }
  ];

  const casesOverTime = [
    { month: 'Jan', cases: 14, risk: 2 },
    { month: 'Feb', cases: 22, risk: 4 },
    { month: 'Mar', cases: 35, risk: 6 },
    { month: 'Apr', cases: 48, risk: 9 },
    { month: 'May', cases: 64, risk: 12 },
    { month: 'Jun', cases: 88, risk: 15 },
    { month: 'Jul', cases: 110, risk: 17 },
    { month: 'Aug', cases: 128, risk: 19 }
  ];

  return (
    <div className="space-y-6 font-mono">
      {/* Header */}
      <div className="border-b border-[#263241] pb-4">
        <h1 className="text-xl font-bold text-[#E6EDF3]">FRAUD INTELLIGENCE ANALYTICS</h1>
        <p className="text-xs text-[#8B949E]">System-wide verification metrics, document distributions, and anomaly category breakdowns</p>
      </div>

      {/* Analytics Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="DOCUMENTS PROCESSED"
          value="764"
          subtext="Total OCR & entity extractions"
          icon={BarChart3}
          color="blue"
          trend="Avg 6 docs/case"
        />
        <StatsCard
          title="AVG PROCESSING TIME"
          value="1.8s"
          subtext="End-to-end classification & cross-check"
          icon={Clock}
          color="green"
          trend="Real-time latency"
        />
        <StatsCard
          title="ANOMALIES DETECTED"
          value="118"
          subtext="Contradictions flagged across doc sets"
          icon={AlertTriangle}
          color="amber"
          trend="15.4% hit rate"
        />
        <StatsCard
          title="SUCCESS VERIFICATION RATE"
          value="84.6%"
          subtext="Clean multi-document cases verified"
          icon={ShieldCheck}
          color="green"
          trend="High confidence"
        />
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Anomaly Categories */}
        <div className="bg-[#151B23] border border-[#263241] rounded-xl p-5 space-y-4">
          <span className="text-xs font-bold text-[#E6EDF3] uppercase tracking-wider">TOP ANOMALY CATEGORIES</span>
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={anomalyCategoryData} layout="vertical" margin={{ top: 5, right: 20, left: 40, bottom: 5 }}>
                <XAxis type="number" stroke="#8B949E" fontSize={11} />
                <YAxis dataKey="category" type="category" stroke="#8B949E" fontSize={10} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0B0F14', borderColor: '#263241', borderRadius: '8px', color: '#E6EDF3', fontSize: '12px' }} />
                <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                  {anomalyCategoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Cases & Risk Trends Over Time */}
        <div className="bg-[#151B23] border border-[#263241] rounded-xl p-5 space-y-4">
          <span className="text-xs font-bold text-[#E6EDF3] uppercase tracking-wider">VERIFICATION CASES VOLUME OVER TIME</span>
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={casesOverTime} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" stroke="#8B949E" fontSize={11} />
                <YAxis stroke="#8B949E" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0B0F14', borderColor: '#263241', borderRadius: '8px', color: '#E6EDF3', fontSize: '12px' }} />
                <Area type="monotone" dataKey="cases" stroke="#58A6FF" fill="#58A6FF" fillOpacity={0.15} />
                <Area type="monotone" dataKey="risk" stroke="#F85149" fill="#F85149" fillOpacity={0.25} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
