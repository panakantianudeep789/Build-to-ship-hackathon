import React from 'react';
import { AlertTriangle, AlertOctagon, Info, FileText, ArrowRight, ShieldAlert } from 'lucide-react';

export default function AnomalyCard({ anomaly, onViewEvidence }) {
  const severityConfig = {
    CRITICAL: { bg: 'bg-red-500/10', border: 'border-red-500/50', text: 'text-red-400', badge: 'bg-red-500/20 border-red-500/40 text-red-300', icon: AlertOctagon },
    HIGH: { bg: 'bg-red-500/10', border: 'border-red-500/40', text: 'text-red-400', badge: 'bg-red-500/20 border-red-500/40 text-red-300', icon: ShieldAlert },
    MEDIUM: { bg: 'bg-amber-500/10', border: 'border-amber-500/40', text: 'text-amber-400', badge: 'bg-amber-500/20 border-amber-500/40 text-amber-300', icon: AlertTriangle },
    LOW: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400', badge: 'bg-blue-500/20 border-blue-500/30 text-blue-300', icon: Info },
  };

  const config = severityConfig[anomaly.severity] || severityConfig.MEDIUM;
  const Icon = config.icon;

  const confPercent = typeof anomaly.confidence === 'number' 
    ? (anomaly.confidence <= 1 ? Math.round(anomaly.confidence * 100) : anomaly.confidence)
    : 92;

  return (
    <div className={`rounded-xl border p-5 bg-[#151B23] transition-all hover:border-opacity-100 ${config.border} shadow-sm space-y-4 font-mono`}>
      {/* Top Banner */}
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-2.5">
          <div className={`p-2 rounded-lg border ${config.badge}`}>
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#E6EDF3] leading-snug">{anomaly.title}</h4>
            <p className="text-[11px] text-[#8B949E] uppercase tracking-wider mt-0.5">{anomaly.type}</p>
          </div>
        </div>

        <div className="flex flex-col items-end space-y-1">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${config.badge}`}>
            {anomaly.severity} SEVERITY
          </span>
          <span className="text-[11px] text-[#8B949E]">
            CONFIDENCE: <strong className="text-[#E6EDF3]">{confPercent}%</strong>
          </span>
        </div>
      </div>

      {/* Description */}
      <p className="text-xs text-[#E6EDF3] leading-relaxed font-sans bg-[#0B0F14] p-3 rounded-lg border border-[#263241]">
        {anomaly.description}
      </p>

      {/* Source Comparison Snapshot */}
      {anomaly.evidence && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[#0B0F14]/50 p-3 rounded-lg border border-[#263241]">
          <div className="space-y-1">
            <span className="text-[10px] text-[#8B949E] flex items-center space-x-1">
              <FileText className="w-3 h-3 text-blue-400" />
              <span>SOURCE A: {anomaly.evidence.sourceA?.docName}</span>
            </span>
            <p className="font-bold text-[#E6EDF3]">{anomaly.evidence.sourceA?.field}: {anomaly.evidence.sourceA?.value}</p>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] text-[#8B949E] flex items-center space-x-1">
              <FileText className="w-3 h-3 text-amber-400" />
              <span>SOURCE B: {anomaly.evidence.sourceB?.docName}</span>
            </span>
            <p className="font-bold text-red-400">{anomaly.evidence.sourceB?.field}: {anomaly.evidence.sourceB?.value}</p>
          </div>
        </div>
      )}

      {/* Recommended Action & Trigger */}
      <div className="flex items-center justify-between pt-2 border-t border-[#263241]">
        <div className="text-[11px] text-[#8B949E] font-sans truncate max-w-[65%]">
          <strong className="text-[#E6EDF3]">Action:</strong> {anomaly.recommendation}
        </div>
        <button
          onClick={() => onViewEvidence(anomaly)}
          className="flex items-center space-x-1.5 text-xs bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/40 text-blue-300 px-3 py-1.5 rounded-lg transition-colors font-mono"
        >
          <span>View Evidence</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
