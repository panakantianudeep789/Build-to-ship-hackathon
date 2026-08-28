const Case = require('../models/Case');
const Document = require('../models/Document');
const Extraction = require('../models/Extraction');
const Anomaly = require('../models/Anomaly');
const { analyzeCrossDocumentAnomalies, buildUnifiedProfile } = require('../services/crossDocService');
const { calculateRisk } = require('../services/riskEngine');
const { generateInvestigationReport } = require('../services/reportGenerator');
const { getDbStatus } = require('../config/db');
const { memoryCases, memoryDocs, memoryExtractions, memoryAnomalies, memoryReports } = require('./caseController');
const { demoCaseData } = require('../utils/demoData');

const analyzeCase = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (id === 'DS-1042' || id === 'demo-case-ds1042') {
      return res.json({
        message: 'Demo case analysis completed',
        riskScore: demoCaseData.case.riskScore,
        riskLevel: demoCaseData.case.riskLevel,
        status: demoCaseData.case.status,
        anomalies: demoCaseData.anomalies,
        unifiedProfile: demoCaseData.case.unifiedProfile
      });
    }

    const { isInMemoryFallback } = getDbStatus();
    let currentCase, docs, exts;

    if (isInMemoryFallback) {
      currentCase = memoryCases.find(c => c.caseId === id || c._id === id);
      docs = memoryDocs.filter(d => d.caseId === id || (currentCase && d.caseId === currentCase.caseId));
      exts = memoryExtractions.filter(e => e.caseId === id || (currentCase && e.caseId === currentCase.caseId));
    } else {
      currentCase = await Case.findOne({ $or: [{ caseId: id }, { _id: id }] });
      if (currentCase) {
        docs = await Document.find({ caseId: currentCase.caseId });
        exts = await Extraction.find({ caseId: currentCase.caseId });
      }
    }

    if (!currentCase) {
      return res.status(404).json({ message: 'Case not found' });
    }

    // Run Cross-Document Anomaly Detection
    const detectedAnomalies = analyzeCrossDocumentAnomalies(currentCase.caseId, exts, docs);
    const risk = calculateRisk(detectedAnomalies);
    const unifiedProfile = buildUnifiedProfile(currentCase, exts);

    // Save anomalies & update case
    if (isInMemoryFallback) {
      // Remove old anomalies
      for (let i = memoryAnomalies.length - 1; i >= 0; i--) {
        if (memoryAnomalies[i].caseId === currentCase.caseId) {
          memoryAnomalies.splice(i, 1);
        }
      }
      detectedAnomalies.forEach((anom, i) => {
        anom._id = 'anom-' + Date.now() + '-' + i;
        memoryAnomalies.push(anom);
      });

      currentCase.riskScore = risk.riskScore;
      currentCase.riskLevel = risk.riskLevel;
      currentCase.status = risk.status;
      currentCase.anomalyCount = detectedAnomalies.length;
      currentCase.unifiedProfile = unifiedProfile;
      currentCase.updatedAt = new Date();

      const rpt = generateInvestigationReport(currentCase, docs, exts, detectedAnomalies);
      memoryReports.push(rpt);
    } else {
      await Anomaly.deleteMany({ caseId: currentCase.caseId });
      if (detectedAnomalies.length > 0) {
        await Anomaly.insertMany(detectedAnomalies);
      }

      currentCase.riskScore = risk.riskScore;
      currentCase.riskLevel = risk.riskLevel;
      currentCase.status = risk.status;
      currentCase.anomalyCount = detectedAnomalies.length;
      currentCase.unifiedProfile = unifiedProfile;
      currentCase.updatedAt = new Date();
      await currentCase.save();
    }

    res.json({
      message: 'Cross-document analysis completed successfully',
      caseId: currentCase.caseId,
      riskScore: risk.riskScore,
      riskLevel: risk.riskLevel,
      status: risk.status,
      anomalyCount: detectedAnomalies.length,
      anomalies: detectedAnomalies,
      unifiedProfile
    });
  } catch (err) {
    next(err);
  }
};

const getCaseStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    res.json({
      caseId: id,
      pipelineStages: [
        { name: "INGEST", status: "COMPLETED" },
        { name: "CLASSIFY", status: "COMPLETED" },
        { name: "EXTRACT", status: "COMPLETED" },
        { name: "NORMALIZE", status: "COMPLETED" },
        { name: "CROSS-CHECK", status: "COMPLETED" },
        { name: "SCORE", status: "COMPLETED" },
        { name: "REPORT", status: "COMPLETED" }
      ]
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  analyzeCase,
  getCaseStatus
};
