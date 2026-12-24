import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { Link } from 'react-router-dom';
import './Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");

  useEffect(()=>{
    axios.get("http://localhost:3000/api/v1/admin/orders", { withCredentials: true })
      .then(response => setOrders(response.data))
      .catch(err => setError(err.response?.data?.errors?.[0] || "The orders could not be loaded."));
  },[]);

  return (
    <div className='orders-container'>
      <Link to="/">Back to shop</Link>
      <h2>Orders</h2>
      {error && <p>{error}</p>}
      {!error && !orders && <p>Loading...</p>}
      {orders?.length === 0 && <p>No orders yet</p>}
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
                <td>#{order.id}</td>
                <td>
                  {order.user.full_name && <div>{order.user.full_name}</div>}
                  <div>{order.user.email}</div>
                </td>
                <td>
                  {order.items.map(item => (
                    <div key={item.id}>{item.name} x {item.quantity}</div>
                  ))}
                </td>
                <td>Rs.{Number(order.total)}</td>
                <td>{new Date(order.created_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Orders
