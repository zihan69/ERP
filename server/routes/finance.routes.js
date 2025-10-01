// server/routes/finance.routes.js
const express = require('express');
const router = express.Router();
const FinanceController = require('../controllers/finance.controller');

// ট্রানজেকশন API
router.post('/transactions', FinanceController.addTransaction); // POST /api/finance/transactions
router.get('/transactions', FinanceController.getTransactions); // GET /api/finance/transactions
router.get('/summary', FinanceController.getSummary);           // GET /api/finance/summary

module.exports = router;