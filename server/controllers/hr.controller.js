// server/controllers/hr.controller.js
const HrModel = require('../models/hr.model');

const HrController = {
  // নতুন কর্মচারী যোগ (POST)
  addEmployee: (req, res) => {
    HrModel.createEmployee(req.body, (err, result) => {
      if (err) {
        console.error("Error adding employee:", err);
        // ডাটাবেস এরর মেসেজ পাঠানো
        return res.status(500).send({ success: false, message: "কর্মচারী যোগ করতে ব্যর্থ।", error: err.sqlMessage });
      }
      res.status(201).send({ success: true, message: "কর্মচারী সফলভাবে যোগ হয়েছে", id: result.insertId });
    });
  },

  // সকল কর্মচারী দেখুন (GET)
  getEmployees: (req, res) => {
    HrModel.getAllEmployees((err, results) => {
      if (err) {
        console.error("Error fetching employees:", err);
        return res.status(500).send({ success: false, message: "ডেটা লোড করতে ব্যর্থ।" });
      }
      res.status(200).send(results); // সরাসরি অ্যারে পাঠানো
    });
  },

  // কর্মচারী তথ্য আপডেট (PUT)
  modifyEmployee: (req, res) => {
    const id = req.params.id;
    HrModel.updateEmployee(id, req.body, (err, result) => {
      if (err) {
        console.error("Error updating employee:", err);
        return res.status(500).send({ success: false, message: "আপডেট করতে ব্যর্থ।", error: err.sqlMessage });
      }
      if (result.affectedRows === 0) {
        return res.status(404).send({ success: false, message: "কর্মচারী পাওয়া যায়নি।" });
      }
      res.status(200).send({ success: true, message: "সফলভাবে আপডেট হয়েছে।" });
    });
  },

  // কর্মচারী তথ্য মুছে ফেলা (DELETE)
  removeEmployee: (req, res) => {
    const id = req.params.id;
    HrModel.deleteEmployee(id, (err, result) => {
      if (err) {
        console.error("Error deleting employee:", err);
        return res.status(500).send({ success: false, message: "মুছে ফেলতে ব্যর্থ।" });
      }
      if (result.affectedRows === 0) {
        return res.status(404).send({ success: false, message: "কর্মচারী পাওয়া যায়নি।" });
      }
      res.status(200).send({ success: true, message: "সফলভাবে মুছে ফেলা হয়েছে।" });
    });
  }
};

module.exports = HrController;