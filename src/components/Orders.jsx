import React, { useEffect, useState } from 'react'
import axios from 'axios';
import Navbar from './Navbar';
import { formatName, formatPrice } from '../utils';
import './Orders.css';
import { API_URL } from '../api';

const Orders = () => {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");

  useEffect(()=>{
    axios.get(`${API_URL}/api/v1/admin/orders`, { withCredentials: true })
      .then(response => setOrders(response.data))
      .catch(err => setError(err.response?.data?.errors?.[0] || "The orders could not be loaded."));
  },[]);

  return (
    <div className='orders-container'>
      <Navbar />
      <main className='wrap'>
      <h1>Orders</h1>
      {error && <p role='alert'>{error}</p>}
      {!error && !orders && <p>Loading orders…</p>}
      {orders?.length === 0 && <p>No orders yet.</p>}
      {orders?.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Order</th>
              <th>Placed by</th>
              <th>Items</th>
              <th>Total</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id}>
                <td data-label="Order">#{order.id}</td>
                <td data-label="Placed by">
                  {order.user.full_name && <div>{order.user.full_name}</div>}
                  <div>{order.user.email}</div>
                </td>
                <td data-label="Items">
                  {order.items.map(item => (
                    <div key={item.id}>{formatName(item.name)} × {item.quantity}</div>
                  ))}
                </td>
                <td data-label="Total">{formatPrice(order.total)}</td>
                <td data-label="Date">{new Date(order.created_at).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      </main>
    </div>
  );
};

export default Orders
