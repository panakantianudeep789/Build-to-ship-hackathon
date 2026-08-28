const mongoose = require('mongoose');

const ExtractionSchema = new mongoose.Schema({
  documentId: { type: String, required: true },
  caseId: { type: String, required: true },
  documentType: { type: String, required: true },
  fields: { type: mongoose.Schema.Types.Mixed, default: {} },
  normalizedFields: { type: mongoose.Schema.Types.Mixed, default: {} },
  confidence: { type: Number, default: 0.95 },
  rawText: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.models.Extraction || mongoose.model('Extraction', ExtractionSchema);
