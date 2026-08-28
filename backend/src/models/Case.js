const mongoose = require('mongoose');

const CaseSchema = new mongoose.Schema({
  caseId: { type: String, required: true, unique: true }, // e.g. DS-1042
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  subjectName: { type: String, required: true },
  caseType: { 
    type: String, 
    enum: ['Loan Verification', 'Insurance Claim', 'Employee Verification', 'Vendor Verification', 'Identity Verification', 'Custom'],
    default: 'Loan Verification'
  },
  status: { 
    type: String, 
    enum: ['PROCESSING', 'VERIFIED', 'REVIEW REQUIRED', 'HIGH RISK', 'INSUFFICIENT EVIDENCE'],
    default: 'PROCESSING'
  },
  riskScore: { type: Number, default: 0 },
  riskLevel: { 
    type: String, 
    enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
    default: 'LOW'
  },
  summary: { type: String, default: '' },
  unifiedProfile: { type: mongoose.Schema.Types.Mixed, default: {} },
  documentCount: { type: Number, default: 0 },
  anomalyCount: { type: Number, default: 0 },
  isDemo: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.models.Case || mongoose.model('Case', CaseSchema);
