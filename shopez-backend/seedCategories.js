const mongoose = require('mongoose');
const Category = require('./models/Category');
require('dotenv').config();

const defaultCategories = [
  { categoryName: 'Electronics', description: 'Gadgets, smartphones, laptops, and accessories.' },
  { categoryName: 'Clothing & Fashion', description: 'Apparel for men, women, and children.' },
  { categoryName: 'Home & Kitchen', description: 'Furniture, decor, appliances, and kitchenware.' },
  { categoryName: 'Books', description: 'Fiction, non-fiction, educational, and more.' },
  { categoryName: 'Sports & Outdoors', description: 'Fitness equipment, sporting goods, and outdoor gear.' }
];

const seedCategories = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected.');

    for (const cat of defaultCategories) {
      const exists = await Category.findOne({ categoryName: cat.categoryName });
      if (!exists) {
        await Category.create(cat);
        console.log(`Created category: ${cat.categoryName}`);
      } else {
        console.log(`Category already exists: ${cat.categoryName}`);
      }
    }

    console.log('Categories seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding categories:', error);
    process.exit(1);
  }
};

seedCategories();
