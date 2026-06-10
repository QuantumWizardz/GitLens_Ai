const express = require('express');
const router = express.Router();

router.post('/login', (req, res) => { res.json({ message: "Login route" }); });
router.post('/signup', (req, res) => { res.json({ message: "Signup route" }); });
router.post('/oauth/github', (req, res) => { res.json({ message: "GitHub OAuth route" }); });

module.exports = router;
