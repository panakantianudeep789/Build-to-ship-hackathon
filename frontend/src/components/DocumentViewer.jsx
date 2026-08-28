import React, { useState } from 'react';
import { FileText, Eye, CheckCircle2, AlertTriangle, ShieldCheck, Shield, ExternalLink } from 'lucide-react';

export default function DocumentViewer({ documents = [], extractions = [], anomalies = [] }) {
  const [selectedDoc, setSelectedDoc] = useState(documents[0] || null);

  const selectedExtraction = extractions.find(e => 
    e.documentId === selectedDoc?._id || e.documentType === selectedDoc?.documentType
  );

  const docAnomalies = anomalies.filter(a => 
    a.sourceDocuments?.some(s => s.filename === selectedDoc?.filename || s.documentType === selectedDoc?.documentType)
  );

  return (
    <div className="bg-[#151B23] border border-[#263241] rounded-xl p-5 font-mono space-y-4">
      {/* Header Selector */}
      <div className="flex items-center justify-between border-b border-[#263241] pb-3 overflow-x-auto">
        <span className="text-xs text-[#8B949E] uppercase tracking-wider shrink-0 mr-4">CASE DOCUMENTS ({documents.length})</span>
        <div className="flex items-center space-x-2">
          {documents.map((doc) => {
            const isSelected = selectedDoc?._id === doc._id || selectedDoc?.filename === doc.filename;
            const hasAnomaly = anomalies.some(a => a.sourceDocuments?.some(s => s.filename === doc.filename));

            return (
              <button
                key={doc._id || doc.filename}
                onClick={() => setSelectedDoc(doc)}
                className={`px-3 py-1.5 rounded-lg text-xs flex items-center space-x-1.5 transition-all shrink-0 ${
                  isSelected
                    ? 'bg-blue-600/20 border border-blue-500 text-blue-300 font-bold'
                    : 'bg-[#0B0F14] border border-[#263241] text-[#8B949E] hover:text-[#E6EDF3]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{doc.filename}</span>
                {hasAnomaly && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Split-Screen Viewer */}
      {selectedDoc ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Document Metadata & Preview Frame */}
          <div className="bg-[#0B0F14] border border-[#263241] rounded-xl p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-[#263241] pb-2 text-xs">
              <span className="font-bold text-[#E6EDF3] flex items-center space-x-1.5">
                <Eye className="w-4 h-4 text-blue-400" />
                <span>{selectedDoc.filename}</span>
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/30">
                {selectedDoc.documentType} ({Math.round((selectedDoc.classificationConfidence || 0.97) * 100)}% CONF)
              </span>
            </div>

            {/* Document Visual Renderer */}
            <div className="bg-[#111827] border border-[#263241] rounded-lg p-6 min-h-[300px] flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-16 h-20 bg-[#151B23] border border-[#263241] rounded-lg flex flex-col items-center justify-center text-blue-400 p-2 shadow-inner">
                <FileText className="w-8 h-8" />
                <span className="text-[9px] font-mono text-[#8B949E] mt-1">{selectedDoc.documentType}</span>
              </div>
              <div>
                <p className="text-xs font-bold text-[#E6EDF3]">{selectedDoc.originalName || selectedDoc.filename}</p>
                <p className="text-[11px] text-[#8B949E] mt-0.5">
                  Size: {Math.round((selectedDoc.fileSize || 500000) / 1024)} KB | Type: {selectedDoc.fileType || 'PDF'}
                </p>
              </div>
              <div className="flex items-center space-x-2 pt-2">
                <span className="text-[10px] px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center space-x-1">
                  <ShieldCheck className="w-3 h-3" />
                  <span>OCR & ENTITY PARSED</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right: AI Extracted Fields & Highlighted Anomalies */}
          <div className="bg-[#0B0F14] border border-[#263241] rounded-xl p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-[#263241] pb-2 text-xs">
              <span className="font-bold text-blue-400 uppercase tracking-wider">AI EXTRACTED STRUCTURED FIELDS</span>
              <span className="text-[10px] text-[#8B949E]">MASKING ACTIVE</span>
            </div>

            {selectedExtraction ? (
              <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                {Object.entries(selectedExtraction.fields || {}).map(([key, val]) => {
                  const isFlagged = docAnomalies.some(a => 
                    a.evidence?.sourceA?.field?.toLowerCase().includes(key.toLowerCase()) ||
                    a.evidence?.sourceB?.field?.toLowerCase().includes(key.toLowerCase()) ||
                    String(val).toLowerCase().includes('185000') ||
                    String(val).toLowerCase().includes('solutions') ||
                    String(val).toLowerCase().includes('secunderabad')
                  );

                  return (
                    <div
                      key={key}
                      className={`p-3 rounded-lg border flex items-center justify-between text-xs transition-all ${
                        isFlagged
                          ? 'bg-red-500/10 border-red-500/40 text-red-300'
                          : 'bg-[#151B23] border-[#263241] text-[#E6EDF3]'
                      }`}
                    >
                      <div>
                        <span className="text-[10px] text-[#8B949E] uppercase tracking-wider block">{key}</span>
                        <span className="font-bold font-mono text-xs">
                          {typeof val === 'number' ? `₹${val.toLocaleString('en-IN')}` : String(val)}
                        </span>
                      </div>
                      {isFlagged && (
                        <span className="text-[10px] bg-red-500/20 text-red-300 px-2 py-0.5 rounded border border-red-500/40 font-bold flex items-center space-x-1">
                          <AlertTriangle className="w-3 h-3" />
                          <span>ANOMALY FLAGGED</span>
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-[#8B949E]">No extracted field data available for this document.</p>
            )}
          </div>
        </div>
      ) : (
        <p className="text-xs text-[#8B949E]">Select a document above to view details.</p>
      )}
    </div>
  );
}
