# Backend File Structure (Lucky Fashion Wear)

This file documents the backend folder layout and purpose of each part.

```
server/
├── config/
│   └── db.js                 # MongoDB connection setup (Mongoose)
├── controllers/              # Request handlers (business logic)
│   ├── authController.js     # Register/login + JWT responses
│   ├── categoryController.js # CRUD for categories
│   ├── orderController.js    # Create orders + list/update orders
│   ├── productController.js  # CRUD products + product listing
│   └── userController.js     # User profile + admin user management
├── middleware/               # Express middleware
│   ├── authMiddleware.js     # JWT auth guard + admin guard
│   └── errorMiddleware.js    # 404 + global error handler
├── models/                   # Mongoose schemas
│   ├── Category.js
│   ├── Order.js
│   ├── Product.js
│   └── User.js
├── routes/                   # Route definitions (Express Router)
│   ├── authRoutes.js
│   ├── categoryRoutes.js
│   ├── orderRoutes.js
│   ├── productRoutes.js
│   └── userRoutes.js
├── utils/                    # Utility helpers
│   └── generateToken.js      # JWT generation helper
├── server.js                 # App entry point (Express config + routes)
├── package.json              # npm scripts + dependencies
├── .env.example              # Sample env vars (Mongo, JWT, port)
└── README.md                 # Backend setup + endpoint docs
```

### How to use

- Install dependencies: `npm install`
- Copy the env file: `cp .env.example .env`
- Start dev server: `npm run dev`

The API is ready to be used with the React frontend via `http://localhost:5000/api/...`.
