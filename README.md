# Lucky Fashion Wear (Monorepo)

This repository contains two main projects:

- `frontend/` — React + Vite storefront
- `server/` — Express + MongoDB API backend

## Quick start

### 1) Backend (API)

```bash
cd server
npm install

# (Optional) Create & configure .env for MongoDB Atlas
cp .env.example .env
# Edit .env and set MONGODB_URI if you have MongoDB Atlas
# If you skip this, the backend will use local MongoDB

npm run dev
```

✅ Backend runs at: `http://localhost:5000`

### 2) Frontend (React)

```bash
cd frontend
npm install
npm run dev
```

✅ Frontend runs at: `http://localhost:8080`

---

## Running Both Together

Start the backend first, then open a new terminal and start the frontend.

The frontend automatically connects to the backend API at:

```
http://localhost:5000/api
```

---

## Optional: Seed the Database

Once the backend is running, you can populate it with sample data (admin user + categories + products):

```bash
cd server
npm run seed
```

This creates:
- Admin user: `admin@luckyfashionwear.com` / `Admin123!`
- Sample categories and products
