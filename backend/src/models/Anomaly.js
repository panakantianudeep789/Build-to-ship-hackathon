const mongoose = require('mongoose');

const AnomalySchema = new mongoose.Schema({
  caseId: { type: String, required: true },
  title: { type: String, required: true },
  type: { 
    type: String, 
    enum: [
      'IDENTITY_MISMATCH',
      'DOB_MISMATCH',
      'ADDRESS_MISMATCH',
      'SALARY_MISMATCH',
      'EMPLOYER_MISMATCH',
      'EMPLOYMENT_TIMELINE_CONFLICT',
      'ACCOUNT_MISMATCH',
      'DATE_ANOMALY',
      'DUPLICATE_DOCUMENT',
      'MISSING_DOCUMENT',
      'NUMERICAL_ANOMALY'
    ],
    required: true
  },
  severity: { 
    type: String, 
    enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
    required: true 
  },
  confidence: { type: Number, default: 0.9 }, // 0.0 - 1.0 or 0 - 100
  description: { type: String, required: true },
  sourceDocuments: [{
    documentId: String,
    filename: String,
    documentType: String,
    extractedValue: mongoose.Schema.Types.Mixed
  }],
  evidence: {
    sourceA: {
      docName: String,
      field: String,
      value: mongoose.Schema.Types.Mixed
    },
    sourceB: {
      docName: String,
      field: String,
      value: mongoose.Schema.Types.Mixed
    },
    difference: mongoose.Schema.Types.Mixed,
    expectedValue: mongoose.Schema.Types.Mixed,
    actualValue: mongoose.Schema.Types.Mixed
  },
  recommendation: { type: String, required: true },
  impactScore: { type: Number, default: 10 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.models.Anomaly || mongoose.model('Anomaly', AnomalySchema);
