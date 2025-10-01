// client/src/components/LoginForm.js (সম্পূর্ণ কোড প্রতিস্থাপন করুন)
import React, { useState } from 'react';
import axios from 'axios';

const styles = {
    container: { maxWidth: '400px', margin: '100px auto', padding: '30px', border: '1px solid #ccc', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', backgroundColor: 'white' },
    title: { textAlign: 'center', color: '#007bff', marginBottom: '20px' },
    input: { width: '100%', padding: '12px', margin: '8px 0', border: '1px solid #ddd', borderRadius: '4px', boxSizing: 'border-box' },
    button: { width: '100%', padding: '12px', marginTop: '15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' },
    buttonRegister: { backgroundColor: '#28a745' },
    
    // নতুন স্টাইল: ফুটার টেক্সটের জন্য
    footerText: {
        textAlign: 'center',
        marginTop: '30px', // উপরে স্পেস
        fontSize: '14px', // ফন্ট সাইজ ছোট করা হলো
        color: '#6c757d', // হালকা ধূসর রঙ ব্যবহার করা হলো
        lineHeight: '1.5' // লাইনের মধ্যে ব্যবধান
    },
    footerName: {
        fontWeight: 'bold',
        color: '#343a40' // নামটিকে গাঢ় করা হলো
    }
};

const LoginForm = ({ setAuth }) => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:5000/api/auth/login', credentials);
            
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));
            
            setAuth({ isAuthenticated: true, user: response.data.user });
            alert('Login successful!');
        } catch (error) {
            // লগইন ব্যর্থতার মেসেজটি ইমেজ থেকে সরানো হলো
            // এটি App.js-এ হ্যান্ডেল হচ্ছে
            alert('Login Failed: Check your credentials.'); 
        }
    };
    
    const handleRegister = async () => {
        const adminUser = {
            username: 'admin',
            password: 'password',
            name: 'System Admin',
            email: 'admin@erp.com',
            role: 'Admin'
        };
        try {
            await axios.post('http://localhost:5000/api/auth/register', adminUser);
            alert('Admin user "admin" registered! Password is "password". Now please Log in.');
        } catch (error) {
            alert('Registration Failed: User already exists.');
        }
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>ERP System Login</h2>
            <form onSubmit={handleLogin}>
                <input type="text" name="username" placeholder="Username (e.g., admin)" value={credentials.username} onChange={handleChange} required style={styles.input} />
                <input type="password" name="password" placeholder="Password (e.g., password)" value={credentials.password} onChange={handleChange} required style={styles.input} />
                <button type="submit" style={styles.button}>Log In</button>
            </form>
            <button onClick={handleRegister} style={{...styles.button, ...styles.buttonRegister}}>
                Setup/Register Admin (Demo)
            </button>
            
            {/* নতুন যোগ করা ফুটার */}
            <div style={styles.footerText}>
                <span>Design and Developed By</span><br/>
                <span style={styles.footerName}>Faisal Ahmed Zihan</span>
            </div>
        </div>
    );
};

export default LoginForm;