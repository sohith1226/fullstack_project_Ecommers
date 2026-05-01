const mongoose = require('mongoose');
const Category = require('./models/Category');
const Product = require('./models/Product');
require('dotenv').config({ override: true });

const productAdjectives = ['Premium', 'Wireless', 'Smart', 'Ergonomic', 'Portable', 'Sleek', 'Durable', 'Eco-friendly', 'Compact', 'Heavy-Duty'];
const categoryKeywords = {
  'Electronics': ['laptop', 'headphones', 'camera', 'speaker', 'watch'],
  'Clothing & Fashion': ['shirt', 'jacket', 'shoes', 'sunglasses', 'bag'],
  'Home & Kitchen': ['blender', 'chair', 'lamp', 'mug', 'plant'],
  'Books': ['book', 'novel', 'journal', 'magazine', 'textbook'],
  'Sports & Outdoors': ['ball', 'tent', 'bottle', 'dumbbells', 'bicycle']
};

const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
const getPrice = () => Math.floor(Math.random() * (5000 - 100 + 1)) + 100;
const getStock = () => Math.floor(Math.random() * 50) + 5;

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected.');

    const categories = await Category.find();
    if (categories.length === 0) {
      console.log('❌ No categories found. Please run seedCategories.js first.');
      process.exit(1);
    }

    const newProducts = [];

    // Generate 30 products
    for (let i = 1; i <= 30; i++) {
      const category = getRandom(categories);
      const catName = category.categoryName;
      const keywordList = categoryKeywords[catName] || ['product'];
      const keyword = getRandom(keywordList);
      
      const name = `${getRandom(productAdjectives)} ${keyword.charAt(0).toUpperCase() + keyword.slice(1)}`;
      
      newProducts.push({
        name,
        categoryId: category._id,
        price: getPrice(),
        stock: getStock(),
        description: `Experience the best quality with our ${name}. Perfect for your everyday needs.`,
        // Using loremflickr for category-specific random images
        imageUrl: `https://loremflickr.com/400/400/${keyword}?lock=${i}`
      });
    }

    await Product.insertMany(newProducts);
    console.log(`✅ Successfully seeded 30 random products!`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();
