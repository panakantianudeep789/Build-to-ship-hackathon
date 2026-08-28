const Case = require('../models/Case');
const Document = require('../models/Document');
const Extraction = require('../models/Extraction');
const Anomaly = require('../models/Anomaly');
const Report = require('../models/Report');
const { getDbStatus } = require('../config/db');
const { demoCaseData } = require('../utils/demoData');

// In-memory case storage fallback
const memoryCases = [
  demoCaseData.case,
  { caseId: 'DS-1041', subjectName: 'Ananya Verma', documentCount: 4, riskScore: 12, riskLevel: 'LOW', status: 'VERIFIED', updatedAt: new Date(Date.now() - 3600000) },
  { caseId: 'DS-1040', subjectName: 'Priya Sharma', documentCount: 5, riskScore: 45, riskLevel: 'MEDIUM', status: 'Review Required', updatedAt: new Date(Date.now() - 10800000) },
  { caseId: 'DS-1039', subjectName: 'Vikram Mehta', documentCount: 7, riskScore: 88, riskLevel: 'CRITICAL', status: 'HIGH RISK', updatedAt: new Date(Date.now() - 18000000) }
];
const memoryDocs = [...demoCaseData.documents];
const memoryExtractions = [...demoCaseData.extractions];
const memoryAnomalies = [...demoCaseData.anomalies];
const memoryReports = [demoCaseData.report];

const getCases = async (req, res, next) => {
  try {
    const { isInMemoryFallback } = getDbStatus();

    if (isInMemoryFallback) {
      return res.json({ cases: memoryCases });
    }

    let cases = await Case.find().sort({ createdAt: -1 });
    if (cases.length === 0) {
      // Seed demo case if DB is empty
      const createdDemo = await Case.create(demoCaseData.case);
      cases = [createdDemo];
    }

    res.json({ cases });
  } catch (err) {
    next(err);
  }
};

const getDemoCase = async (req, res) => {
  res.json({
    case: demoCaseData.case,
    documents: demoCaseData.documents,
    extractions: demoCaseData.extractions,
    anomalies: demoCaseData.anomalies,
    timeline: demoCaseData.timeline,
    knowledgeGraph: demoCaseData.knowledgeGraph,
    report: demoCaseData.report
  });
};

const createCase = async (req, res, next) => {
  try {
    const { caseName, subjectName, caseType } = req.body;

    if (!subjectName) {
      return res.status(400).json({ message: 'Subject name is required' });
    }

    const uniqueNum = Math.floor(1000 + Math.random() * 9000);
    const caseId = `DS-${uniqueNum}`;

    const newCaseData = {
      caseId,
      subjectName,
      caseType: caseType || 'Loan Verification',
      status: 'PROCESSING',
      riskScore: 0,
      riskLevel: 'LOW',
      summary: 'Case created, awaiting document ingestion and AI cross-check analysis.',
      documentCount: 0,
      anomalyCount: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const { isInMemoryFallback } = getDbStatus();

    if (isInMemoryFallback) {
      newCaseData._id = 'case-' + Date.now();
      memoryCases.unshift(newCaseData);
      return res.status(201).json({ case: newCaseData });
    }

    const createdCase = await Case.create(newCaseData);
    res.status(201).json({ case: createdCase });
  } catch (err) {
    next(err);
  }
};

const getCaseById = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Check if demo case requested
    if (id === 'DS-1042' || id === 'demo-case-ds1042') {
      return res.json({
        case: demoCaseData.case,
        documents: demoCaseData.documents,
        extractions: demoCaseData.extractions,
        anomalies: demoCaseData.anomalies,
        timeline: demoCaseData.timeline,
        knowledgeGraph: demoCaseData.knowledgeGraph,
        report: demoCaseData.report
      });
    }

    const { isInMemoryFallback } = getDbStatus();

    if (isInMemoryFallback) {
      const c = memoryCases.find(item => item.caseId === id || item._id === id);
      if (!c) return res.status(404).json({ message: 'Case not found' });

      const docs = memoryDocs.filter(d => d.caseId === c.caseId || d.caseId === id);
      const exts = memoryExtractions.filter(e => e.caseId === c.caseId || e.caseId === id);
      const anoms = memoryAnomalies.filter(a => a.caseId === c.caseId || a.caseId === id);
      const rpt = memoryReports.find(r => r.caseId === c.caseId || r.caseId === id);

      return res.json({
        case: c,
        documents: docs,
        extractions: exts,
        anomalies: anoms,
        report: rpt || null
      });
    }

    const caseDoc = await Case.findOne({ $or: [{ caseId: id }, { _id: id }] });
    if (!caseDoc) {
      return res.status(404).json({ message: 'Case not found' });
    }

    const documents = await Document.find({ caseId: caseDoc.caseId });
    const extractions = await Extraction.find({ caseId: caseDoc.caseId });
    const anomalies = await Anomaly.find({ caseId: caseDoc.caseId });
    const report = await Report.findOne({ caseId: caseDoc.caseId });

    res.json({
      case: caseDoc,
      documents,
      extractions,
      anomalies,
      report
    });
  } catch (err) {
    next(err);
  }
};

const deleteCase = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isInMemoryFallback } = getDbStatus();

    if (isInMemoryFallback) {
      const index = memoryCases.findIndex(c => c.caseId === id || c._id === id);
      if (index !== -1) memoryCases.splice(index, 1);
      return res.json({ message: 'Case deleted successfully' });
    }

    await Case.deleteOne({ $or: [{ caseId: id }, { _id: id }] });
    await Document.deleteMany({ caseId: id });
    await Extraction.deleteMany({ caseId: id });
    await Anomaly.deleteMany({ caseId: id });

    res.json({ message: 'Case deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getCases,
  getDemoCase,
  createCase,
  getCaseById,
  deleteCase,
  memoryCases,
  memoryDocs,
  memoryExtractions,
  memoryAnomalies,
  memoryReports
};
