// server/controllers/auth.controller.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/user.model'); // UserModel ব্যবহার করা হচ্ছে

// টোকেন সিক্রেট (এটি .env ফাইলে থাকা উচিত, কিন্তু আপাতত এখানে রাখা হলো)
const JWT_SECRET = process.env.JWT_SECRET || 'your_very_secret_key_123'; 

const AuthController = {
  // ১. ইউজার লগইন ফাংশন
  login: (req, res) => {
    const { username, password } = req.body;

    // UserModel ব্যবহার করে ইউজার খোঁজা
    UserModel.findByUsername(username, (err, user) => {
      // যদি ডাটাবেস এরর হয় বা ইউজার না পাওয়া যায়
      if (err || !user) {
        // লগইন ব্যর্থতার মেসেজ সব সময় এক রাখুন যাতে নিরাপত্তা বজায় থাকে
        return res.status(401).send({ success: false, message: "Invalid username or password." });
      }

      // পাসওয়ার্ড হ্যাশ এর সাথে ইনপুট পাসওয়ার্ড তুলনা করা
      bcrypt.compare(password, user.password, (err, isMatch) => {
        if (err || !isMatch) {
          // পাসওয়ার্ড ম্যাচ না করলে
          return res.status(401).send({ success: false, message: "Invalid username or password." });
        }

        // JWT তৈরি করা
        const token = jwt.sign(
          { id: user.user_id, username: user.username, role: user.role },
          JWT_SECRET,
          { expiresIn: '1h' }
        );

        // ক্লায়েন্টকে টোকেন ফেরত দেওয়া
        res.status(200).send({ 
          success: true, 
          message: "Login successful.", 
          token: token,
          user: { 
             id: user.user_id, 
             username: user.username, 
             role: user.role, 
             name: user.name 
          }
        });
      });
    });
  },
  
  // ২. ইউজার রেজিস্ট্রেশন
  register: (req, res) => {
    const { username, password, name, email, role } = req.body;

    // পাসওয়ার্ড এনক্রিপশন (Hashing)
    bcrypt.hash(password, 10, (err, hashedPassword) => {
      if (err) {
        return res.status(500).send({ success: false, message: "Error hashing password." });
      }

      const userData = { username, password: hashedPassword, name, email, role: role || 'Admin' };
      
      UserModel.registerUser(userData, (err, result) => {
        if (err) {
          // এরর হ্যান্ডলিং এ SQL মেসেজ যোগ করা হলো
          return res.status(500).send({ success: false, message: "Registration failed. Username/Email might exist.", error: err.sqlMessage });
        }
        res.status(201).send({ success: true, message: "User registered successfully", id: result.insertId });
      });
    });
  }
};

module.exports = AuthController;