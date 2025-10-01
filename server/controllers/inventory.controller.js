// server/controllers/inventory.controller.js
const InventoryModel = require('../models/inventory.model');

const InventoryController = {
  // ১. নতুন পণ্য যোগ
  addProduct: (req, res) => {
    InventoryModel.createProduct(req.body, (err, result) => {
      if (err) return res.status(500).send({ success: false, message: "Failed to add product.", error: err.sqlMessage });
      res.status(201).send({ success: true, message: "Product added successfully", id: result.insertId });
    });
  },

  // ২. সকল পণ্য দেখুন
  getProducts: (req, res) => {
    InventoryModel.getAllProducts((err, results) => {
      if (err) return res.status(500).send({ success: false, message: "Failed to load products." });
      res.status(200).send(results);
    });
  },
  
  // ৩. মজুত আপডেট
  updateProductStock: (req, res) => {
      const productId = req.params.id;
      const { quantityChange } = req.body; // quantityChange can be positive (for incoming) or negative (for sales)
      
      if (typeof quantityChange !== 'number') {
          return res.status(400).send({ success: false, message: "Invalid quantity change." });
      }
      
      InventoryModel.updateStock(productId, quantityChange, (err, result) => {
        if (err) return res.status(500).send({ success: false, message: "Failed to update stock.", error: err.sqlMessage });
        if (result.affectedRows === 0) return res.status(404).send({ success: false, message: "Product not found." });
        res.status(200).send({ success: true, message: "Stock updated successfully." });
      });
  },
  
  // ৪. কম মজুত পণ্য
  getLowStock: (req, res) => {
      InventoryModel.getLowStockProducts((err, results) => {
        if (err) return res.status(500).send({ success: false, message: "Failed to load low stock alert." });
        res.status(200).send(results);
      });
  }
};

module.exports = InventoryController;