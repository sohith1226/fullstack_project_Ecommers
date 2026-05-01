const express = require('express');
const Category = require('../models/Category');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', async (req, res) => {
  const cats = await Category.find();
  res.json(cats);
});

router.post('/', protect, adminOnly, async (req, res) => {
  const cat = await Category.create(req.body);
  res.status(201).json(cat);
});

router.put('/:id', protect, adminOnly, async (req, res) => {
  const cat = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(cat);
});

router.delete('/:id', protect, adminOnly, async (req, res) => {
  await Category.findByIdAndDelete(req.params.id);
  res.json({ message: 'Category deleted' });
});

module.exports = router;
