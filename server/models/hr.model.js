// server/models/hr.model.js
const db = require('../config/db.config');

const HrModel = {
  // ১. নতুন কর্মচারী যোগ করা (Create)
  createEmployee: (data, callback) => {
    const query = 'INSERT INTO employees (name, address, phone, email, join_date, salary) VALUES (?, ?, ?, ?, ?, ?)';
    db.query(query, [data.name, data.address, data.phone, data.email, data.join_date, data.salary], callback);
  },
  
  // ২. সকল কর্মচারী তথ্য দেখা (Read All)
  getAllEmployees: (callback) => {
    // ডিসেন্ডিং অর্ডারে দেখানো হচ্ছে
    const query = 'SELECT employee_id, name, email, phone, salary FROM employees ORDER BY employee_id DESC';
    db.query(query, callback);
  },
  
  // ৩. কর্মচারী তথ্য আপডেট করা (Update)
  updateEmployee: (id, data, callback) => {
    const query = 'UPDATE employees SET name = ?, address = ?, phone = ?, email = ?, join_date = ?, salary = ? WHERE employee_id = ?';
    db.query(query, [data.name, data.address, data.phone, data.email, data.join_date, data.salary, id], callback);
  },
  
  // ৪. কর্মচারী তথ্য মুছে ফেলা (Delete)
  deleteEmployee: (id, callback) => {
    const query = 'DELETE FROM employees WHERE employee_id = ?';
    db.query(query, [id], callback);
  }
};

module.exports = HrModel;