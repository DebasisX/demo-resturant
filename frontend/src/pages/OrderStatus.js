import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';

const OrderStatus = () => {
  const [order, setOrder] = useState(null);
  const [orderId, setOrderId] = useState('');
  const location = useLocation();

  useEffect(() => {
    if (location.state?.orderId) {
      setOrderId(location.state.orderId);
      fetchOrder(location.state.orderId);
    }
  }, [location]);

  const fetchOrder = async (id) => {
    try {
      const res = await axios.get(`http://localhost:5000/order/${id}`);
      setOrder(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleCheckStatus = () => {
    if (orderId) fetchOrder(orderId);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Order Status</h1>
      
      <div className="mb-6">
        <input
          type="text"
          placeholder="Enter Order ID"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          className="px-3 py-2 border rounded mr-2"
        />
        <button onClick={handleCheckStatus} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Check Status</button>
      </div>

      {order && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-4">Order Details</h2>
          <p><strong>Status:</strong> {order.status}</p>
          <p><strong>Location:</strong> {order.location}</p>
          {order.contact && (
            <div>
              <p><strong>Name:</strong> {order.contact.name}</p>
              <p><strong>Phone:</strong> {order.contact.phone}</p>
              <p><strong>Email:</strong> {order.contact.email}</p>
            </div>
          )}
          {order.scheduled_time && <p><strong>Scheduled Time:</strong> {new Date(order.scheduled_time).toLocaleString()}</p>}
          <h3 className="text-xl font-semibold mt-4 mb-2">Items:</h3>
          <ul>
            {order.items.map((item, index) => (
              <li key={index}>{item.name} - ${item.price}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default OrderStatus;