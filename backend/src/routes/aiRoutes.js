const express = require('express');
const router = express.Router();
const { classifyDocument, extractInformation } = require('../services/geminiService');
const { analyzeCrossDocumentAnomalies } = require('../services/crossDocService');
const { calculateRisk } = require('../services/riskEngine');

router.post('/classify', async (req, res, next) => {
  try {
    const { filename, content } = req.body;
    const result = await classifyDocument(filename || 'document.pdf', content || '');
    res.json(result);
  } catch (err) {
    next(err);
  }
});

router.post('/extract', async (req, res, next) => {
  try {
    const { documentType, filename, content } = req.body;
    const result = await extractInformation(documentType || 'IDENTITY', filename || 'document.pdf', content || '');
    res.json(result);
  } catch (err) {
    next(err);
  }
});

router.post('/analyze', async (req, res, next) => {
  try {
    const { caseId, extractions, documents } = req.body;
    const anomalies = analyzeCrossDocumentAnomalies(caseId || 'DS-TEMP', extractions || [], documents || []);
    const risk = calculateRisk(anomalies);
    res.json({
      classification: { status: "COMPLETED" },
      entities: { count: (extractions || []).length },
      anomalies,
      riskScore: risk.riskScore,
      riskLevel: risk.riskLevel,
      recommendations: anomalies.map(a => a.recommendation)
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
