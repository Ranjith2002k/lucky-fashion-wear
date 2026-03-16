# Lucky Fashion Wear (Frontend)

This repository contains the frontend application for the Lucky Fashion Wear storefront.

The frontend is designed to work with the backend API in `../server`.

It is a Vite + React + TypeScript project using shadcn-ui and Tailwind CSS.

---

## ✅ Quick start (local development)

```sh
# 1) Install dependencies
npm install

# 2) Start the dev server
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

---

## 🧰 Available scripts

| Command | Description |
|--------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Build production assets |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint checks |
| `npm run test` | Run unit tests (Vitest) |
| `npm run test:watch` | Run tests in watch mode |

---

## 🧩 Tech stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn-ui (Radix + Tailwind components)
- React Router (v6)
- React Query

---

## 📁 Project structure (key folders)

- `src/` – application source code
  - `components/` – reusable UI components
  - `pages/` – route/page components
  - `lib/` – utilities and shared helpers
  - `context/` – React context providers
  - `data/` – static data fixtures

---

## 🔍 Notes

- If you need environment variables, add them to a `.env` file at the project root.
- This frontend is intended to be used alongside the backend API located in `../server`.
- By default the frontend expects the API at `http://localhost:5000/api`.

---

## 🧩 Backend (API)

The backend is located in the `server/` folder and provides the REST API used by this frontend.

To run the backend:

```sh
cd ../server
npm install
npm run dev
```

---

## 📦 Building for production

```sh
npm run build
```

The production-ready assets are generated in `dist/`.

---

## 🛠 Troubleshooting

If you run into issues:

1. Ensure you are using a supported Node.js LTS version (>= 18).
2. Delete `node_modules/` and reinstall:

```sh
rm -rf node_modules package-lock.json
npm install
```

3. If the dev server fails to start, check the terminal output for errors.
