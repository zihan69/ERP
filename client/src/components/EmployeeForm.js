// client/src/components/EmployeeForm.js
import React, { useState } from 'react';
import axios from 'axios';

const EmployeeForm = ({ fetchEmployees }) => {
  const [employee, setEmployee] = useState({ 
    name: '', address: '', phone: '', email: '', join_date: '', salary: '' 
  });

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/hr/employees', employee);
      alert('Success: ' + response.data.message); // Updated Alert
      // Reset form
      setEmployee({ name: '', address: '', phone: '', email: '', join_date: '', salary: '' }); 
      fetchEmployees(); 
    } catch (error) {
      alert('Failed: ' + (error.response?.data?.message || error.message)); // Updated Alert
    }
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', marginBottom: '20px', borderRadius: '5px' }}>
      <h3>Add New Employee</h3> {/* Updated Title */}
      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <input type="text" name="name" placeholder="Name" value={employee.name} onChange={handleChange} required style={{ padding: '8px' }}/> {/* Updated Placeholder */}
        <input type="email" name="email" placeholder="Email" value={employee.email} onChange={handleChange} required style={{ padding: '8px' }}/> {/* Updated Placeholder */}
        <input type="text" name="phone" placeholder="Phone" value={employee.phone} onChange={handleChange} style={{ padding: '8px' }}/> {/* Updated Placeholder */}
        <input type="text" name="address" placeholder="Address" value={employee.address} onChange={handleChange} style={{ padding: '8px' }}/> {/* Updated Placeholder */}
        <input type="date" name="join_date" value={employee.join_date} onChange={handleChange} required style={{ padding: '8px' }}/>
        <input type="number" name="salary" placeholder="Salary" value={employee.salary} onChange={handleChange} required style={{ padding: '8px' }}/> {/* Updated Placeholder */}
        
        <button type="submit" style={{ gridColumn: 'span 2', padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>
          Add Employee {/* Updated Button Text */}
        </button>
      </form>
    </div>
  );
};

export default EmployeeForm;