import React from 'react';
import { X, ShieldAlert, ArrowRightLeft, FileText, CheckCircle2, AlertOctagon, CornerDownRight } from 'lucide-react';

export default function EvidenceModal({ anomaly, onClose }) {
  if (!anomaly) return null;

  const confPercent = typeof anomaly.confidence === 'number' 
    ? (anomaly.confidence <= 1 ? Math.round(anomaly.confidence * 100) : anomaly.confidence)
    : 96;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#151B23] border border-[#263241] rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl font-mono text-[#E6EDF3]">
        {/* Header */}
        <div className="bg-[#111827] px-6 py-4 border-b border-[#263241] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-red-400 font-bold tracking-wider uppercase">EVIDENCE COMPARISON SYSTEM</span>
              <h3 className="text-base font-bold text-[#E6EDF3]">{anomaly.title}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#0B0F14] border border-[#263241] hover:bg-[#151B23] text-[#8B949E] hover:text-[#E6EDF3] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Metadata Banner */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#0B0F14] p-3.5 rounded-xl border border-[#263241] text-xs">
            <div>
              <span className="text-[10px] text-[#8B949E]">SEVERITY</span>
              <p className="font-bold text-red-400">{anomaly.severity}</p>
            </div>
            <div>
              <span className="text-[10px] text-[#8B949E]">AI CONFIDENCE</span>
              <p className="font-bold text-emerald-400">{confPercent}%</p>
            </div>
            <div>
              <span className="text-[10px] text-[#8B949E]">ANOMALY TYPE</span>
              <p className="font-bold text-blue-400">{anomaly.type}</p>
            </div>
            <div>
              <span className="text-[10px] text-[#8B949E]">DIFFERENCE DELTA</span>
              <p className="font-bold text-amber-400">{anomaly.evidence?.difference || 'Variance Detected'}</p>
            </div>
          </div>

          {/* Side-by-Side Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex w-8 h-8 rounded-full bg-[#111827] border border-[#263241] items-center justify-center text-blue-400 z-10">
              <ArrowRightLeft className="w-4 h-4" />
            </div>

            {/* Source A */}
            <div className="bg-[#0B0F14] border border-blue-500/30 rounded-xl p-4 space-y-3">
              <div className="flex items-center space-x-2 text-xs text-blue-400 border-b border-[#263241] pb-2">
                <FileText className="w-4 h-4" />
                <span className="font-bold">SOURCE A (PRIMARY VERIFIED)</span>
              </div>
              <div>
                <span className="text-[10px] text-[#8B949E]">DOCUMENT FILENAME</span>
                <p className="text-xs font-bold text-[#E6EDF3]">{anomaly.evidence?.sourceA?.docName || 'Document 1'}</p>
              </div>
              <div>
                <span className="text-[10px] text-[#8B949E]">FIELD LABEL</span>
                <p className="text-xs text-[#8B949E]">{anomaly.evidence?.sourceA?.field}</p>
              </div>
              <div className="bg-blue-500/10 border border-blue-500/30 p-3 rounded-lg">
                <span className="text-[10px] text-blue-300">EXTRACTED VALUE</span>
                <p className="text-base font-bold text-blue-400">{anomaly.evidence?.sourceA?.value}</p>
              </div>
            </div>

            {/* Source B */}
            <div className="bg-[#0B0F14] border border-red-500/30 rounded-xl p-4 space-y-3">
              <div className="flex items-center space-x-2 text-xs text-red-400 border-b border-[#263241] pb-2">
                <FileText className="w-4 h-4" />
                <span className="font-bold">SOURCE B (CONTRADICTING CLAIM)</span>
              </div>
              <div>
                <span className="text-[10px] text-[#8B949E]">DOCUMENT FILENAME</span>
                <p className="text-xs font-bold text-[#E6EDF3]">{anomaly.evidence?.sourceB?.docName || 'Document 2'}</p>
              </div>
              <div>
                <span className="text-[10px] text-[#8B949E]">FIELD LABEL</span>
                <p className="text-xs text-[#8B949E]">{anomaly.evidence?.sourceB?.field}</p>
              </div>
              <div className="bg-red-500/10 border border-red-500/30 p-3 rounded-lg">
                <span className="text-[10px] text-red-300">EXTRACTED VALUE</span>
                <p className="text-base font-bold text-red-400">{anomaly.evidence?.sourceB?.value}</p>
              </div>
            </div>
          </div>

          {/* AI Explanation & Reasoning */}
          <div className="bg-[#0B0F14] border border-[#263241] rounded-xl p-4 space-y-2">
            <span className="text-[10px] text-blue-400 font-bold flex items-center space-x-1.5">
              <CornerDownRight className="w-3.5 h-3.5" />
              <span>AI FRAUD & CONSISTENCY REASONING</span>
            </span>
            <p className="text-xs text-[#E6EDF3] leading-relaxed font-sans">
              {anomaly.description}
            </p>
          </div>

          {/* Action Recommendation */}
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex items-start space-x-3">
            <AlertOctagon className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">INVESTIGATOR RECOMMENDED ACTION</span>
              <p className="text-xs font-sans text-amber-200 mt-0.5">{anomaly.recommendation}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#111827] px-6 py-3 border-t border-[#263241] flex justify-end">
          <button
            onClick={onClose}
            className="bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs px-4 py-2 rounded-lg transition-colors"
          >
            Close Evidence Inspector
          </button>
        </div>
      </div>
    </div>
  );
}
