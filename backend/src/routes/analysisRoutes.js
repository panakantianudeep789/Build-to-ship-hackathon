const express = require('express');
const router = express.Router();
const { analyzeCase, getCaseStatus } = require('../controllers/analysisController');

router.post('/cases/:id/analyze', analyzeCase);
router.get('/cases/:id/status', getCaseStatus);

module.exports = router;
