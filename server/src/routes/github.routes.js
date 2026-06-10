const express = require('express');
const router = express.Router();

router.get('/:username/profile', (req, res) => { res.json({ message: "Profile route" }); });
router.get('/:username/repositories', (req, res) => { res.json({ message: "Repositories route" }); });
router.get('/:username/contributions', (req, res) => { res.json({ message: "Contributions route" }); });
router.get('/:username/events', (req, res) => { res.json({ message: "Events route" }); });

module.exports = router;
