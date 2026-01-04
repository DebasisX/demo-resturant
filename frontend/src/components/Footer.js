import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h3 className="text-xl font-bold">Luxe Restaurant</h3>
            <p className="text-gray-400">Fine dining at your doorstep</p>
          </div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-gray-300">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300">Terms of Service</a>
            <a href="#" className="hover:text-gray-300">Contact</a>
          </div>
        </div>
        <div className="mt-8 text-center text-gray-400">
          <p>&copy; 2026 Luxe Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;