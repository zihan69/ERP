// server/routes/dashboard.routes.js
const express = require('express');
const router = express.Router();
const DashboardController = require('../controllers/dashboard.controller');

// রুট: /api/dashboard
router.get('/', DashboardController.getOverview); // GET /api/dashboard

module.exports = router;