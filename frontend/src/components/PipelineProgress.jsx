import React from 'react';
import { CheckCircle2, Loader2, Circle } from 'lucide-react';

export default function PipelineProgress({ activeStage = 5, stages }) {
  const defaultStages = [
    { code: '01', name: 'INGEST', label: 'Ingest Documents' },
    { code: '02', name: 'CLASSIFY', label: 'AI Classification' },
    { code: '03', name: 'EXTRACT', label: 'Structured Field OCR' },
    { code: '04', name: 'NORMALIZE', label: 'Entity Normalization' },
    { code: '05', name: 'CROSS-CHECK', label: 'Cross-Document Matching' },
    { code: '06', name: 'SCORE', label: 'Risk Calculation' },
    { code: '07', name: 'REPORT', label: 'Evidence Synthesis' },
  ];

  const currentStages = stages || defaultStages;

  return (
    <div className="bg-[#151B23] border border-[#263241] rounded-xl p-4 my-4 font-mono">
      <div className="flex items-center justify-between mb-3 text-xs border-b border-[#263241] pb-2">
        <span className="text-[#8B949E] uppercase tracking-wider">PIPELINE_EXECUTION_STATE</span>
        <span className="text-emerald-400 flex items-center space-x-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
          <span>CROSS_CHECK_COMPLETE</span>
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
        {currentStages.map((stage, idx) => {
          const isDone = idx < activeStage;
          const isCurrent = idx === activeStage;

          return (
            <div
              key={stage.name}
              className={`p-2.5 rounded-lg border transition-all text-center ${
                isDone
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
                  : isCurrent
                  ? 'bg-blue-500/15 border-blue-500 text-blue-400 shadow-md shadow-blue-500/10 animate-pulse'
                  : 'bg-[#0B0F14] border-[#263241] text-[#8B949E]'
              }`}
            >
              <div className="flex items-center justify-center space-x-1 text-[10px] mb-1">
                {isDone ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                ) : isCurrent ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-400" />
                ) : (
                  <Circle className="w-3.5 h-3.5 text-gray-600" />
                )}
                <span>[{stage.code}]</span>
              </div>
              <p className="text-xs font-bold tracking-tight">{stage.name}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
