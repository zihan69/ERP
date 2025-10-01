// client/src/components/FinanceDashboard.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const FinanceDashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ total_income: 0, total_expense: 0, net_profit: 0 });
  const [newTransaction, setNewTransaction] = useState({
    date: new Date().toISOString().slice(0, 10),
    type: 'Income',
    amount: '',
    description: '',
    category: '',
  });

  // ফাংশন: ট্রানজেকশন ডেটা ফেচ করা
  const fetchData = async () => {
    try {
      const [transRes, summaryRes] = await Promise.all([
        axios.get('http://localhost:5000/api/finance/transactions'),
        axios.get('http://localhost:5000/api/finance/summary')
      ]);
      setTransactions(transRes.data);
      setSummary(summaryRes.data);
    } catch (error) {
      console.error("Failed to fetch finance data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    setNewTransaction({ ...newTransaction, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/finance/transactions', newTransaction);
      alert('Success: ' + response.data.message);
      setNewTransaction({ date: new Date().toISOString().slice(0, 10), type: 'Income', amount: '', description: '', category: '' });
      fetchData(); // ডেটা পুনরায় লোড করুন
    } catch (error) {
      alert('Failed: ' + (error.response?.data?.message || error.message));
    }
  };
  
  const formatCurrency = (amount) => {
      return `৳ ${Number(amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: 'auto' }}>
      <h2>Finance & Accounting</h2>
      
      {/* Financial Summary */}
      <div style={styles.summaryContainer}>
        <SummaryBox title="Total Income" amount={summary.total_income} color="#28a745" />
        <SummaryBox title="Total Expense" amount={summary.total_expense} color="#dc3545" />
        <SummaryBox title="Net Profit" amount={summary.net_profit} color="#007bff" />
      </div>

      {/* Transaction Form */}
      <div style={styles.formContainer}>
        <h3>Add New Transaction</h3>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input type="date" name="date" value={newTransaction.date} onChange={handleChange} required style={styles.input} />
          <select name="type" value={newTransaction.type} onChange={handleChange} required style={styles.input}>
            <option value="Income">Income</option>
            <option value="Expense">Expense</option>
          </select>
          <input type="number" name="amount" placeholder="Amount" value={newTransaction.amount} onChange={handleChange} required style={styles.input} />
          <input type="text" name="category" placeholder="Category (e.g., Sales, Salary)" value={newTransaction.category} onChange={handleChange} required style={styles.input} />
          <input type="text" name="description" placeholder="Description" value={newTransaction.description} onChange={handleChange} required style={{ ...styles.input, gridColumn: 'span 2' }} />
          <button type="submit" style={styles.button}>Add Transaction</button>
        </form>
      </div>

      {/* Transaction List */}
      <h3 style={{ marginTop: '30px' }}>Transaction History</h3>
      <table style={styles.table}>
        <thead>
          <tr style={styles.theadTr}>
            <th style={styles.th}>Date</th>
            <th style={styles.th}>Type</th>
            <th style={styles.th}>Category</th>
            <th style={styles.th}>Description</th>
            <th style={styles.th}>Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.transaction_id}>
              <td style={styles.td}>{t.date.split('T')[0]}</td>
              <td style={{ ...styles.td, color: t.type === 'Income' ? 'green' : 'red' }}>{t.type}</td>
              <td style={styles.td}>{t.category}</td>
              <td style={styles.td}>{t.description}</td>
              <td style={styles.td}>{formatCurrency(t.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {transactions.length === 0 && <p style={{ textAlign: 'center' }}>No transactions recorded.</p>}
    </div>
  );
};

// Summary Box Component
const SummaryBox = ({ title, amount, color }) => (
    <div style={{ ...styles.box, borderLeft: `5px solid ${color}` }}>
        <p style={styles.boxTitle}>{title}</p>
        <h4 style={{ ...styles.boxAmount, color }}>{`৳ ${Number(amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`}</h4>
    </div>
);


// স্টাইলস
const styles = {
    summaryContainer: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '30px' },
    box: { padding: '15px', border: '1px solid #eee', borderRadius: '4px', backgroundColor: '#f9f9f9' },
    boxTitle: { margin: '0 0 5px 0', fontSize: '14px', color: '#555' },
    boxAmount: { margin: 0, fontSize: '20px' },
    
    formContainer: { padding: '20px', border: '1px solid #ccc', borderRadius: '5px' },
    form: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' },
    input: { padding: '10px', border: '1px solid #ddd', borderRadius: '4px' },
    button: { gridColumn: 'span 2', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' },

    table: { width: '100%', borderCollapse: 'collapse', fontSize: '14px', marginTop: '10px' },
    theadTr: { backgroundColor: '#e9ecef' },
    th: { border: '1px solid #ddd', padding: '12px', textAlign: 'left' },
    td: { border: '1px solid #ddd', padding: '12px' },
};

export default FinanceDashboard;