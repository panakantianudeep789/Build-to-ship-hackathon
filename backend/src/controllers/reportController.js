const Report = require('../models/Report');
const Case = require('../models/Case');
const Document = require('../models/Document');
const Extraction = require('../models/Extraction');
const Anomaly = require('../models/Anomaly');
const { generateInvestigationReport } = require('../services/reportGenerator');
const { getDbStatus } = require('../config/db');
const { memoryCases, memoryDocs, memoryExtractions, memoryAnomalies, memoryReports } = require('./caseController');
const { demoCaseData } = require('../utils/demoData');

const getReport = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (id === 'DS-1042' || id === 'demo-case-ds1042') {
      return res.json({ report: demoCaseData.report });
    }

    const { isInMemoryFallback } = getDbStatus();

    if (isInMemoryFallback) {
      const rpt = memoryReports.find(r => r.caseId === id);
      if (rpt) return res.json({ report: rpt });

      // Generate on the fly
      const c = memoryCases.find(item => item.caseId === id || item._id === id);
      if (!c) return res.status(404).json({ message: 'Case not found' });

      const docs = memoryDocs.filter(d => d.caseId === c.caseId || d.caseId === id);
      const exts = memoryExtractions.filter(e => e.caseId === c.caseId || e.caseId === id);
      const anoms = memoryAnomalies.filter(a => a.caseId === c.caseId || a.caseId === id);

      const generated = generateInvestigationReport(c, docs, exts, anoms);
      memoryReports.push(generated);
      return res.json({ report: generated });
    }

    let reportDoc = await Report.findOne({ caseId: id });
    if (!reportDoc) {
      const c = await Case.findOne({ $or: [{ caseId: id }, { _id: id }] });
      if (!c) return res.status(404).json({ message: 'Case not found' });

      const docs = await Document.find({ caseId: c.caseId });
      const exts = await Extraction.find({ caseId: c.caseId });
      const anoms = await Anomaly.find({ caseId: c.caseId });

      const generated = generateInvestigationReport(c, docs, exts, anoms);
      reportDoc = await Report.create(generated);
    }

    res.json({ report: reportDoc });
  } catch (err) {
    next(err);
  }
};

const generateReport = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (id === 'DS-1042' || id === 'demo-case-ds1042') {
      return res.json({ report: demoCaseData.report });
    }

    const { isInMemoryFallback } = getDbStatus();
    let c, docs, exts, anoms;

    if (isInMemoryFallback) {
      c = memoryCases.find(item => item.caseId === id || item._id === id);
      if (!c) return res.status(404).json({ message: 'Case not found' });

      docs = memoryDocs.filter(d => d.caseId === c.caseId || d.caseId === id);
      exts = memoryExtractions.filter(e => e.caseId === c.caseId || e.caseId === id);
      anoms = memoryAnomalies.filter(a => a.caseId === c.caseId || a.caseId === id);

      const generated = generateInvestigationReport(c, docs, exts, anoms);
      // Replace existing
      const existingIdx = memoryReports.findIndex(r => r.caseId === c.caseId);
      if (existingIdx !== -1) memoryReports.splice(existingIdx, 1);
      memoryReports.push(generated);

      return res.json({ message: 'Report generated', report: generated });
    }

    c = await Case.findOne({ $or: [{ caseId: id }, { _id: id }] });
    if (!c) return res.status(404).json({ message: 'Case not found' });

    docs = await Document.find({ caseId: c.caseId });
    exts = await Extraction.find({ caseId: c.caseId });
    anoms = await Anomaly.find({ caseId: c.caseId });

    const generatedData = generateInvestigationReport(c, docs, exts, anoms);
    await Report.deleteOne({ caseId: c.caseId });
    const reportDoc = await Report.create(generatedData);

    res.json({ message: 'Report generated successfully', report: reportDoc });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getReport,
  generateReport
};
