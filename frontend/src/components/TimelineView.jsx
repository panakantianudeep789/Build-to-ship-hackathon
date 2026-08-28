import React from 'react';
import { Calendar, AlertCircle, FileText, CheckCircle2 } from 'lucide-react';

export default function TimelineView({ timeline = [] }) {
  const defaultEvents = [
    { date: "12-Aug-1995", event: "Date of Birth (PAN Card & Aadhaar Verification)", sourceDoc: "pan_card_rahul.pdf", flagged: false },
    { date: "15-Jan-2025", event: "Employment Commenced at ABC Technologies Pvt Ltd", sourceDoc: "employment_cert_abc.pdf", flagged: false },
    { date: "01-Aug-2026", event: "Monthly Net Salary Credited ₹84,500 via HDFC Payroll", sourceDoc: "bank_statement_hdfc.pdf", flagged: false },
    { date: "10-Aug-2026", event: "Salary Slip Issued ₹85,000 Net Pay", sourceDoc: "salary_slip_august_2026.pdf", flagged: false },
    { date: "24-Aug-2026", event: "Loan Application Submitted (Income: ₹1,85,000; Tenure: 4.5 Yrs)", sourceDoc: "loan_application_form.pdf", flagged: true }
  ];

  const events = timeline.length > 0 ? timeline : defaultEvents;

  return (
    <div className="bg-[#151B23] border border-[#263241] rounded-xl p-5 space-y-4 font-mono">
      <div className="flex items-center space-x-2 border-b border-[#263241] pb-3">
        <Calendar className="w-5 h-5 text-blue-400" />
        <h3 className="text-sm font-bold text-[#E6EDF3]">DOCUMENT EVENT CHRONOLOGICAL TIMELINE</h3>
      </div>

      <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#263241]">
        {events.map((evt, idx) => (
          <div key={idx} className="relative flex items-start space-x-4 group">
            {/* Timeline Node Point */}
            <div
              className={`absolute -left-6 top-1 w-5 h-5 rounded-full border flex items-center justify-center text-[10px] font-bold ${
                evt.flagged
                  ? 'bg-red-500/20 border-red-500 text-red-400 animate-pulse'
                  : 'bg-[#111827] border-blue-500/50 text-blue-400'
              }`}
            >
              {evt.flagged ? '!' : '✓'}
            </div>

            {/* Event Content */}
            <div
              className={`p-3.5 rounded-xl border w-full text-xs transition-all ${
                evt.flagged
                  ? 'bg-red-500/10 border-red-500/40 text-red-300'
                  : 'bg-[#0B0F14] border-[#263241] text-[#E6EDF3]'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-blue-400">{evt.date}</span>
                <span className="text-[10px] text-[#8B949E] flex items-center space-x-1">
                  <FileText className="w-3 h-3" />
                  <span>{evt.sourceDoc}</span>
                </span>
              </div>
              <p className="font-sans font-medium text-xs leading-relaxed">{evt.event}</p>
              {evt.flagged && (
                <span className="mt-2 inline-flex items-center space-x-1 text-[10px] font-bold text-red-400 uppercase tracking-wider bg-red-500/20 px-2 py-0.5 rounded border border-red-500/40">
                  <AlertCircle className="w-3 h-3" />
                  <span>CONTRADICTING DATE & TENURE CLAIM</span>
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
