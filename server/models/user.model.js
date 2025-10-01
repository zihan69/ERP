// server/models/user.model.js
// const db = require('../config/db.config'); // <-- সংযোগটি এখন এখানে ঠিকভাবে আসবে

const db = require('../config/db.config'); // <-- নিশ্চিত করুন এটি আছে

const UserModel = {
  // ইউজারকে username দ্বারা খুঁজে বের করা
  findByUsername: (username, callback) => {
    // এখানে query মেথড Promise-based হলে অসুবিধা নেই, কারণ auth.controller.js এ এটি callback দিয়ে ব্যবহার হচ্ছে।
    const query = 'SELECT * FROM users WHERE username = ?';
    db.query(query, [username], (err, results) => {
      if (err) return callback(err, null);
      callback(null, results[0]); 
    });
  },

  // নতুন ইউজার রেজিস্ট্রেশন
  registerUser: (data, callback) => {
    const query = 'INSERT INTO users (username, password, name, email, role) VALUES (?, ?, ?, ?, ?)';
    db.query(query, [data.username, data.password, data.name, data.email, data.role], callback);
  }
};

module.exports = UserModel;