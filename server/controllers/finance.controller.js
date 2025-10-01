// server/controllers/finance.controller.js
const FinanceModel = require('../models/finance.model');

const FinanceController = {
  // নতুন ট্রানজেকশন যোগ
  addTransaction: (req, res) => {
    FinanceModel.createTransaction(req.body, (err, result) => {
      if (err) {
        return res.status(500).send({ success: false, message: "Transaction failed.", error: err.sqlMessage });
      }
      res.status(201).send({ success: true, message: "Transaction added successfully", id: result.insertId });
    });
  },

  // সকল ট্রানজেকশন দেখুন
  getTransactions: (req, res) => {
    FinanceModel.getAllTransactions((err, results) => {
      if (err) {
        return res.status(500).send({ success: false, message: "Failed to load transactions." });
      }
      res.status(200).send(results);
    });
  },
  
  // আর্থিক সারসংক্ষেপ (Summary)
  getSummary: (req, res) => {
      FinanceModel.getFinancialSummary((err, results) => {
        if (err) {
            return res.status(500).send({ success: false, message: "Failed to load summary." });
        }
        res.status(200).send(results[0]); // শুধু প্রথম রো পাঠানো হচ্ছে
      });
  }
};

module.exports = FinanceController;