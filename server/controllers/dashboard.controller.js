// server/controllers/dashboard.controller.js
const db = require('../config/db.config');

// মডিউল মডেল লোড
const FinanceModel = require('../models/finance.model');
const InventoryModel = require('../models/inventory.model');

const DashboardController = {
  getOverview: async (req, res) => {
    try {
      // ১. মোট কর্মচারী সংখ্যা
      const [employeeCount] = await db.query('SELECT COUNT(employee_id) AS total_employees FROM employees');

      // ২. মোট গ্রাহক সংখ্যা
      const [customerCount] = await db.query('SELECT COUNT(customer_id) AS total_customers FROM customers');

      // ৩. আর্থিক সারসংক্ষেপ (Finance Model থেকে রিইউজ করা)
      const financialSummary = await new Promise((resolve, reject) => {
        FinanceModel.getFinancialSummary((err, results) => {
          if (err) return reject(err);
          resolve(results[0]);
        });
      });
      
      // ৪. কম মজুত পণ্য (Inventory Model থেকে রিইউজ করা)
      const lowStockProducts = await new Promise((resolve, reject) => {
        InventoryModel.getLowStockProducts((err, results) => {
          if (err) return reject(err);
          resolve(results);
        });
      });
      
      // ৫. মোট বকেয়া ইনভয়েস
      const [pendingInvoiceCount] = await db.query("SELECT COUNT(invoice_id) AS pending_invoices FROM invoices WHERE status = 'Pending'");

      const dashboardData = {
        hr: {
          total_employees: employeeCount[0].total_employees,
        },
        finance: financialSummary,
        sales: {
          total_customers: customerCount[0].total_customers,
          pending_invoices: pendingInvoiceCount[0].pending_invoices,
        },
        inventory: {
          low_stock_count: lowStockProducts.length,
          low_stock_items: lowStockProducts.slice(0, 5), // শুধু প্রথম ৫টি দেখানো হবে
        },
      };

      res.status(200).send(dashboardData);
    } catch (error) {
      console.error("Dashboard data fetching failed:", error);
      res.status(500).send({ success: false, message: "Failed to load dashboard data." });
    }
  }
};

module.exports = DashboardController;