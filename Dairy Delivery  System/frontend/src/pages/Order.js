import React, { useState, useEffect } from 'react';
import axios from 'axios';
import OrderForm from '../components/OrderForm';

const Order = ({ user }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/products');
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };
    fetchProducts();
  }, []);

  if (!user || user.role !== 'customer') {
    return <div className="container mx-auto p-4">Please log in as a customer to place an order.</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <OrderForm user={user} products={products} />
    </div>
  );
};

export default Order;