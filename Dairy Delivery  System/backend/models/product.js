const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer', required: true },
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  quantityAvailable: { type: Number, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);