const express = require('express');
const router = express.Router();
const { getReport, generateReport } = require('../controllers/reportController');

router.get('/cases/:id/report', getReport);
router.post('/cases/:id/report', generateReport);

module.exports = router;
