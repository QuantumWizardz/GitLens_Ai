const express = require('express');
const router = express.Router();
const candidatesController = require('../controllers/candidates.controller');

router.get('/saved', candidatesController.getSavedCandidates);
router.post('/save', candidatesController.saveCandidate);
router.delete('/:username', candidatesController.removeCandidate);

module.exports = router;
