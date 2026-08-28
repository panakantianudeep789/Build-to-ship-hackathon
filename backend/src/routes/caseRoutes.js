const express = require('express');
const router = express.Router();
const { getCases, getDemoCase, createCase, getCaseById, deleteCase } = require('../controllers/caseController');

router.get('/', getCases);
router.get('/demo', getDemoCase);
router.post('/', createCase);
router.get('/:id', getCaseById);
router.delete('/:id', deleteCase);

module.exports = router;
