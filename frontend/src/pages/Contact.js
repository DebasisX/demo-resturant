import React from 'react';

const Contact = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Contact Us</h1>
      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="text-gray-600 mb-4">Get in touch with us for any inquiries or feedback.</p>
        <div className="space-y-4">
          <div>
            <label className="block text-gray-700">Name</label>
            <input type="text" className="w-full px-3 py-2 border rounded" />
          </div>
          <div>
            <label className="block text-gray-700">Email</label>
            <input type="email" className="w-full px-3 py-2 border rounded" />
          </div>
          <div>
            <label className="block text-gray-700">Message</label>
            <textarea className="w-full px-3 py-2 border rounded" rows="4"></textarea>
          </div>
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Send Message</button>
        </div>
      </div>
    </div>
  );
};

export default Contact;