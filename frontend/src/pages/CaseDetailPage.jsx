import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ShieldAlert, 
  FileText, 
  Table, 
  AlertTriangle, 
  ArrowRightLeft, 
  Network, 
  Calendar, 
  FileCheck2, 
  CheckCircle2,
  RefreshCw,
  Download,
  ShieldCheck,
  User,
  Loader2
} from 'lucide-react';
import AnomalyCard from '../components/AnomalyCard';
import EvidenceModal from '../components/EvidenceModal';
import KnowledgeGraph from '../components/KnowledgeGraph';
import DocumentViewer from '../components/DocumentViewer';
import TimelineView from '../components/TimelineView';
import ActionCenter from '../components/ActionCenter';
import ReportView from '../components/ReportView';
import { caseAPI } from '../services/api';
import { demoCaseData } from '../utils/demoData';
import { getStoredCaseById } from '../utils/caseStore';

export default function CaseDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview');
  const [caseData, setCaseData] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [extractions, setExtractions] = useState([]);
  const [anomalies, setAnomalies] = useState([]);
  const [timeline, setTimeline] = useState([]);
  const [graphData, setGraphData] = useState(null);
  const [report, setReport] = useState(null);
  const [selectedEvidenceAnomaly, setSelectedEvidenceAnomaly] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCase = async () => {
      if (id === 'DS-1042' || id === 'demo-case-ds1042') {
        setCaseData(demoCaseData.case);
        setDocuments(demoCaseData.documents);
        setExtractions(demoCaseData.extractions);
        setAnomalies(demoCaseData.anomalies);
        setTimeline(demoCaseData.timeline);
        setGraphData(demoCaseData.knowledgeGraph);
        setReport(demoCaseData.report);
        setLoading(false);
        return;
      }

      setLoading(true);
      let loadedFromApi = false;

      try {
        const res = await caseAPI.getCaseById(id);
        if (res.data && res.data.case) {
          setCaseData(res.data.case);
          setDocuments(res.data.documents || []);
          setExtractions(res.data.extractions || []);
          setAnomalies(res.data.anomalies || []);
          setReport(res.data.report || null);
          loadedFromApi = true;
        }
      } catch (err) {
        console.warn('Backend case fetch fallback triggered for case ID:', id);
      }

      if (!loadedFromApi) {
        const localCase = getStoredCaseById(id);
        if (localCase) {
          setCaseData(localCase);
          setDocuments(localCase.documents || []);
          setExtractions(localCase.extractions || []);
          setAnomalies(localCase.anomalies || []);
          setReport(localCase.report || null);
        } else {
          setCaseData({
            caseId: id,
            subjectName: 'New Investigation Subject',
            caseType: 'Loan Verification',
            status: 'REVIEW REQUIRED',
            riskScore: 25,
            riskLevel: 'LOW',
            summary: 'Newly created investigation case.',
            documentCount: 1,
            anomalyCount: 0
          });
        }
      }

      setLoading(false);
    };
    loadCase();
  }, [id]);

  if (loading || !caseData) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-3 font-mono text-xs text-[#8B949E]">
        <Loader2 className="w-8 h-8 text-blue-400 animate-spin" />
        <p>LOADING_CASE_INVESTIGATION_DATA...</p>
      </div>
    );
  }

  const isHighRisk = (caseData.riskScore || 0) >= 60 || caseData.riskLevel === 'HIGH' || caseData.riskLevel === 'CRITICAL';

  const tabs = [
    { id: 'overview', label: 'Overview', icon: ShieldAlert },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'extracted', label: 'Extracted Data', icon: Table },
    { id: 'anomalies', label: 'Anomalies', icon: AlertTriangle, count: anomalies.length },
    { id: 'graph', label: 'Knowledge Graph', icon: Network },
    { id: 'timeline', label: 'Timeline', icon: Calendar },
    { id: 'report', label: 'Report', icon: FileCheck2 },
  ];

  return (
    <div className="space-y-6 font-mono">
      {/* Case Header Banner */}
      <div className="bg-[#151B23] border border-[#263241] rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#263241] pb-4">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${
              isHighRisk ? 'bg-red-500/20 border-red-500/40 text-red-400' : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
            }`}>
              {isHighRisk ? <ShieldAlert className="w-6 h-6" /> : <ShieldCheck className="w-6 h-6" />}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-blue-400 font-bold">CASE_ID: {caseData.caseId}</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/30">
                  {caseData.caseType || 'Loan Verification'}
                </span>
              </div>
              <h1 className="text-xl font-extrabold text-[#E6EDF3] leading-snug">{caseData.subjectName}</h1>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <span className="text-[10px] text-[#8B949E] uppercase">RISK SCORE</span>
              <p className={`text-2xl font-bold font-mono leading-none ${isHighRisk ? 'text-red-400' : 'text-emerald-400'}`}>
                {caseData.riskScore || 0} / 100
              </p>
            </div>
            <span className={`text-xs font-bold px-3 py-1.5 rounded-lg border uppercase tracking-wider ${
              isHighRisk ? 'bg-red-500/20 text-red-300 border-red-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            }`}>
              {caseData.riskLevel || 'LOW'} RISK
            </span>
          </div>
        </div>

        {/* Tab Navigation Header */}
        <div className="flex items-center space-x-2 overflow-x-auto pt-1">
          {tabs.map((t) => {
            const Icon = t.icon;
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs transition-all shrink-0 ${
                  isActive
                    ? 'bg-blue-600/20 border border-blue-500 text-blue-300 font-bold'
                    : 'bg-[#0B0F14] border border-[#263241] text-[#8B949E] hover:text-[#E6EDF3]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
                {t.count > 0 && (
                  <span className="text-[10px] px-1.5 py-0.2 bg-red-500/20 text-red-300 rounded-full border border-red-500/40">
                    {t.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content Views */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Executive Anomaly Callout Banner */}
          {anomalies.length > 0 ? (
            <div className="bg-red-500/10 border border-red-500/40 rounded-xl p-5 space-y-3">
              <div className="flex items-center space-x-2 text-xs font-bold text-red-400">
                <AlertTriangle className="w-4 h-4" />
                <span>WHY IS THIS CASE RISKY? (TOP ANOMALY FINDINGS)</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {anomalies.slice(0, 3).map((anom, idx) => (
                  <div key={idx} className="bg-[#0B0F14] p-3.5 rounded-lg border border-red-500/30 text-xs space-y-1">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-red-400 font-bold">0{idx + 1}</span>
                      <span className="text-red-300 font-bold bg-red-500/20 px-1.5 py-0.5 rounded border border-red-500/40 uppercase">
                        {anom.severity}
                      </span>
                    </div>
                    <h4 className="font-bold text-[#E6EDF3] leading-tight">{anom.title}</h4>
                    <p className="text-[11px] text-[#8B949E] font-sans truncate">{anom.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-emerald-500/10 border border-emerald-500/40 rounded-xl p-5 flex items-center space-x-3">
              <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-wider">ZERO ANOMALIES DETECTED</h4>
                <p className="text-xs font-sans text-[#E6EDF3] mt-0.5">
                  All extracted fields across uploaded documents match consistently. No income inflation or identity mismatches were found.
                </p>
              </div>
            </div>
          )}

          <ActionCenter recommendations={report?.recommendations} anomalies={anomalies} />
        </div>
      )}

      {activeTab === 'documents' && (
        <DocumentViewer documents={documents} extractions={extractions} anomalies={anomalies} />
      )}

      {activeTab === 'extracted' && (
        <div className="bg-[#151B23] border border-[#263241] rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-bold text-[#E6EDF3]">UNIFIED NORMALIZED FIELD MATRIX</h3>
          <div className="overflow-x-auto border border-[#263241] rounded-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#0B0F14] text-[#8B949E] text-[10px] uppercase border-b border-[#263241]">
                <tr>
                  <th className="p-3">Document Type</th>
                  <th className="p-3">Extracted Entity Fields</th>
                  <th className="p-3 font-mono text-right">Confidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#263241]">
                {extractions.length > 0 ? (
                  extractions.map((ext, idx) => (
                    <tr key={idx} className="bg-[#0B0F14]">
                      <td className="p-3 font-bold text-blue-400">{ext.documentType}</td>
                      <td className="p-3 font-mono text-[#E6EDF3]">
                        {Object.entries(ext.fields || {}).map(([k, v]) => `${k}: ${v}`).join(' | ')}
                      </td>
                      <td className="p-3 text-right text-emerald-400 font-bold">
                        {Math.round((ext.confidence || 0.95) * 100)}%
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr className="bg-[#0B0F14]">
                    <td colSpan="3" className="p-4 text-center text-[#8B949E]">
                      No extracted field matrix available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'anomalies' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#E6EDF3]">DETECTED ANOMALIES ({anomalies.length})</h3>
          </div>
          {anomalies.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {anomalies.map((anom) => (
                <AnomalyCard
                  key={anom._id || anom.title}
                  anomaly={anom}
                  onViewEvidence={(a) => setSelectedEvidenceAnomaly(a)}
                />
              ))}
            </div>
          ) : (
            <div className="bg-[#151B23] border border-[#263241] rounded-xl p-8 text-center text-xs text-[#8B949E] space-y-2">
              <ShieldCheck className="w-8 h-8 text-emerald-400 mx-auto" />
              <p className="font-bold text-[#E6EDF3]">No Anomalies Flagged</p>
              <p>This case passed all cross-document comparative validation checks.</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'graph' && <KnowledgeGraph graphData={graphData} />}

      {activeTab === 'timeline' && <TimelineView timeline={timeline} />}

      {activeTab === 'report' && <ReportView report={report} caseData={caseData} />}

      {/* Evidence Modal */}
      {selectedEvidenceAnomaly && (
        <EvidenceModal
          anomaly={selectedEvidenceAnomaly}
          onClose={() => setSelectedEvidenceAnomaly(null)}
        />
      )}
    </div>
  );
}
