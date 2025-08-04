import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div className="border rounded-lg p-4 shadow-md">
      <h3 className="text-lg font-semibold">{product.name}</h3>
      <p>{product.description}</p>
      <p className="text-green-600 font-bold">KSh {product.price}</p>
      <p>Available: {product.quantityAvailable} liters</p>
      <p>Farmer: {product.farmer.farmName}</p>
    </div>
  );
};

export default ProductCard;