const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name:        { type: String, required: true, trim: true },
  categoryId:  { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  price:       { type: Number, required: true, min: 0 },
  stock:       { type: Number, required: true, min: 0, default: 0 },
  description: { type: String, default: '' },
  imageUrl:    { type: String, default: '' },
  createdAt:   { type: Date, default: Date.now },
});

module.exports = mongoose.model('Product', ProductSchema);
