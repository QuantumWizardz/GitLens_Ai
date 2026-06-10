const express = require('express');
const router = express.Router();
const analysisController = require('../controllers/analysis.controller');

router.post('/full', analysisController.getFullAnalysis);

router.post('/job-match', (req, res) => {
    res.json({ message: "Job match route" });
});

router.get('/similar/:username', (req, res) => {
    res.json({ message: "Similar profiles route" });
});

module.exports = router;
