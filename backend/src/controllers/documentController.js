const fs = require('fs');
const Document = require('../models/Document');
const Extraction = require('../models/Extraction');
const Case = require('../models/Case');
const { classifyDocument, extractInformation } = require('../services/geminiService');
const { getDbStatus } = require('../config/db');
const { memoryDocs, memoryExtractions, memoryCases } = require('./caseController');

const uploadDocuments = async (req, res, next) => {
  try {
    const { id } = req.params; // caseId
    const files = req.files;

    if (!files || files.length === 0) {
      return res.status(400).json({ message: 'No files uploaded' });
    }

    const { isInMemoryFallback } = getDbStatus();
    const uploadedDocs = [];
    const createdExtractions = [];

    for (const file of files) {
      let fileContent = '';
      try {
        if (fs.existsSync(file.path)) {
          fileContent = fs.readFileSync(file.path, 'utf8');
        }
      } catch (err) {
        console.warn('Failed to read text file content:', err.message);
      }

      const classification = await classifyDocument(file.originalname, fileContent);
      
      const docData = {
        _id: 'doc-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        caseId: id,
        filename: file.filename,
        originalName: file.originalname,
        fileType: file.mimetype,
        fileSize: file.size,
        documentType: classification.documentType,
        classificationConfidence: classification.confidence,
        storagePath: file.path,
        processingStatus: 'EXTRACTED',
        createdAt: new Date()
      };

      const extractedResult = await extractInformation(classification.documentType, file.originalname, fileContent);

      const extData = {
        _id: 'ext-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        documentId: docData._id,
        caseId: id,
        documentType: classification.documentType,
        fields: extractedResult.fields,
        confidence: extractedResult.confidence,
        createdAt: new Date()
      };

      if (isInMemoryFallback) {
        memoryDocs.push(docData);
        memoryExtractions.push(extData);
        uploadedDocs.push(docData);
        createdExtractions.push(extData);
      } else {
        const docRecord = await Document.create(docData);
        extData.documentId = docRecord._id.toString();
        const extRecord = await Extraction.create(extData);
        uploadedDocs.push(docRecord);
        createdExtractions.push(extRecord);
      }
    }

    // Update Case document count
    if (isInMemoryFallback) {
      const targetCase = memoryCases.find(c => c.caseId === id || c._id === id);
      if (targetCase) {
        targetCase.documentCount = (targetCase.documentCount || 0) + uploadedDocs.length;
      }
    } else {
      await Case.updateOne(
        { $or: [{ caseId: id }, { _id: id }] },
        { $inc: { documentCount: uploadedDocs.length }, updatedAt: new Date() }
      );
    }

    res.status(201).json({
      message: `${uploadedDocs.length} document(s) successfully processed`,
      documents: uploadedDocs,
      extractions: createdExtractions
    });
  } catch (err) {
    next(err);
  }
};

const getDocuments = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isInMemoryFallback } = getDbStatus();

    if (isInMemoryFallback) {
      const docs = memoryDocs.filter(d => d.caseId === id);
      return res.json({ documents: docs });
    }

    const documents = await Document.find({ caseId: id });
    res.json({ documents });
  } catch (err) {
    next(err);
  }
};

const deleteDocument = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isInMemoryFallback } = getDbStatus();

    if (isInMemoryFallback) {
      const idx = memoryDocs.findIndex(d => d._id === id);
      if (idx !== -1) memoryDocs.splice(idx, 1);
      return res.json({ message: 'Document deleted' });
    }

    await Document.deleteOne({ _id: id });
    await Extraction.deleteMany({ documentId: id });
    res.json({ message: 'Document deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  uploadDocuments,
  getDocuments,
  deleteDocument
};
