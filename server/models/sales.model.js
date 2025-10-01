// server/models/sales.model.js
const db = require('../config/db.config');

const SalesModel = {
  // ১. নতুন কাস্টমার যোগ করা (Create Customer)
  createCustomer: (data, callback) => {
    const query = 'INSERT INTO customers (name, email, phone, address) VALUES (?, ?, ?, ?)';
    db.query(query, [data.name, data.email, data.phone, data.address], callback);
  },

  // ২. সকল কাস্টমার তথ্য দেখা (Read All Customers)
  getAllCustomers: (callback) => {
    const query = 'SELECT customer_id, name, email, phone FROM customers ORDER BY customer_id DESC';
    db.query(query, callback);
  },

  // ৩. একটি নতুন ইনভয়েস তৈরি করা (Create Invoice)
  createInvoice: (invoiceData, callback) => {
    // ইনভয়েস টেবিল এন্ট্রি
    const invoiceQuery = 'INSERT INTO invoices (customer_id, invoice_date, due_date, total_amount, status) VALUES (?, ?, ?, ?, ?)';
    db.query(invoiceQuery, [
      invoiceData.customer_id, 
      invoiceData.invoice_date, 
      invoiceData.due_date, 
      invoiceData.total_amount, 
      invoiceData.status
    ], (err, invoiceResult) => {
      if (err) return callback(err);

      const invoiceId = invoiceResult.insertId;
      // ইনভয়েস আইটেম টেবিলে প্রতিটি আইটেম যোগ করা
      const items = invoiceData.items.map(item => [
        invoiceId,
        item.product_name,
        item.quantity,
        item.unit_price,
        item.quantity * item.unit_price 
      ]);

      const itemQuery = 'INSERT INTO invoice_items (invoice_id, product_name, quantity, unit_price, total_price) VALUES ?';
      // db.query(itemQuery, [items], callback); // এই ফাংশনটি শুধু শেষ ক্যোয়ারির কলব্যাক ব্যবহার করবে
      db.query(itemQuery, [items], (itemErr, itemResult) => {
        if (itemErr) return callback(itemErr);
        callback(null, { invoiceId: invoiceId, itemResult });
      });
    });
  },
  
  // ৪. সকল ইনভয়েস দেখা (Read All Invoices)
  getAllInvoices: (callback) => {
      const query = `
          SELECT 
              i.invoice_id, 
              i.invoice_date, 
              i.total_amount, 
              i.status,
              c.name AS customer_name
          FROM invoices i
          JOIN customers c ON i.customer_id = c.customer_id
          ORDER BY i.invoice_id DESC;
      `;
      db.query(query, callback);
  }

};

module.exports = SalesModel;