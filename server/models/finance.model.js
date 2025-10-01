// server/models/finance.model.js
const db = require('../config/db.config');

const FinanceModel = {
  // ১. নতুন ট্রানজেকশন যোগ (Income/Expense)
  createTransaction: (data, callback) => {
    const query = 'INSERT INTO transactions (date, type, amount, description, category) VALUES (?, ?, ?, ?, ?)';
    db.query(query, [data.date, data.type, data.amount, data.description, data.category], callback);
  },

  // ২. সকল ট্রানজেকশন দেখা
  getAllTransactions: (callback) => {
    const query = 'SELECT * FROM transactions ORDER BY date DESC';
    db.query(query, callback);
  },
  
  // ৩. ড্যাশবোর্ডের জন্য ফাইনান্স রিপোর্ট
  getFinancialSummary: (callback) => {
    const query = `
      SELECT 
        SUM(CASE WHEN type = 'Income' THEN amount ELSE 0 END) AS total_income,
        SUM(CASE WHEN type = 'Expense' THEN amount ELSE 0 END) AS total_expense,
        SUM(CASE WHEN type = 'Income' THEN amount ELSE -amount END) AS net_profit
      FROM transactions;
    `;
    db.query(query, callback);
  }
  
  // ইনভয়েস CRUD ফাংশনগুলি পরবর্তীতে যুক্ত করা হবে
};

module.exports = FinanceModel;