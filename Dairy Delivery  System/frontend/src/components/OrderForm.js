import React, { useState } from 'react';
import axios from 'axios';

const OrderForm = ({ user, products }) => {
  const [quantity, setQuantity] = useState(1);
  const [deliveryTime, setDeliveryTime] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState(user.address || '');
  const [phoneNumber, setPhoneNumber] = useState(user.phone || '');
  const [selectedProduct, setSelectedProduct] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const orderResponse = await axios.post(
        'http://localhost:5000/api/orders',
        {
          products: [{ product: selectedProduct, quantity }],
          deliveryTime,
          deliveryAddress,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const paymentResponse = await axios.post(
        'http://localhost:5000/api/mpesa/stk-push',
        {
          amount: orderResponse.data.totalAmount,
          phoneNumber,
          orderId: orderResponse.data._id,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert('Order placed and payment initiated!');
    } catch (error) {
      alert('Error placing order or initiating payment');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto p-4 bg-white shadow-md rounded">
      <h2 className="text-2xl font-bold mb-4">Place Order</h2>
      <div className="mb-4">
        <label className="block mb-1">Select Product</label>
        <select
          value={selectedProduct}
          onChange={(e) => setSelectedProduct(e.target.value)}
          className="w-full p-2 border rounded"
          required
        >
          <option value="">Select a product</option>
          {products.map((product) => (
            <option key={product._id} value={product._id}>{product.name}</option>
          ))}
        </select>
      </div>
      <div className="mb-4">
        <label className="block mb-1">Quantity (liters)</label>
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          min="1"
          className="w-full p-2 border rounded"
          required
        />
      </div>
      <div className="mb-4">
        <label className="block mb-1">Delivery Time</label>
        <input
          type="datetime-local"
          value={deliveryTime}
          onChange={(e) => setDeliveryTime(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />
      </div>
      <div className="mb-4">
        <label className="block mb-1">Delivery Address</label>
        <input
          type="text"
          value={deliveryAddress}
          onChange={(e) => setDeliveryAddress(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />
      </div>
      <div className="mb-4">
        <label className="block mb-1">Phone Number (for M-Pesa)</label>
        <input
          type="text"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />
      </div>
      <button type="submit" className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700">
        Place Order & Pay
      </button>
    </form>
  );
};

export default OrderForm;