import React, { useState } from 'react';
import { Network, User, FileText, Building2, Landmark, MapPin, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function KnowledgeGraph({ graphData }) {
  const [selectedNode, setSelectedNode] = useState(null);

  const defaultNodes = [
    { id: "person-1", label: "Rahul Kumar", type: "PERSON", x: 300, y: 180, icon: User, color: "text-blue-400 bg-blue-500/20 border-blue-500/50" },
    { id: "emp-abc", label: "ABC Technologies", type: "EMPLOYER", x: 120, y: 80, icon: Building2, color: "text-emerald-400 bg-emerald-500/20 border-emerald-500/50", detail: "Verified Net Salary: ₹85,000" },
    { id: "emp-sol", label: "ABC Tech Solutions", type: "EMPLOYER", x: 480, y: 80, icon: Building2, color: "text-red-400 bg-red-500/20 border-red-500/50", detail: "Declared Income: ₹1,85,000 (FLAGGED)" },
    { id: "bank-hdfc", label: "HDFC Bank (9412)", type: "BANK", x: 120, y: 280, icon: Landmark, color: "text-cyan-400 bg-cyan-500/20 border-cyan-500/50", detail: "Avg Payroll Credit: ₹84,500" },
    { id: "addr-hyd", label: "Hyderabad (500081)", type: "ADDRESS", x: 300, y: 320, icon: MapPin, color: "text-emerald-400 bg-emerald-500/20 border-emerald-500/50", detail: "Permanent Aadhaar Proof" },
    { id: "addr-sec", label: "Secunderabad (500003)", type: "ADDRESS", x: 480, y: 280, icon: MapPin, color: "text-amber-400 bg-amber-500/20 border-amber-500/50", detail: "Unverified Current Address" },
    { id: "doc-sal", label: "Salary Slip", type: "DOCUMENT", x: 180, y: 130, icon: FileText, color: "text-[#E6EDF3] bg-gray-800 border-[#263241]" },
    { id: "doc-loan", label: "Loan Application", type: "DOCUMENT", x: 420, y: 130, icon: FileText, color: "text-red-300 bg-red-950/40 border-red-500/50" }
  ];

  const defaultEdges = [
    { from: "person-1", to: "emp-abc", label: "WORKS_AT (Verified)" },
    { from: "person-1", to: "emp-sol", label: "CLAIMS_WORK_AT (Mismatch)", color: "#F85149" },
    { from: "person-1", to: "bank-hdfc", label: "HAS_ACCOUNT" },
    { from: "person-1", to: "addr-hyd", label: "RESIDES_AT (Official)" },
    { from: "person-1", to: "addr-sec", label: "CLAIMS_RESIDENCE", color: "#D29922" },
    { from: "person-1", to: "doc-sal", label: "SUBMITTED" },
    { from: "person-1", to: "doc-loan", label: "SUBMITTED" },
  ];

  const nodes = defaultNodes;
  const edges = defaultEdges;

  const nodeMap = {};
  nodes.forEach(n => nodeMap[n.id] = n);

  return (
    <div className="bg-[#151B23] border border-[#263241] rounded-xl p-5 space-y-4 font-mono">
      <div className="flex items-center justify-between border-b border-[#263241] pb-3">
        <div className="flex items-center space-x-2">
          <Network className="w-5 h-5 text-blue-400" />
          <h3 className="text-sm font-bold text-[#E6EDF3]">CROSS-DOCUMENT ENTITY KNOWLEDGE GRAPH</h3>
        </div>
        <span className="text-[11px] text-[#8B949E]">Click node to inspect entity relationships</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive SVG Canvas */}
        <div className="lg:col-span-2 bg-[#0B0F14] border border-[#263241] rounded-xl p-4 relative min-h-[380px] flex items-center justify-center overflow-hidden">
          <svg className="w-full h-[360px] pointer-events-none">
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="18" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#58A6FF" />
              </marker>
            </defs>
            {edges.map((edge, i) => {
              const source = nodeMap[edge.from];
              const target = nodeMap[edge.to];
              if (!source || !target) return null;
              const strokeColor = edge.color || "#38495E";
              return (
                <g key={i}>
                  <line
                    x1={source.x}
                    y1={source.y}
                    x2={target.x}
                    y2={target.y}
                    stroke={strokeColor}
                    strokeWidth="1.5"
                    strokeDasharray={edge.color ? "4,4" : "none"}
                  />
                  <text
                    x={(source.x + target.x) / 2}
                    y={(source.y + target.y) / 2 - 4}
                    fill="#8B949E"
                    fontSize="9"
                    textAnchor="middle"
                    className="font-mono"
                  >
                    {edge.label}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Node overlays */}
          <div className="absolute inset-0">
            {nodes.map((node) => {
              const Icon = node.icon;
              const isSelected = selectedNode?.id === node.id;
              return (
                <button
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  style={{ left: `${node.x - 60}px`, top: `${node.y - 20}px` }}
                  className={`absolute flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border text-xs shadow-md transition-all ${node.color} ${
                    isSelected ? 'ring-2 ring-blue-400 scale-105 z-20' : 'hover:scale-105 z-10'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="font-bold text-[11px] truncate max-w-[100px]">{node.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Node Detail Inspector Panel */}
        <div className="bg-[#0B0F14] border border-[#263241] rounded-xl p-4 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-[10px] text-[#8B949E] uppercase tracking-wider">ENTITY INSPECTOR</span>
            {selectedNode ? (
              <div className="mt-3 space-y-3">
                <div className="flex items-center space-x-2">
                  <div className={`p-2 rounded-lg border ${selectedNode.color}`}>
                    {React.createElement(selectedNode.icon, { className: 'w-5 h-5' })}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#E6EDF3]">{selectedNode.label}</h4>
                    <span className="text-[10px] text-blue-400 font-mono">{selectedNode.type}</span>
                  </div>
                </div>

                <div className="p-3 bg-[#151B23] rounded-lg border border-[#263241] text-xs space-y-1">
                  <span className="text-[10px] text-[#8B949E]">RECORDED METADATA</span>
                  <p className="text-[#E6EDF3] font-sans">{selectedNode.detail || 'Verified primary case entity.'}</p>
                </div>
              </div>
            ) : (
              <div className="mt-6 text-center text-xs text-[#8B949E] py-8">
                <Network className="w-8 h-8 mx-auto text-[#263241] mb-2" />
                <p>Select any entity node in the graph to view supporting documents and verification lineage.</p>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-[#263241] text-[10px] text-[#8B949E]">
            <span className="text-emerald-400">● 5 Connected Nodes</span> | <span className="text-red-400">2 Inconsistency Edges</span>
          </div>
        </div>
      </div>
    </div>
  );
}
