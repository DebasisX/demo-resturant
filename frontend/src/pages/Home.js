import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const [menu, setMenu] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/menu').then(res => setMenu(res.data));
  }, []);

  const openDetails = (item) => {
    setSelectedItem(item);
  };

  const closeDetails = () => {
    setSelectedItem(null);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome to Luxe Restaurant</h1>
        <p className="text-lg text-gray-600 mb-8">Experience fine dining with our exquisite menu and exceptional service.</p>
        <Link to="/order" className="bg-blue-500 text-white px-6 py-3 rounded-lg text-lg hover:bg-blue-600">Order Now</Link>
      </div>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {menu.map(item => (
          <div key={item.id} className="bg-white rounded-lg shadow-md p-4 transform transition duration-300 hover:scale-105 hover:shadow-lg cursor-pointer" onClick={() => openDetails(item)}>
            <img src={item.image} alt={item.name} className="w-full h-48 object-cover rounded mb-4" />
            <h3 className="text-xl font-semibold">{item.name}</h3>
            <p className="text-gray-600 mb-2">{item.description}</p>
            <p className="text-lg font-bold">${item.price}</p>
          </div>
        ))}
      </div>

      {selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold mb-4">{selectedItem.name}</h2>
            <img src={selectedItem.image} alt={selectedItem.name} className="w-full h-48 object-cover rounded mb-4" />
            <p className="text-gray-600 mb-4">{selectedItem.description}</p>
            <p className="text-lg font-bold mb-4">${selectedItem.price}</p>
            <h3 className="text-lg font-semibold mb-2">Nutritional Information</h3>
            <ul className="mb-4">
              <li>Calories: {selectedItem.nutrition.calories}</li>
              <li>Protein: {selectedItem.nutrition.protein}g</li>
              <li>Carbs: {selectedItem.nutrition.carbs}g</li>
              <li>Fat: {selectedItem.nutrition.fat}g</li>
            </ul>
            <button onClick={closeDetails} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;