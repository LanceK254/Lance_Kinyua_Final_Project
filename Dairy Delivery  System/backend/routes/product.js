const express = require('express');
const router = express.Router();
const Product = require('./models/Product');
const { protect } = require('./middleware/authMiddleware');

router.get('/', async (req, res) => {
  try {
    const products = await Product.find().populate('farmer', 'farmName');
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/', protect, async (req, res) => {
  if (req.user.role !== 'farmer') return res.status(403).json({ message: 'Not authorized' });
  const { name, description, price, quantityAvailable } = req.body;
  try {
    const product = new Product({
      farmer: req.user._id,
      name,
      description,
      price,
      quantityAvailable,
    });
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;