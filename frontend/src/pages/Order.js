import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Order = () => {
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState({}); // {itemId: quantity}
  const [location, setLocation] = useState('');
  const [contact, setContact] = useState({ name: '', phone: '', email: '' });
  const [scheduledTime, setScheduledTime] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5000/menu').then(res => setMenu(res.data));
  }, []);

  const addToCart = (item) => {
    setCart(prev => ({
      ...prev,
      [item.id]: (prev[item.id] || 0) + 1
    }));
  };

  const increaseQuantity = (itemId) => {
    setCart(prev => ({
      ...prev,
      [itemId]: prev[itemId] + 1
    }));
  };

  const decreaseQuantity = (itemId) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[itemId] > 1) {
        newCart[itemId] -= 1;
      } else {
        delete newCart[itemId];
      }
      return newCart;
    });
  };

  const getCartItems = () => {
    return Object.entries(cart).map(([itemId, quantity]) => {
      const item = menu.find(m => m.id === parseInt(itemId));
      return { ...item, quantity };
    });
  };

  const placeOrder = async () => {
    const items = getCartItems().flatMap(cartItem => Array(cartItem.quantity).fill({
      id: cartItem.id,
      name: cartItem.name,
      price: cartItem.price
    }));
    const orderData = {
      items: items,
      location: location,
      contact: contact,
      scheduled_time: scheduledTime || null
    };
    try {
      const res = await axios.post('http://localhost:5000/order', orderData);
      navigate('/order-status', { state: { orderId: res.data.order_id } });
    } catch (error) {
      console.error(error);
    }
  };

  const viewOnMap = () => {
    if (location) {
      let url;
      if (location.includes(',')) {
        // Assume it's coordinates
        url = `https://www.google.com/maps/@${location},15z`;
      } else {
        // Assume it's an address
        url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;
      }
      window.open(url, '_blank');
    } else {
      alert('Please enter a location or use Locate Me first.');
    }
  };

  const locateMe = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation(`${latitude},${longitude}`);
        },
        (error) => {
          console.error('Error getting location:', error);
          alert('Unable to get your location. Please enter your address manually.');
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Order Food</h1>
      
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Menu</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {menu.map(item => (
            <div key={item.id} className="bg-white rounded-lg shadow-md p-4 transform transition duration-300 hover:scale-105 hover:shadow-lg">
              <img src={item.image} alt={item.name} className="w-full h-48 object-cover rounded mb-4" />
              <h3 className="text-xl font-semibold">{item.name}</h3>
              <p className="text-gray-600 mb-2">{item.description}</p>
              <p className="text-lg font-bold">${item.price}</p>
              <button onClick={() => addToCart(item)} className="bg-green-500 text-white px-4 py-2 rounded mt-2 hover:bg-green-600">Add to Cart</button>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Cart</h2>
        {Object.keys(cart).length === 0 ? <p>No items in cart</p> : (
          <ul className="space-y-2">
            {getCartItems().map((cartItem) => (
              <li key={cartItem.id} className="flex justify-between items-center bg-white p-4 rounded shadow">
                <div>
                  <span>{cartItem.name} x{cartItem.quantity}</span>
                  <span className="ml-4">${(cartItem.price * cartItem.quantity).toFixed(2)}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <button onClick={() => decreaseQuantity(cartItem.id)} className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">-</button>
                  <span>{cartItem.quantity}</span>
                  <button onClick={() => increaseQuantity(cartItem.id)} className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600">+</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            value={contact.name}
            onChange={(e) => setContact({ ...contact, name: e.target.value })}
            className="w-full px-3 py-2 border rounded"
          />
          <input
            type="tel"
            placeholder="Phone"
            value={contact.phone}
            onChange={(e) => setContact({ ...contact, phone: e.target.value })}
            className="w-full px-3 py-2 border rounded"
          />
          <input
            type="email"
            placeholder="Email"
            value={contact.email}
            onChange={(e) => setContact({ ...contact, email: e.target.value })}
            className="w-full px-3 py-2 border rounded"
          />
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Delivery Location</h2>
        <div className="flex space-x-2 mb-2">
          <input
            type="text"
            placeholder="Enter your address or give google map link"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="flex-1 px-3 py-2 border rounded"
          />
          <button onClick={locateMe} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Locate Me</button>
        </div>
        <button onClick={viewOnMap} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">View on Google Maps</button>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Schedule Delivery (Optional)</h2>
        <input
          type="datetime-local"
          value={scheduledTime}
          onChange={(e) => setScheduledTime(e.target.value)}
          className="px-3 py-2 border rounded"
        />
      </div>

      <button onClick={placeOrder} className="bg-blue-500 text-white px-6 py-3 rounded-lg text-lg hover:bg-blue-600">Place Order</button>
    </div>
  );
};

export default Order;