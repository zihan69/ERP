// client/src/components/EmployeeList.js
import React from 'react';
import axios from 'axios';

const EmployeeList = ({ employees, fetchEmployees }) => {
  
  // Delete Operation
  const handleDelete = async (id) => {
    if (window.confirm(`Are you sure you want to delete Employee ID: ${id}?`)) { // Updated Confirmation Text
      try {
        const response = await axios.delete(`http://localhost:5000/api/hr/employees/${id}`);
        alert('Success: ' + response.data.message); // Updated Alert
        fetchEmployees(); 
      } catch (error) {
        alert('Failed to Delete: ' + (error.response?.data?.message || error.message)); // Updated Alert
      }
    }
  };

  // Edit Operation (Placeholder)
  const handleEdit = (employee) => {
    alert(`Ready to Edit: ${employee.name}. This will open a full edit modal/form later.`); // Updated Alert
  };

  return (
    <div style={{ padding: '20px' }}>
      <h3>Employee List</h3> {/* Updated Title */}
      <table style={styles.table}>
        <thead>
          <tr style={styles.theadTr}>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Salary</th>
            <th style={styles.th}>Action</th>
          </tr> {/* Updated Table Headers */}
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.employee_id} style={styles.tbodyTr}>
              <td style={styles.td}>{emp.employee_id}</td>
              <td style={styles.td}>{emp.name}</td>
              <td style={styles.td}>{emp.email}</td>
              <td style={styles.td}>৳ {Number(emp.salary).toLocaleString()}</td>
              <td style={styles.td}>
                <button onClick={() => handleEdit(emp)} style={{ ...styles.button, backgroundColor: '#ffc107', color: 'black' }}>Edit</button> {/* Updated Button Text */}
                <button onClick={() => handleDelete(emp.employee_id)} style={{ ...styles.button, backgroundColor: '#dc3545', color: 'white' }}>Delete</button> {/* Updated Button Text */}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {employees.length === 0 && <p style={{ textAlign: 'center', marginTop: '10px' }}>No employee data found.</p>} {/* Updated Text */}
    </div>
  );
};

// Styling (Simple Inline Style) - No change needed here
const styles = {
    table: { width: '100%', borderCollapse: 'collapse', fontSize: '14px' },
    theadTr: { backgroundColor: '#e9ecef' },
    th: { border: '1px solid #ddd', padding: '10px', textAlign: 'left' },
    tbodyTr: { ':hover': { backgroundColor: '#f5f5f5' } },
    td: { border: '1px solid #ddd', padding: '10px' },
    button: { padding: '5px 10px', border: 'none', borderRadius: '3px', cursor: 'pointer', marginRight: '5px' }
};

export default EmployeeList;