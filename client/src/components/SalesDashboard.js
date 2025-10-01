// client/src/components/SalesDashboard.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const SalesDashboard = () => {
    const [customers, setCustomers] = useState([]);
    const [invoices, setInvoices] = useState([]);
    const [newCustomer, setNewCustomer] = useState({ name: '', email: '', phone: '', address: '' });
    const [newInvoice, setNewInvoice] = useState({
        customer_id: '',
        invoice_date: new Date().toISOString().slice(0, 10),
        due_date: '',
        status: 'Pending',
        items: [{ product_name: '', quantity: 1, unit_price: 0 }]
    });

    // --- Data Fetching ---
    const fetchData = async () => {
        try {
            const [custRes, invRes] = await Promise.all([
                axios.get('http://localhost:5000/api/sales/customers'),
                axios.get('http://localhost:5000/api/sales/invoices')
            ]);
            setCustomers(custRes.data);
            setInvoices(invRes.data);
            if (custRes.data.length > 0) {
                setNewInvoice(prev => ({ ...prev, customer_id: custRes.data[0].customer_id }));
            }
        } catch (error) {
            console.error("Failed to fetch sales data:", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // --- Customer Logic ---
    const handleCustomerChange = (e) => {
        setNewCustomer({ ...newCustomer, [e.target.name]: e.target.value });
    };

    const handleCustomerSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/sales/customers', newCustomer);
            alert('Success: Customer added successfully!');
            setNewCustomer({ name: '', email: '', phone: '', address: '' });
            fetchData();
        } catch (error) {
            alert('Failed to add customer: ' + (error.response?.data?.message || error.message));
        }
    };

    // --- Invoice Logic ---
    const handleInvoiceChange = (e) => {
        setNewInvoice({ ...newInvoice, [e.target.name]: e.target.value });
    };

    const handleItemChange = (index, e) => {
        const updatedItems = newInvoice.items.map((item, i) => {
            if (i === index) {
                const updatedItem = { ...item, [e.target.name]: e.target.value };
                // Calculate total price for the item
                updatedItem.total_price = updatedItem.quantity * updatedItem.unit_price; 
                return updatedItem;
            }
            return item;
        });

        // Calculate total invoice amount
        const totalAmount = updatedItems.reduce((sum, item) => sum + (item.quantity * item.unit_price), 0);

        setNewInvoice({ ...newInvoice, items: updatedItems, total_amount: totalAmount });
    };

    const addItem = () => {
        setNewInvoice({ ...newInvoice, items: [...newInvoice.items, { product_name: '', quantity: 1, unit_price: 0 }] });
    };

    const handleInvoiceSubmit = async (e) => {
        e.preventDefault();
        
        // Final calculation for safety
        const totalAmount = newInvoice.items.reduce((sum, item) => sum + (item.quantity * item.unit_price), 0);

        try {
            const payload = {
                ...newInvoice,
                total_amount: totalAmount,
                // Ensure quantity and price are numbers
                items: newInvoice.items.map(item => ({...item, quantity: Number(item.quantity), unit_price: Number(item.unit_price)}))
            };
            
            await axios.post('http://localhost:5000/api/sales/invoices', payload);
            alert('Success: Invoice created!');
            fetchData();
            // Reset invoice form
            setNewInvoice({
                customer_id: customers[0]?.customer_id || '',
                invoice_date: new Date().toISOString().slice(0, 10),
                due_date: '',
                status: 'Pending',
                items: [{ product_name: '', quantity: 1, unit_price: 0 }]
            });

        } catch (error) {
            alert('Failed to create invoice: ' + (error.response?.data?.message || error.message));
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Sales & Marketing Module</h2>
            
            {/* Customer Management */}
            <div style={styles.section}>
                <h3>Customer Management (CRM)</h3>
                
                {/* Add Customer Form */}
                <form onSubmit={handleCustomerSubmit} style={styles.formInline}>
                    <input type="text" name="name" placeholder="Name" value={newCustomer.name} onChange={handleCustomerChange} required style={styles.input} />
                    <input type="email" name="email" placeholder="Email" value={newCustomer.email} onChange={handleCustomerChange} required style={styles.input} />
                    <button type="submit" style={{ ...styles.button, backgroundColor: '#17a2b8' }}>Add Customer</button>
                </form>
                
                {/* Customer List (Simplified) */}
                <h4 style={{marginTop: '20px'}}>Customer List</h4>
                <table style={styles.table}>
                    <thead>
                        <tr style={styles.theadTr}><th style={styles.th}>ID</th><th style={styles.th}>Name</th><th style={styles.th}>Email</th><th style={styles.th}>Phone</th></tr>
                    </thead>
                    <tbody>
                        {customers.map(c => (
                            <tr key={c.customer_id}>
                                <td style={styles.td}>{c.customer_id}</td>
                                <td style={styles.td}>{c.name}</td>
                                <td style={styles.td}>{c.email}</td>
                                <td style={styles.td}>{c.phone}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            
            <hr style={{margin: '40px 0'}} />
            
            {/* Invoice Creation */}
            <div style={styles.section}>
                <h3>Invoice Generation</h3>
                <form onSubmit={handleInvoiceSubmit} style={{...styles.form, gridTemplateColumns: '1fr 1fr 1fr'}}>
                    
                    {/* Invoice Header Details */}
                    <select name="customer_id" value={newInvoice.customer_id} onChange={handleInvoiceChange} required style={styles.input}>
                        <option value="">Select Customer</option>
                        {customers.map(c => <option key={c.customer_id} value={c.customer_id}>{c.name} ({c.email})</option>)}
                    </select>
                    <input type="date" name="invoice_date" value={newInvoice.invoice_date} onChange={handleInvoiceChange} required style={styles.input} />
                    <input type="date" name="due_date" placeholder="Due Date" value={newInvoice.due_date} onChange={handleInvoiceChange} style={styles.input} />
                    <select name="status" value={newInvoice.status} onChange={handleInvoiceChange} style={styles.input}>
                        <option value="Pending">Pending</option>
                        <option value="Paid">Paid</option>
                    </select>
                    
                    {/* Invoice Items */}
                    <div style={{ gridColumn: 'span 3', marginTop: '15px' }}>
                        <h4>Items:</h4>
                        {newInvoice.items.map((item, index) => (
                            <div key={index} style={styles.itemRow}>
                                <input type="text" name="product_name" placeholder="Item Name" value={item.product_name} onChange={(e) => handleItemChange(index, e)} required style={{...styles.input, flexGrow: 2}} />
                                <input type="number" name="quantity" placeholder="Qty" value={item.quantity} onChange={(e) => handleItemChange(index, e)} required min="1" style={{...styles.input, width: '60px'}} />
                                <input type="number" name="unit_price" placeholder="Unit Price" value={item.unit_price} onChange={(e) => handleItemChange(index, e)} required min="0" step="0.01" style={{...styles.input, width: '100px'}} />
                                <span style={{width: '100px', padding: '10px', fontWeight: 'bold'}}>Total: {Number(item.quantity * item.unit_price).toFixed(2)}</span>
                            </div>
                        ))}
                        <button type="button" onClick={addItem} style={{ ...styles.button, backgroundColor: '#28a745', marginTop: '10px' }}>+ Add Item</button>
                    </div>

                    <div style={{ gridColumn: 'span 3', textAlign: 'right', marginTop: '15px' }}>
                        <h4 style={{margin: '0 0 10px 0'}}>Grand Total: {Number(newInvoice.total_amount || 0).toFixed(2)}</h4>
                        <button type="submit" style={{ ...styles.button, backgroundColor: '#007bff' }}>Generate Invoice</button>
                    </div>
                </form>
            </div>
            
            <hr style={{margin: '40px 0'}} />
            
            {/* Invoice List */}
            <div style={styles.section}>
                <h3>Recent Invoices</h3>
                <table style={styles.table}>
                    <thead>
                        <tr style={styles.theadTr}><th style={styles.th}>ID</th><th style={styles.th}>Customer</th><th style={styles.th}>Date</th><th style={styles.th}>Amount</th><th style={styles.th}>Status</th></tr>
                    </thead>
                    <tbody>
                        {invoices.map(i => (
                            <tr key={i.invoice_id}>
                                <td style={styles.td}>{i.invoice_id}</td>
                                <td style={styles.td}>{i.customer_name}</td>
                                <td style={styles.td}>{i.invoice_date.split('T')[0]}</td>
                                <td style={styles.td}>{Number(i.total_amount).toFixed(2)}</td>
                                <td style={{...styles.td, color: i.status === 'Paid' ? 'green' : 'red', fontWeight: 'bold'}}>{i.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    );
};

// স্টাইলস
const styles = {
    section: { padding: '20px', border: '1px solid #eee', borderRadius: '5px' },
    form: { display: 'grid', gap: '10px' },
    formInline: { display: 'flex', gap: '10px', flexWrap: 'wrap' },
    input: { padding: '10px', border: '1px solid #ddd', borderRadius: '4px' },
    button: { padding: '10px 20px', border: 'none', color: 'white', cursor: 'pointer', borderRadius: '4px' },
    itemRow: { display: 'flex', gap: '10px', marginBottom: '5px', alignItems: 'center' },
    table: { width: '100%', borderCollapse: 'collapse', fontSize: '14px', marginTop: '10px' },
    theadTr: { backgroundColor: '#e9ecef' },
    th: { border: '1px solid #ddd', padding: '12px', textAlign: 'left' },
    td: { border: '1px solid #ddd', padding: '12px' },
};

export default SalesDashboard;