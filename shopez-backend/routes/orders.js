const express = require('express');
const Order = require('../models/Order');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const router = express.Router();

// POST /api/orders  — place order
router.post('/', protect, async (req, res) => {
  const { products, totalPrice, shippingAddress } = req.body;
  try {
    // Deduct stock atomically for each product
    for (const item of products) {
      const product = await Product.findById(item.productId);
      if (!product || product.stock < item.quantity)
        return res.status(400).json({ message: `Insufficient stock for product ${item.productId}` });
      await Product.findByIdAndUpdate(item.productId, { $inc: { stock: -item.quantity } });
    }
    const order = await Order.create({
      userId: req.user._id,
      products,
      totalPrice,
      shippingAddress,
    });
    // Clear cart after placing order
    await Cart.findOneAndDelete({ userId: req.user._id });
    res.status(201).json(order);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/orders/my  — user's own orders
router.get('/my', protect, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id })
      .populate('products.productId', 'name imageUrl price')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/orders/:id  — single order
router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('products.productId', 'name imageUrl price')
      .populate('userId', 'name email');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/orders  — all orders (admin only)
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.orderStatus = req.query.status;
    const orders = await Order.find(filter)
      .populate('userId', 'name email')
      .populate('products.productId', 'name price')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// PUT /api/orders/:id/status  — update order status (admin)
router.put('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const { status, paymentStatus } = req.body;
    const update = {};
    if (status) update.orderStatus = status;
    if (paymentStatus) update.paymentStatus = paymentStatus;
    const order = await Order.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// PUT /api/orders/:id/cancel  — cancel order (customer)
router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (order.userId.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not authorized' });
    if (order.orderStatus !== 'processing')
      return res.status(400).json({ message: 'Only processing orders can be cancelled' });
    // Restore stock
    for (const item of order.products) {
      await Product.findByIdAndUpdate(item.productId, { $inc: { stock: item.quantity } });
    }
    order.orderStatus = 'cancelled';
    await order.save();
    res.json(order);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
