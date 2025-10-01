// server/routes/sales.routes.js
const express = require('express');
const router = express.Router();
const SalesController = require('../controllers/sales.controller');

// কাস্টমার রুটস
router.post('/customers', SalesController.addCustomer);      // POST /api/sales/customers
router.get('/customers', SalesController.getCustomers);        // GET /api/sales/customers

// ইনভয়েস রুটস
router.post('/invoices', SalesController.createSalesInvoice); // POST /api/sales/invoices
router.get('/invoices', SalesController.getInvoices);         // GET /api/sales/invoices

module.exports = router;