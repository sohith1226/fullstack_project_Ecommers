const express = require('express');
const cors = require('cors');
require('dotenv').config({ override: true });
const connectDB = require('./config/db');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth',       require('./routes/auth'));
app.use('/api/products',   require('./routes/products'));
app.use('/api/categories', require('./routes/categories'));
app.use('/api/cart',       require('./routes/cart'));
app.use('/api/orders',     require('./routes/orders'));

// Health check
app.get('/', (req, res) => res.json({ message: 'ShopEZ API is running 🚀' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`ShopEZ server running on port ${PORT}`));
