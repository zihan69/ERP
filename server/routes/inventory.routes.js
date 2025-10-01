// server/routes/inventory.routes.js
const express = require('express');
const router = express.Router();
const InventoryController = require('../controllers/inventory.controller');

// প্রোডাক্ট রুটস
router.post('/products', InventoryController.addProduct);        // POST /api/inventory/products
router.get('/products', InventoryController.getProducts);         // GET /api/inventory/products
router.put('/products/:id/stock', InventoryController.updateProductStock); // PUT /api/inventory/products/:id/stock
router.get('/low-stock', InventoryController.getLowStock);       // GET /api/inventory/low-stock

module.exports = router;