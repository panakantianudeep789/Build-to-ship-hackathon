import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderSearch, 
  PlusCircle, 
  BarChart3, 
  FileText, 
  Settings, 
  Cpu, 
  AlertCircle,
  Database,
  Layers
} from 'lucide-react';

export default function Sidebar() {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'New Verification', icon: PlusCircle, path: '/cases/new' },
    { name: 'Demo Investigation', icon: FolderSearch, path: '/cases/DS-1042' },
    { name: 'Analytics', icon: BarChart3, path: '/analytics' },
  ];

  return (
    <aside className="w-64 bg-[#111827] border-r border-[#263241] flex flex-col justify-between hidden md:flex min-h-[calc(100vh-4rem)] sticky top-16">
      {/* Primary Navigation */}
      <div className="p-4 space-y-6">
        <div className="space-y-1">
          <p className="px-3 text-[10px] font-mono text-[#8B949E] uppercase tracking-wider mb-2">OPERATIONS CONSOLE</p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-xs font-mono transition-all ${
                  isActive
                    ? 'bg-blue-600/15 border border-blue-500/40 text-blue-400 font-semibold'
                    : 'text-[#8B949E] hover:bg-[#151B23] hover:text-[#E6EDF3]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-blue-400' : 'text-[#8B949E]'}`} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </div>

        <div className="pt-4 border-t border-[#263241] space-y-1">
          <p className="px-3 text-[10px] font-mono text-[#8B949E] uppercase tracking-wider mb-2">QUICK CASES</p>
          <NavLink
            to="/cases/DS-1042"
            className="flex items-center justify-between px-3 py-2 rounded-md bg-[#0B0F14] border border-[#263241] hover:border-blue-500/50 text-xs font-mono text-[#E6EDF3] transition-colors"
          >
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
              <span className="font-semibold text-red-400">DS-1042</span>
            </div>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/30">78 HIGH</span>
          </NavLink>
        </div>
      </div>

      {/* Footer System Status Panel */}
      <div className="p-4 border-t border-[#263241] bg-[#0B0F14]">
        <div className="rounded-lg bg-[#151B23] border border-[#263241] p-3 space-y-2 text-xs font-mono">
          <div className="flex items-center justify-between text-[#8B949E] text-[11px]">
            <span className="flex items-center space-x-1.5">
              <Cpu className="w-3.5 h-3.5 text-blue-400" />
              <span>AI ENGINE</span>
            </span>
            <span className="text-emerald-400 font-semibold">GEMINI 1.5</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[10px] pt-2 border-t border-[#263241]">
            <div>
              <span className="text-[#8B949E]">DEMO CASE</span>
              <p className="text-[#E6EDF3] font-bold">DS-1042</p>
            </div>
            <div>
              <span className="text-[#8B949E]">ANOMALIES</span>
              <p className="text-red-400 font-bold">04 DETECTED</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
