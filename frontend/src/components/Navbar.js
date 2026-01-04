import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold text-gray-800">Luxe Restaurant</Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/" className="text-gray-600 hover:text-gray-900">Home</Link>
            <Link to="/contact" className="text-gray-600 hover:text-gray-900">Contact</Link>
            <Link to="/reviews" className="text-gray-600 hover:text-gray-900">Reviews</Link>
            <Link to="/order-status" className="text-gray-600 hover:text-gray-900">Order Status</Link>
            <Link to="/order" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Order Now</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;