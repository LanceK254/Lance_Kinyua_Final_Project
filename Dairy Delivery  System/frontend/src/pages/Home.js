import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container mx-auto p-4 text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to Dairy Milk Delivery</h1>
      <p className="text-lg mb-6">Fresh milk delivered to your doorstep from local farmers.</p>
      <Link to="/products" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
        Browse Products
      </Link>
    </div>
  );
};

export default Home;