// client/src/components/DashboardOverview.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DashboardOverview = () => {
    const [data, setData] = useState({
        hr: {}, finance: {}, sales: {}, inventory: {}
    });
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/dashboard');
            setData(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Failed to fetch dashboard data:", error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);
    
    // Helper function to format currency
    const formatCurrency = (amount) => {
        if (amount === undefined || amount === null) return 'N/A';
        return `৳ ${Number(amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
    }

    if (loading) {
        return <div style={{textAlign: 'center', padding: '50px'}}>Loading Dashboard...</div>;
    }

    return (
        <div style={{ padding: '20px' }}>
            <h2>ERP System Dashboard</h2>
            <div style={styles.gridContainer}>
                
                {/* 1. Finance Summary */}
                <Card title="Financial Snapshot" color="#007bff">
                    <StatBox label="Net Profit" value={formatCurrency(data.finance.net_profit)} color={data.finance.net_profit >= 0 ? 'green' : 'red'} />
                    <StatBox label="Total Income" value={formatCurrency(data.finance.total_income)} />
                    <StatBox label="Total Expense" value={formatCurrency(data.finance.total_expense)} />
                </Card>

                {/* 2. HR Summary */}
                <Card title="HR & Workforce" color="#28a745">
                    <StatBox label="Total Employees" value={data.hr.total_employees} />
                    <StatBox label="Employee Attendance" value="95%" />
                    <StatBox label="Recruitment Need" value="2 Openings" />
                </Card>

                {/* 3. Sales Summary */}
                <Card title="Sales & Customers" color="#ffc107">
                    <StatBox label="Total Customers" value={data.sales.total_customers} />
                    <StatBox label="Pending Invoices" value={data.sales.pending_invoices} color={data.sales.pending_invoices > 0 ? 'red' : 'green'} />
                    <StatBox label="Monthly Revenue" value="N/A" />
                </Card>

                {/* 4. Inventory Summary */}
                <Card title="Inventory Alerts" color="#dc3545">
                    <StatBox label="Low Stock Items" value={data.inventory.low_stock_count} color={data.inventory.low_stock_count > 0 ? 'red' : 'green'} />
                    <div style={{marginTop: '10px', padding: '10px', backgroundColor: '#f9f9f9', borderRadius: '4px'}}>
                        <p style={{margin: '0 0 5px 0', fontSize: '14px', fontWeight: 'bold'}}>Items to Reorder:</p>
                        <ul style={{margin: 0, paddingLeft: '20px', fontSize: '13px'}}>
                            {data.inventory.low_stock_items?.map(item => (
                                <li key={item.product_id}>{item.name} (Stock: {item.current_stock})</li>
                            ))}
                            {data.inventory.low_stock_count === 0 && <li>No low stock items.</li>}
                        </ul>
                    </div>
                </Card>
                
            </div>
        </div>
    );
};

// Sub-Component: Card
const Card = ({ title, children, color }) => (
    <div style={{ ...styles.card, borderTop: `4px solid ${color}` }}>
        <h4 style={{ margin: '0 0 15px 0', color: color }}>{title}</h4>
        {children}
    </div>
);

// Sub-Component: StatBox
const StatBox = ({ label, value, color }) => (
    <div style={styles.statBox}>
        <p style={styles.statLabel}>{label}</p>
        <h5 style={{ ...styles.statValue, color: color || '#343a40' }}>{value}</h5>
    </div>
);

// স্টাইলস
const styles = {
    gridContainer: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' },
    card: { padding: '20px', border: '1px solid #ddd', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', backgroundColor: 'white' },
    statBox: { marginBottom: '10px', borderBottom: '1px dotted #eee', paddingBottom: '5px' },
    statLabel: { margin: 0, fontSize: '13px', color: '#6c757d' },
    statValue: { margin: 0, fontSize: '18px', fontWeight: 'bold' }
};

export default DashboardOverview;