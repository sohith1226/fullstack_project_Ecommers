const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({
  categoryName: { type: String, required: true, unique: true, trim: true },
  description:  { type: String, default: '' },
});

module.exports = mongoose.model('Category', CategorySchema);
