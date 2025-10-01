// server/routes/hr.routes.js
const express = require('express');
const router = express.Router();
const HrController = require('../controllers/hr.controller');

// বেস রুট: /api/hr
router.post('/employees', HrController.addEmployee);         // POST /api/hr/employees
router.get('/employees', HrController.getEmployees);           // GET /api/hr/employees
router.put('/employees/:id', HrController.modifyEmployee);   // PUT /api/hr/employees/:id
router.delete('/employees/:id', HrController.removeEmployee); // DELETE /api/hr/employees/:id

module.exports = router;