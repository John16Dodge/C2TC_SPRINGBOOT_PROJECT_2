import React from 'react';

const OrderList = ({ orders, fetchOrders, setEditingOrder }) => {
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8083/orders/${id}`, { method: 'DELETE' });
      fetchOrders();
    } catch (error) {
      console.error('Error deleting order:', error);
    }
  };

  return (
    <div style={{
      padding: '20px',
      backgroundColor: '#f8f8f8',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
    }}>
      <h2 style={{
        color: '#333',
        textAlign: 'center',
        marginBottom: '20px'
      }}>Order Informations</h2>
      {orders.length === 0 ? (
        <p style={{
          fontStyle: 'italic',
          color: '#777',
          textAlign: 'center'
        }}>NIL</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#ddd' }}>
              <th style={tableHeaderStyle}>Order ID</th>
              <th style={tableHeaderStyle}>Customer ID</th>
              <th style={tableHeaderStyle}>Shop Owner ID</th>
              <th style={tableHeaderStyle}>Amount</th>
              <th style={tableHeaderStyle}>Status</th>
              <th style={tableHeaderStyle}>Date</th>
              <th style={tableHeaderStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={tableCellStyle}>{order.id}</td>
                <td style={tableCellStyle}>{order.customerId}</td>
                <td style={tableCellStyle}>{order.shopOwnerId}</td>
                <td style={tableCellStyle}>{order.amount}</td>
                <td style={tableCellStyle}>{order.status}</td>
                <td style={tableCellStyle}>{order.orderDate}</td>
                <td style={tableCellStyle}>
                  <button style={editButtonStyle} onClick={() => setEditingOrder(order)}>Edit</button>
                  <button style={deleteButtonStyle} onClick={() => handleDelete(order.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

const tableHeaderStyle = {
  padding: '8px',
  textAlign: 'left',
  borderBottom: '2px solid #aaa'
};

const tableCellStyle = {
  padding: '8px',
  textAlign: 'left'
};

const editButtonStyle = {
  padding: '8px 12px',
  border: 'none',
  borderRadius: '4px',
  color: 'white',
  cursor: 'pointer',
  backgroundColor: '#28a745',
  marginRight: '5px'
};

const deleteButtonStyle = {
  padding: '8px 12px',
  border: 'none',
  borderRadius: '4px',
  color: 'white',
  cursor: 'pointer',
  backgroundColor: '#dc3545'
};

export default OrderList;