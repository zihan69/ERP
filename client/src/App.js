// client/src/App.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import LoginForm from './components/LoginForm'; // <-- নতুন কম্পোনেন্ট

// মডিউল কম্পোনেন্ট
import DashboardOverview from './components/DashboardOverview'; 
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import FinanceDashboard from './components/FinanceDashboard';
import SalesDashboard from './components/SalesDashboard'; 
import InventoryDashboard from './components/InventoryDashboard';

// API কল করার সময় টোকেন পাঠানোর জন্য একটি ডিফল্ট হেডার সেট করা
const setAuthHeader = (token) => {
    if (token) {
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
        delete axios.defaults.headers.common['Authorization'];
    }
};

function App() {
  const [auth, setAuth] = useState({ 
      isAuthenticated: false, 
      user: null 
  });
  const [employees, setEmployees] = useState([]);
  const [activeModule, setActiveModule] = useState('Dashboard'); 

  // Check Local Storage for Auth on Mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    if (token && user) {
        setAuthHeader(token);
        setAuth({ isAuthenticated: true, user: JSON.parse(user) });
    }
  }, []);
  
  // Fetch Employee Data (existing function)
  const fetchEmployees = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/hr/employees');
      setEmployees(response.data);
    } catch (error) {
      console.error("Failed to load employee data:", error);
    }
  };

  useEffect(() => {
    if (auth.isAuthenticated && activeModule === 'HR') {
        fetchEmployees();
    }
  }, [activeModule, auth.isAuthenticated]);

  const handleLogout = () => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setAuthHeader(null);
      setAuth({ isAuthenticated: false, user: null });
      setActiveModule('Dashboard');
      alert('Logged out successfully.');
  };


  // Render the active module
  const renderModule = () => {
    switch (activeModule) {
      case 'Dashboard':
        return <DashboardOverview />;
      case 'HR':
        return (<><EmployeeForm fetchEmployees={fetchEmployees} /><hr /><EmployeeList employees={employees} fetchEmployees={fetchEmployees} /></>);
      case 'Finance':
        return <FinanceDashboard />;
      case 'Sales':
        return <SalesDashboard />;
      case 'Inventory':
        return <InventoryDashboard />;
      default:
        return <div>Select a module.</div>;
    }
  };

  if (!auth.isAuthenticated) {
    return <LoginForm setAuth={setAuth} />;
  }

  return (
    <div className="App" style={{ fontFamily: 'Arial, sans-serif', padding: '20px', maxWidth: '1400px', margin: 'auto' }}>
      <header style={styles.header}>
        <h1 style={styles.title}>Basic ERP System</h1>
        <div style={styles.userInfo}>
            <span style={{marginRight: '15px'}}>Welcome, {auth.user.name || auth.user.username} ({auth.user.role})</span>
            <button onClick={handleLogout} style={styles.logoutButton}>Logout</button>
        </div>
      </header>
      
      {/* Simple Navigation Tabs */}
      <div style={styles.navBar}>
        <button onClick={() => setActiveModule('Dashboard')} style={{ ...styles.navButton, ...(activeModule === 'Dashboard' && styles.activeButton) }}>Dashboard</button>
        <button onClick={() => setActiveModule('HR')} style={{ ...styles.navButton, ...(activeModule === 'HR' && styles.activeButton) }}>HR Module</button>
        <button onClick={() => setActiveModule('Finance')} style={{ ...styles.navButton, ...(activeModule === 'Finance' && styles.activeButton) }}>Finance Module</button>
        <button onClick={() => setActiveModule('Sales')} style={{ ...styles.navButton, ...(activeModule === 'Sales' && styles.activeButton) }}>Sales Module</button>
        <button onClick={() => setActiveModule('Inventory')} style={{ ...styles.navButton, ...(activeModule === 'Inventory' && styles.activeButton) }}>Inventory Module</button>
      </div>
      
      {renderModule()}
    </div>
  );
}

// Navigation Styles
const styles = {
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #007bff', paddingBottom: '10px', marginBottom: '20px' },
    title: { margin: 0, color: '#343a40' },
    userInfo: { display: 'flex', alignItems: 'center', fontSize: '15px' },
    logoutButton: { padding: '8px 15px', border: 'none', backgroundColor: '#dc3545', color: 'white', cursor: 'pointer', borderRadius: '4px' },
    navBar: { display: 'flex', gap: '10px', marginBottom: '20px', borderBottom: '1px solid #ccc', paddingBottom: '10px' },
    navButton: { padding: '10px 20px', border: 'none', backgroundColor: '#f8f9fa', cursor: 'pointer', borderRadius: '5px', transition: 'background-color 0.3s' },
    activeButton: { backgroundColor: '#007bff', color: 'white' }
};

export default App;