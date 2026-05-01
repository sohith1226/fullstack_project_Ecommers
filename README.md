# ShopEZ — E-Commerce Platform

A full-stack MERN e-commerce platform with a clean light-theme UI.

## Tech Stack
- **Frontend:** React.js, React Router, Axios, CSS Variables
- **Backend:** Node.js, Express.js, JWT, Bcrypt
- **Database:** MongoDB + Mongoose

## Quick Start

### 1. Backend
```bash
cd shopez-backend
npm install
cp .env.example .env        # Fill in MONGO_URI and JWT_SECRET
npm run dev                 # Runs on http://localhost:5000
```

### 2. Frontend
```bash
cd shopez-frontend
npm install
cp .env.example .env        # Set VITE_API_URL=http://localhost:5000/api
npm run dev                 # Runs on http://localhost:5173
```

## Project Structure
```
shopez/
├── shopez-backend/         # Node.js + Express API
│   ├── config/db.js
│   ├── models/             # User, Product, Category, Cart, Order
│   ├── routes/             # auth, products, categories, cart, orders
│   ├── middleware/         # JWT auth middleware
│   └── server.js
│
└── shopez-frontend/        # React app
    └── src/
        ├── api/            # Axios instance
        ├── context/        # Auth, Cart, Toast contexts
        ├── components/     # Navbar, ProductCard, ProtectedRoute
        └── pages/
            ├── Home, Login, Register, Cart, Orders
            └── admin/      # Dashboard, Products, Orders, Inventory, Categories
```

## Features
### Customer
- Register / Login (JWT)
- Browse & search products by category
- Add to cart with quantity controls
- Place orders (stock auto-deducted)
- Order tracking with progress bar
- Cancel processing orders

### Admin (`role: admin`)
- Dashboard with revenue & order metrics
- Full product CRUD (add, edit, delete)
- Category management
- Order status management
- Inventory monitor with reorder action

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login + JWT |
| GET | /api/products | List products |
| POST | /api/products | Create product (admin) |
| PUT | /api/products/:id | Update product (admin) |
| DELETE | /api/products/:id | Delete product (admin) |
| GET | /api/cart | Get user cart |
| POST | /api/cart/add | Add to cart |
| POST | /api/orders | Place order |
| GET | /api/orders/my | My orders |
| GET | /api/orders | All orders (admin) |
| PUT | /api/orders/:id/status | Update status (admin) |
