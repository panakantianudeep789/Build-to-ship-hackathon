const mongoose = require('mongoose');

const DocumentSchema = new mongoose.Schema({
  caseId: { type: String, required: true },
  filename: { type: String, required: true },
  originalName: { type: String, required: true },
  fileType: { type: String, required: true }, // mime type
  fileSize: { type: Number, required: true },
  documentType: { 
    type: String, 
    enum: [
      'IDENTITY',
      'ADDRESS_PROOF',
      'BANK_STATEMENT',
      'SALARY_SLIP',
      'TAX_DOCUMENT',
      'EMPLOYMENT_DOCUMENT',
      'INVOICE',
      'CONTRACT',
      'INSURANCE',
      'LOAN_APPLICATION',
      'BUSINESS_REGISTRATION',
      'UNKNOWN'
    ],
    default: 'UNKNOWN'
  },
  classificationConfidence: { type: Number, default: 0.95 },
  storagePath: { type: String, default: '' },
  fileUrl: { type: String, default: '' },
  processingStatus: { 
    type: String, 
    enum: ['INGESTED', 'CLASSIFIED', 'EXTRACTED', 'NORMALIZED', 'ANALYZED', 'FAILED'],
    default: 'INGESTED'
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.models.Document || mongoose.model('Document', DocumentSchema);
