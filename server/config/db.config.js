// server/config/db.config.js (সম্পূর্ণ কোড প্রতিস্থাপন করুন)
const mysql = require('mysql');
const util = require('util');

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// db.query কে Promise-based ফাংশনে রূপান্তর
connection.query = util.promisify(connection.query);

connection.connect(err => {
    if (err) {
        console.error('❌ MySQL সংযোগ ব্যর্থ: ' + err.stack);
        // প্রসেস এক্সিট না করে এরর দেখান, যাতে সার্ভার চালু থাকে
        return; 
    }
    console.log('✅ MySQL ডাটাবেসের সাথে সফলভাবে সংযুক্ত, ID: ' + connection.threadId);
});

module.exports = connection;