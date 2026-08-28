import React from 'react';

export default function StatsCard({ title, value, subtext, icon: Icon, color = 'blue', trend }) {
  const colorMap = {
    blue: 'border-blue-500/30 text-blue-400 bg-blue-500/10',
    green: 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10',
    amber: 'border-amber-500/30 text-amber-400 bg-amber-500/10',
    red: 'border-red-500/30 text-red-400 bg-red-500/10',
  };

  return (
    <div className="bg-[#151B23] border border-[#263241] rounded-xl p-4 hover:border-blue-500/40 transition-colors shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono text-[#8B949E] uppercase tracking-wider">{title}</span>
        {Icon && (
          <div className={`p-2 rounded-lg border ${colorMap[color] || colorMap.blue}`}>
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>
      <div className="mt-3 flex items-baseline justify-between">
        <p className="text-2xl font-bold font-mono text-[#E6EDF3] tracking-tight">{value}</p>
        {trend && (
          <span className="text-[10px] font-mono text-[#8B949E] px-1.5 py-0.5 rounded bg-[#0B0F14] border border-[#263241]">
            {trend}
          </span>
        )}
      </div>
      {subtext && <p className="text-[11px] text-[#8B949E] mt-1 font-mono">{subtext}</p>}
    </div>
  );
}
