const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
  caseId: { type: String, required: true },
  subjectName: { type: String, required: true },
  caseType: { type: String, required: true },
  summary: { type: String, required: true },
  riskScore: { type: Number, required: true },
  riskLevel: { type: String, required: true },
  verificationStatus: { type: String, required: true },
  documentsAnalyzed: { type: Number, required: true },
  anomaliesCount: { type: Number, required: true },
  executiveSummary: { type: String, required: true },
  anomaliesSummary: [{
    title: String,
    severity: String,
    confidence: Number,
    explanation: String,
    sources: [String]
  }],
  recommendations: [{
    action: String,
    priority: String,
    linkedAnomaly: String
  }],
  timeline: [{
    date: String,
    event: String,
    sourceDoc: String,
    flagged: Boolean
  }],
  knowledgeGraph: {
    nodes: [{ id: String, label: String, type: String, data: mongoose.Schema.Types.Mixed }],
    edges: [{ source: String, target: String, label: String }]
  },
  generatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.models.Report || mongoose.model('Report', ReportSchema);
