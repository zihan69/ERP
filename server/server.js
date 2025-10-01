// server/server.js (সম্পূর্ণ কোড প্রতিস্থাপন করুন)
require('dotenv').config(); 
const express = require('express');
const cors = require('cors');
// const mysql = require('mysql'); // প্রয়োজন নেই
// const util = require('util'); // প্রয়োজন নেই

const db = require('./config/db.config'); // <-- পরিবর্তন: সংযোগ এখান থেকে আসবে

// রুটস আমদানি
const hrRoutes = require('./routes/hr.routes');
const financeRoutes = require('./routes/finance.routes');
const salesRoutes = require('./routes/sales.routes'); 
const inventoryRoutes = require('./routes/inventory.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const authRoutes = require('./routes/auth.routes'); 

const app = express();
const PORT = process.env.PORT || 5000;

// মিডলওয়্যার সেটআপ
app.use(cors());
app.use(express.json()); 

// রুটস যোগ করা
app.use('/api/hr', hrRoutes);       
app.use('/api/finance', financeRoutes);
app.use('/api/sales', salesRoutes);     
app.use('/api/inventory', inventoryRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/auth', authRoutes); 

// টেস্টিং রুট
app.get('/', (req, res) => {
  res.send('🚀 ERP Backend is Running!');
});

// সার্ভার চালু করা
app.listen(PORT, () => {
  console.log(`💡 সার্ভারটি চলছে http://localhost:${PORT}`);
});
// db.connect(err => { ... }); // <-- এই অংশটি db.config.js এ সরানো হয়েছে