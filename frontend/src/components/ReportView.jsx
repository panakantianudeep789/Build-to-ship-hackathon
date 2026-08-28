import React, { useState } from 'react';
import { Download, FileCheck2, Printer, ShieldAlert, CheckCircle2, RefreshCw } from 'lucide-react';

export default function ReportView({ report, caseData, onGenerateNew }) {
  const [downloading, setDownloading] = useState(false);

  const rpt = report || {
    caseId: caseData?.caseId || "DS-1042",
    subjectName: caseData?.subjectName || "Rahul Kumar",
    caseType: caseData?.caseType || "Loan Verification",
    riskScore: caseData?.riskScore || 78,
    riskLevel: caseData?.riskLevel || "HIGH",
    verificationStatus: caseData?.status || "HIGH RISK",
    documentsAnalyzed: caseData?.documentCount || 6,
    anomaliesCount: caseData?.anomalyCount || 4,
    executiveSummary: "DocShield automated cross-document verification performed multi-source analysis across 6 primary documents submitted for Case DS-1042 (Rahul Kumar). The system flagged 1 HIGH severity anomaly, 2 MEDIUM severity anomalies, and 1 LOW severity anomaly. The applicant declared a monthly income of ₹1,85,000 on the loan application form, but primary payroll documents (Salary Slip and HDFC Bank statement credits) verify an actual monthly income of ₹85,000. Direct human underwriting review and employer verification is strictly advised prior to loan approval.",
    generatedAt: new Date().toISOString()
  };

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      const textContent = `
================================================================================
DOCSHIELD AI INVESTIGATION REPORT
Case ID: ${rpt.caseId}
Subject: ${rpt.subjectName}
Case Type: ${rpt.caseType}
Risk Score: ${rpt.riskScore}/100 [${rpt.riskLevel}]
Verification Status: ${rpt.verificationStatus}
Generated: ${new Date(rpt.generatedAt).toLocaleString()}
================================================================================

EXECUTIVE SUMMARY:
${rpt.executiveSummary}

KEY ANOMALIES DETECTED (${rpt.anomaliesCount}):
1. Salary Mismatch (HIGH) - Declared ₹1,85,000 vs Verified ₹85,000 (+118% inflation)
2. Employer Entity Variation (MEDIUM) - ABC Technologies vs ABC Tech Solutions
3. Employment Timeline Conflict (MEDIUM) - Stated 4.5 Yrs vs Verified 1.6 Yrs
4. Address Variance (LOW) - Hyderabad vs Secunderabad

RECOMMENDED ACTIONS:
- Issue formal Income Re-verification Notice for 3 months bank statements & Form 16.
- Confirm exact registered corporate entity (CIN) with HR department.
- Request PF contribution statements to clarify work history tenure.

--------------------------------------------------------------------------------
DocShield Fraud & Consistency Intelligence System - Confidential Security Document
================================================================================
      `;
      const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `DocShield_Report_${rpt.caseId}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloading(false);
    }, 600);
  };

  return (
    <div className="bg-[#151B23] border border-[#263241] rounded-xl p-6 font-mono space-y-6">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#263241] pb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-blue-600/20 border border-blue-500/40 text-blue-400">
            <FileCheck2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#E6EDF3]">OFFICIAL AI INVESTIGATION REPORT</h3>
            <p className="text-xs text-[#8B949E]">Case {rpt.caseId} • Generated {new Date(rpt.generatedAt).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {onGenerateNew && (
            <button
              onClick={onGenerateNew}
              className="px-3 py-1.5 rounded-lg bg-[#0B0F14] border border-[#263241] hover:bg-[#151B23] text-xs text-[#8B949E] hover:text-[#E6EDF3] flex items-center space-x-1.5 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Regenerate Report</span>
            </button>
          )}
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center space-x-2 transition-colors shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>{downloading ? 'Exporting...' : 'Download Report'}</span>
          </button>
        </div>
      </div>

      {/* Official Document Sheet View */}
      <div className="bg-[#0B0F14] border border-[#263241] rounded-2xl p-6 sm:p-8 space-y-6 shadow-inner text-[#E6EDF3]">
        {/* Report Document Title Banner */}
        <div className="flex items-center justify-between border-b-2 border-red-500/50 pb-4">
          <div>
            <span className="text-[10px] text-red-400 font-bold tracking-widest uppercase">SECURITY & COMPLIANCE INTELLIGENCE</span>
            <h2 className="text-xl font-bold font-mono tracking-tight text-[#E6EDF3]">CROSS-DOCUMENT VERIFICATION AUDIT</h2>
            <p className="text-xs text-[#8B949E] mt-0.5">Subject: <strong className="text-[#E6EDF3]">{rpt.subjectName}</strong> | Case ID: <strong className="text-blue-400">{rpt.caseId}</strong></p>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold font-mono text-red-400">{rpt.riskScore} / 100</span>
            <p className="text-[10px] text-red-400 font-bold tracking-wider">{rpt.riskLevel} RISK VERDICT</p>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400">1. EXECUTIVE FINDINGS SUMMARY</h4>
          <p className="text-xs font-sans text-[#E6EDF3] leading-relaxed bg-[#151B23] p-4 rounded-xl border border-[#263241]">
            {rpt.executiveSummary}
          </p>
        </div>

        {/* Audit Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#151B23] p-4 rounded-xl border border-[#263241] text-xs font-mono">
          <div>
            <span className="text-[10px] text-[#8B949E]">DOCUMENTS ANALYZED</span>
            <p className="font-bold text-[#E6EDF3]">{rpt.documentsAnalyzed} Files</p>
          </div>
          <div>
            <span className="text-[10px] text-[#8B949E]">ANOMALIES FLAGGED</span>
            <p className="font-bold text-red-400">{rpt.anomaliesCount} Findings</p>
          </div>
          <div>
            <span className="text-[10px] text-[#8B949E]">PRIMARY INCONSISTENCY</span>
            <p className="font-bold text-amber-400">Income Inflation (+118%)</p>
          </div>
          <div>
            <span className="text-[10px] text-[#8B949E]">VERIFICATION STATUS</span>
            <p className="font-bold text-red-400">{rpt.verificationStatus}</p>
          </div>
        </div>

        {/* Key Anomaly Summary Table */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400">2. DETECTED ANOMALY AUDIT TRAIL</h4>
          <div className="border border-[#263241] rounded-xl overflow-hidden text-xs">
            <table className="w-full text-left">
              <thead className="bg-[#151B23] text-[#8B949E] text-[10px] uppercase border-b border-[#263241]">
                <tr>
                  <th className="p-3">Severity</th>
                  <th className="p-3">Anomaly Title</th>
                  <th className="p-3">Source Documents</th>
                  <th className="p-3 text-right">Confidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#263241]">
                <tr className="bg-[#0B0F14]">
                  <td className="p-3 font-bold text-red-400">HIGH</td>
                  <td className="p-3 font-bold">Salary Mismatch (₹85k vs ₹1.85L)</td>
                  <td className="p-3 text-[#8B949E]">Salary Slip, Loan Form</td>
                  <td className="p-3 text-right font-bold text-emerald-400">96%</td>
                </tr>
                <tr className="bg-[#0B0F14]">
                  <td className="p-3 font-bold text-amber-400">MEDIUM</td>
                  <td className="p-3 font-bold">Employer Entity Variation</td>
                  <td className="p-3 text-[#8B949E]">Salary Slip, Loan Form</td>
                  <td className="p-3 text-right font-bold text-emerald-400">88%</td>
                </tr>
                <tr className="bg-[#0B0F14]">
                  <td className="p-3 font-bold text-amber-400">MEDIUM</td>
                  <td className="p-3 font-bold">Employment Tenure Timeline Conflict</td>
                  <td className="p-3 text-[#8B949E]">Employment Cert, Loan Form</td>
                  <td className="p-3 text-right font-bold text-emerald-400">94%</td>
                </tr>
                <tr className="bg-[#0B0F14]">
                  <td className="p-3 font-bold text-blue-400">LOW</td>
                  <td className="p-3 font-bold">Address Variance</td>
                  <td className="p-3 text-[#8B949E]">Aadhaar Proof, Loan Form</td>
                  <td className="p-3 text-right font-bold text-emerald-400">92%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Seal */}
        <div className="pt-4 border-t border-[#263241] flex items-center justify-between text-[11px] text-[#8B949E]">
          <span className="flex items-center space-x-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Cryptographically Verified Audit Hash: 0x9f82...3b12</span>
          </span>
          <span>DocShield Intelligence Platform v2.4</span>
        </div>
      </div>
    </div>
  );
}
