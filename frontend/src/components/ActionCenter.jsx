import React from 'react';
import { ShieldCheck, AlertOctagon, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function ActionCenter({ recommendations = [], anomalies = [] }) {
  if (!anomalies || anomalies.length === 0) {
    return (
      <div className="bg-[#151B23] border border-emerald-500/30 rounded-xl p-5 space-y-3 font-mono">
        <div className="flex items-center space-x-2 text-[#3FB950]">
          <ShieldCheck className="w-5 h-5" />
          <h3 className="text-sm font-bold uppercase tracking-wider">ALL DOCUMENTS VERIFIED</h3>
        </div>
        <p className="text-xs font-sans text-[#E6EDF3] leading-relaxed">
          🟢 All uploaded case documents passed cross-consistency verification. No financial income inflation, employer variations, or identity contradictions were detected.
        </p>
      </div>
    );
  }

  const actions = recommendations.length > 0
    ? recommendations.map((rec, i) => ({
        priority: rec.priority || 'HIGH',
        color: rec.priority === 'CRITICAL' ? "text-red-400 border-red-500/40 bg-red-500/10" : "text-amber-400 border-amber-500/40 bg-amber-500/10",
        dot: rec.priority === 'CRITICAL' ? "🔴" : rec.priority === 'HIGH' ? "🟠" : "🟡",
        action: rec.action,
        linkedAnomaly: rec.linkedAnomaly || "Cross-Document Finding"
      }))
    : anomalies.map((anom) => ({
        priority: anom.severity || 'HIGH',
        color: anom.severity === 'CRITICAL' || anom.severity === 'HIGH' ? "text-red-400 border-red-500/40 bg-red-500/10" : "text-amber-400 border-amber-500/40 bg-amber-500/10",
        dot: anom.severity === 'CRITICAL' || anom.severity === 'HIGH' ? "🔴" : "🟠",
        action: anom.recommendation,
        linkedAnomaly: anom.title
      }));

  return (
    <div className="bg-[#151B23] border border-[#263241] rounded-xl p-5 space-y-4 font-mono">
      <div className="flex items-center justify-between border-b border-[#263241] pb-3">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <h3 className="text-sm font-bold text-[#E6EDF3]">RECOMMENDED ACTION CENTER</h3>
        </div>
        <span className="text-[11px] text-[#8B949E]">AI Guided Investigator Checklist</span>
      </div>

      <div className="space-y-3">
        {actions.map((item, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-xl border flex items-start space-x-3.5 transition-all ${item.color}`}
          >
            <span className="text-base select-none shrink-0">{item.dot}</span>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-black/40 border border-current">
                  {item.priority} PRIORITY
                </span>
                <span className="text-[10px] text-[#8B949E] font-mono">LINKED TO: {item.linkedAnomaly}</span>
              </div>
              <p className="text-xs font-sans text-[#E6EDF3] leading-relaxed pt-0.5">{item.action}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
