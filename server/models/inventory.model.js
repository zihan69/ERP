// server/models/inventory.model.js
const db = require('../config/db.config');

const InventoryModel = {
  // ১. নতুন পণ্য যোগ করা (Create Product)
  createProduct: (data, callback) => {
    const query = 'INSERT INTO products (name, sku, unit_price, current_stock, min_stock_level, description) VALUES (?, ?, ?, ?, ?, ?)';
    db.query(query, [data.name, data.sku, data.unit_price, data.current_stock, data.min_stock_level, data.description], callback);
  },

  // ২. সকল পণ্য তথ্য দেখা (Read All Products)
  getAllProducts: (callback) => {
    const query = 'SELECT * FROM products ORDER BY name ASC';
    db.query(query, callback);
  },
  
  // ৩. মজুত আপডেট করা (Update Stock)
  // এটি পারচেজ বা সেলস এর পরে স্টক আপডেট করতে ব্যবহৃত হবে
  updateStock: (productId, quantityChange, callback) => {
    // quantityChange পজিটিভ হলে স্টক বাড়বে, নেগেটিভ হলে কমবে
    const query = 'UPDATE products SET current_stock = current_stock + ? WHERE product_id = ?';
    db.query(query, [quantityChange, productId], callback);
  },
  
  // ৪. কম মজুত পণ্য (Low Stock Alert)
  getLowStockProducts: (callback) => {
      const query = 'SELECT * FROM products WHERE current_stock <= min_stock_level ORDER BY current_stock ASC';
      db.query(query, callback);
  }
};

module.exports = InventoryModel;