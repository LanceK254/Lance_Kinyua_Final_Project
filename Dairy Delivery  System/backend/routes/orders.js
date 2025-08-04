const express = require('express');
const router = express.Router();
const Order = require('./models/Order');
const { protect } = require('./middleware/authMiddleware');

router.post('/', protect, async (req, res) => {
  if (req.user.role !== 'customer') return res.status(403).json({ message: 'Not authorized' });
  const { products, deliveryTime, deliveryAddress } = req.body;
  try {
    let totalAmount = 0;
    for (const item of products) {
      const product = await Product.findById(item.product);
      if (!product || product.quantityAvailable < item.quantity) {
        return res.status(400).json({ message: 'Invalid product or quantity' });
      }
      totalAmount += product.price * item.quantity;
    }
    const order = new Order({
      customer: req.user._id,
      products,
      totalAmount,
      deliveryTime,
      deliveryAddress,
    });
    await order.save();
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/', protect, async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user._id }).populate('products.product');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;