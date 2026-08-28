const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { uploadDocuments, getDocuments, deleteDocument } = require('../controllers/documentController');

router.post('/cases/:id/documents', upload.array('documents', 10), uploadDocuments);
router.get('/cases/:id/documents', getDocuments);
router.delete('/documents/:id', deleteDocument);

module.exports = router;
