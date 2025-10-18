import React, { useState, useEffect } from 'react';

const OrderForm = ({ fetchOrders, editingOrder, setEditingOrder }) => {
  // State variables
  const [customerId, setCustomerId] = useState('');
  const [shopOwnerId, setShopOwnerId] = useState('');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState('');

  // useEffect to populate form when editing
  useEffect(() => {
    if (editingOrder) {
      setCustomerId(editingOrder.customerId);
      setShopOwnerId(editingOrder.shopOwnerId);
      setAmount(editingOrder.amount);
      setStatus(editingOrder.status);
    } else {
      setCustomerId('');
      setShopOwnerId('');
      setAmount('');
      setStatus('');
    }
  }, [editingOrder]);

  //  handleSubmit function goes HERE
  const handleSubmit = async (e) => {
    e.preventDefault();
    const order = { customerId, shopOwnerId, amount, status };

    try {
      const baseUrl = 'http://localhost:8083/orders';
      const url = editingOrder ? `${baseUrl}/${editingOrder.id}` : baseUrl;
      const method = editingOrder ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order),
      });

      if (!response.ok) {
        // If the response status is not OK, throw an error
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      fetchOrders(); // refresh the list
      setEditingOrder(null);
      setCustomerId('');
      setShopOwnerId('');
      setAmount('');
      setStatus('');
    } catch (error) {
      console.error('Error saving order:', error);
    }
  };

  // Return JSX
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '20px',
      backgroundColor: '#f9f9f9',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ marginBottom: '20px', color: '#333' }}>{editingOrder ? 'Edit Order' : 'Add Order'}</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', width: '300px' }}>
        <input
          type="number"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          placeholder="Customer ID"
          required
          style={{ padding: '10px', marginBottom: '15px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
        <input
          type="number"
          value={shopOwnerId}
          onChange={(e) => setShopOwnerId(e.target.value)}
          placeholder="Shop Owner ID"
          required
          style={{ padding: '10px', marginBottom: '15px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount"
          required
          style={{ padding: '10px', marginBottom: '15px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
        <input
          type="text"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          placeholder="Status Y/N"
          required
          style={{ padding: '10px', marginBottom: '15px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
        <button type="submit" style={{
          padding: '12px 15px',
          border: 'none',
          borderRadius: '4px',  
          backgroundColor: 'green',
          color: 'white',
          fontSize: '16px',
          cursor: 'pointer'
        }}>{editingOrder ? 'Update Order' : 'Add Order'}</button>
      </form>
    </div>
  );
};

export default OrderForm;