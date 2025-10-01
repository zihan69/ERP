// server/controllers/sales.controller.js
const SalesModel = require('../models/sales.model');

const SalesController = {
  // ১. নতুন কাস্টমার যোগ
  addCustomer: (req, res) => {
    SalesModel.createCustomer(req.body, (err, result) => {
      if (err) return res.status(500).send({ success: false, message: "Failed to add customer.", error: err.sqlMessage });
      res.status(201).send({ success: true, message: "Customer added successfully", id: result.insertId });
    });
  },

  // ২. সকল কাস্টমার দেখুন
  getCustomers: (req, res) => {
    SalesModel.getAllCustomers((err, results) => {
      if (err) return res.status(500).send({ success: false, message: "Failed to load customers." });
      res.status(200).send(results);
    });
  },

  // ৩. নতুন ইনভয়েস তৈরি
  createSalesInvoice: (req, res) => {
    const invoiceData = req.body;
    
    // সাধারণ ইনপুট যাচাই (Simple Validation)
    if (!invoiceData.customer_id || !invoiceData.items || invoiceData.items.length === 0) {
        return res.status(400).send({ success: false, message: "Missing required invoice data (customer_id or items)." });
    }
    
    // ইনভয়েস তৈরি করার লজিক মডেলে পাঠানো
    SalesModel.createInvoice(invoiceData, (err, result) => {
      if (err) {
        console.error("Invoice creation failed:", err);
        return res.status(500).send({ success: false, message: "Failed to create invoice.", error: err.sqlMessage });
      }
      res.status(201).send({ success: true, message: "Invoice created successfully", invoiceId: result.invoiceId });
    });
  },
  
  // ৪. সকল ইনভয়েস দেখুন
  getInvoices: (req, res) => {
      SalesModel.getAllInvoices((err, results) => {
        if (err) return res.status(500).send({ success: false, message: "Failed to load invoices." });
        res.status(200).send(results);
      });
  }
};

module.exports = SalesController;