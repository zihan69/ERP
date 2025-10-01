// client/src/components/InventoryDashboard.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const InventoryDashboard = () => {
    const [products, setProducts] = useState([]);
    const [lowStock, setLowStock] = useState([]);
    const [newProduct, setNewProduct] = useState({ 
        name: '', sku: '', unit_price: '', current_stock: 0, min_stock_level: 10, description: '' 
    });
    const [stockUpdate, setStockUpdate] = useState({ productId: '', quantityChange: '' });

    // --- Data Fetching ---
    const fetchData = async () => {
        try {
            const [prodRes, lowStockRes] = await Promise.all([
                axios.get('http://localhost:5000/api/inventory/products'),
                axios.get('http://localhost:5000/api/inventory/low-stock')
            ]);
            setProducts(prodRes.data);
            setLowStock(lowStockRes.data);
            if (prodRes.data.length > 0) {
                setStockUpdate(prev => ({ ...prev, productId: prodRes.data[0].product_id }));
            }
        } catch (error) {
            console.error("Failed to fetch inventory data:", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // --- Product Creation Logic ---
    const handleProductChange = (e) => {
        setNewProduct({ ...newProduct, [e.target.name]: e.target.value });
    };

    const handleProductSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/inventory/products', newProduct);
            alert('Success: Product added successfully!');
            setNewProduct({ name: '', sku: '', unit_price: '', current_stock: 0, min_stock_level: 10, description: '' });
            fetchData(); // Refresh data
        } catch (error) {
            alert('Failed to add product: ' + (error.response?.data?.message || error.message));
        }
    };

    // --- Stock Update Logic ---
    const handleStockChange = (e) => {
        setStockUpdate({ ...stockUpdate, [e.target.name]: e.target.value });
    };
    
    const handleStockSubmit = async (e) => {
        e.preventDefault();
        if (!stockUpdate.productId || !stockUpdate.quantityChange) {
            alert('Please select a product and enter a quantity.');
            return;
        }
        
        try {
            const id = stockUpdate.productId;
            const quantity = Number(stockUpdate.quantityChange);
            
            await axios.put(`http://localhost:5000/api/inventory/products/${id}/stock`, { quantityChange: quantity });
            alert(`Success: Stock updated by ${quantity}.`);
            setStockUpdate({ productId: products[0]?.product_id || '', quantityChange: '' });
            fetchData(); // Refresh data
        } catch (error) {
            alert('Failed to update stock: ' + (error.response?.data?.message || error.message));
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Inventory & Production Module</h2>

            {/* Low Stock Alerts */}
            {lowStock.length > 0 && (
                <div style={styles.alertBox}>
                    <h4>🚨 Low Stock Alert ({lowStock.length} items)</h4>
                    <ul>
                        {lowStock.map(p => (
                            <li key={p.product_id}>{p.name} (SKU: {p.sku}) - Current Stock: **{p.current_stock}** (Min: {p.min_stock_level})</li>
                        ))}
                    </ul>
                </div>
            )}
            
            {/* Stock Management */}
            <div style={{...styles.section, display: 'flex', justifyContent: 'space-between', marginBottom: '20px'}}>
                {/* Add Product Form */}
                <div style={{width: '48%'}}>
                    <h3>Add New Product</h3>
                    <form onSubmit={handleProductSubmit} style={styles.form}>
                        <input type="text" name="name" placeholder="Product Name" value={newProduct.name} onChange={handleProductChange} required style={styles.input} />
                        <input type="text" name="sku" placeholder="SKU (Unique Code)" value={newProduct.sku} onChange={handleProductChange} required style={styles.input} />
                        <input type="number" name="unit_price" placeholder="Unit Price" value={newProduct.unit_price} onChange={handleProductChange} required min="0" step="0.01" style={styles.input} />
                        <input type="number" name="current_stock" placeholder="Initial Stock" value={newProduct.current_stock} onChange={handleProductChange} required min="0" style={styles.input} />
                        <input type="number" name="min_stock_level" placeholder="Min Stock Level" value={newProduct.min_stock_level} onChange={handleProductChange} required min="0" style={styles.input} />
                        <textarea name="description" placeholder="Description" value={newProduct.description} onChange={handleProductChange} style={styles.input}></textarea>
                        <button type="submit" style={{ ...styles.button, backgroundColor: '#28a745' }}>Add Product</button>
                    </form>
                </div>
                
                {/* Stock Update Form */}
                <div style={{width: '48%'}}>
                    <h3>Update Stock (Receive/Issue)</h3>
                    <form onSubmit={handleStockSubmit} style={styles.form}>
                        <select name="productId" value={stockUpdate.productId} onChange={handleStockChange} required style={styles.input}>
                            <option value="">Select Product</option>
                            {products.map(p => <option key={p.product_id} value={p.product_id}>{p.name} (SKU: {p.sku})</option>)}
                        </select>
                        <input type="number" name="quantityChange" placeholder="Qty Change (+ or -)" value={stockUpdate.quantityChange} onChange={handleStockChange} required style={styles.input} />
                        <button type="submit" style={{ ...styles.button, backgroundColor: '#007bff' }}>Update Stock</button>
                    </form>
                </div>
            </div>
            
            <hr style={{margin: '40px 0'}} />

            {/* Product List */}
            <div style={styles.section}>
                <h3>All Products List</h3>
                <table style={styles.table}>
                    <thead>
                        <tr style={styles.theadTr}>
                            <th style={styles.th}>Name</th>
                            <th style={styles.th}>SKU</th>
                            <th style={styles.th}>Price</th>
                            <th style={styles.th}>Stock</th>
                            <th style={styles.th}>Min Stock</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(p => (
                            <tr key={p.product_id}>
                                <td style={styles.td}>{p.name}</td>
                                <td style={styles.td}>{p.sku}</td>
                                <td style={styles.td}>${Number(p.unit_price).toFixed(2)}</td>
                                <td style={{...styles.td, fontWeight: 'bold', color: p.current_stock <= p.min_stock_level ? 'red' : 'green'}}>{p.current_stock}</td>
                                <td style={styles.td}>{p.min_stock_level}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {products.length === 0 && <p style={{ textAlign: 'center' }}>No products found.</p>}
            </div>
        </div>
    );
};

// স্টাইলস
const styles = {
    section: { padding: '20px', border: '1px solid #eee', borderRadius: '5px' },
    form: { display: 'grid', gap: '10px' },
    input: { padding: '10px', border: '1px solid #ddd', borderRadius: '4px' },
    button: { padding: '10px 20px', border: 'none', color: 'white', cursor: 'pointer', borderRadius: '4px' },
    alertBox: { padding: '15px', backgroundColor: '#fff3cd', color: '#856404', border: '1px solid #ffeeba', borderRadius: '4px', marginBottom: '20px' },
    table: { width: '100%', borderCollapse: 'collapse', fontSize: '14px', marginTop: '10px' },
    theadTr: { backgroundColor: '#e9ecef' },
    th: { border: '1px solid #ddd', padding: '12px', textAlign: 'left' },
    td: { border: '1px solid #ddd', padding: '12px' },
};

export default InventoryDashboard;