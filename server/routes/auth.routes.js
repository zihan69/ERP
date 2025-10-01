// server/routes/auth.routes.js
const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/auth.controller');

// বেস রুট: /api/auth
router.post('/login', AuthController.login);
router.post('/register', AuthController.register); // শুধুমাত্র প্রাথমিক সেটআপের জন্য

module.exports = router;