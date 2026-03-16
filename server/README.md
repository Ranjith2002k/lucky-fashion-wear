# Lucky Fashion Wear — Backend API

This is the Node.js/Express backend for **Lucky Fashion Wear**.
It provides a REST API with authentication, products, orders, and user management.

## ✅ Tech Stack

- Node.js + Express
- MongoDB Atlas via Mongoose
- JWT authentication
- bcrypt password hashing
- CORS enabled for frontend
- dotenv for environment configuration

## 📦 Installation

```bash
cd server
npm install
```

## 🔧 Configuration

Copy the example env file and fill in your values:

```bash
cp .env.example .env
```

Update `.env`:

- `MONGODB_URI` — your MongoDB Atlas connection string
- `JWT_SECRET` — secret used to sign tokens
- `PORT` — port to run the API (default: 5000)

### Seed the database (optional, recommended)

To create a default admin user + sample categories/products, run:

```bash
npm run seed
```

This will create:

- Admin user: `admin@luckyfashionwear.com` / `Admin123!`
- A few example categories and products

## ▶️ Run the API

### Development

```bash
npm run dev
```

### Production

```bash
npm start
```

## 🚀 API Endpoints (examples)

### Auth
- `POST /api/auth/register` — register a new user
- `POST /api/auth/login` — login and receive JWT

### Users
- `GET /api/users/profile` — get current user profile (auth required)
- `PUT /api/users/profile` — update profile (auth required)
- `GET /api/users` — admin: list all users
- `DELETE /api/users/:id` — admin: delete a user

### Products
- `GET /api/products` — list products
- `GET /api/products/:id` — get a product
- `POST /api/products` — admin: create product
- `PUT /api/products/:id` — admin: update product
- `DELETE /api/products/:id` — admin: delete product

### Categories
- `GET /api/categories` — list categories
- `POST /api/categories` — admin: create category
- `DELETE /api/categories/:id` — admin: delete category

### Orders
- `POST /api/orders` — create order (auth required)
- `GET /api/orders/myorders` — get current user orders
- `GET /api/orders` — admin: get all orders
- `PUT /api/orders/:id/status` — admin: update status

## 🧩 Notes

- The API uses JWT auth; the token must be sent as:

```
Authorization: Bearer <token>
```

- Product categories are MongoDB documents (`Category` model). Create categories manually or via a simple seed script.

---

## 🧩 Frontend

The React frontend lives in `../frontend`. It expects the API to be running at `http://localhost:5000/api`.

To run the frontend:

```bash
cd ../frontend
npm install
npm run dev
```

---

Enjoy building the frontend for Lucky Fashion Wear! 🎉
