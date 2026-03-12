# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Structure

This is a full-stack e-commerce training project with two separate apps:

- `react-ecom/` — React 19 frontend (Vite)
- `react-ecom-backend/` — Express.js backend (Node.js + MongoDB)

## Commands

### Frontend (`react-ecom/`)
```bash
cd react-ecom
npm run dev       # Start Vite dev server
npm run build     # Production build
npm run lint      # ESLint
npm run preview   # Preview production build
```

### Backend (`react-ecom-backend/`)
```bash
cd react-ecom-backend
npm start         # Start with nodemon (auto-reload)
```

**Prerequisites:** MongoDB must be running locally on `mongodb://localhost:27017`. The database used is `fashion_db`.

## Architecture

### Frontend

Entry point is `src/Main.jsx` (not `index.jsx`). It renders `FashionApp` wrapped in `BrowserRouter`.

There are two sub-apps inside `src/`:
- `flower-ecom/` — older prototype with cart/wishlist, currently commented out in Main.jsx
- `fashion-ecom/` — the active app, structured as Header + Body (routed) + Footer

**fashion-ecom layout:**
- `fashion-app.jsx` — root component composing Header, Body, Footer
- `fashion-app-header.jsx` → wraps `ResponsiveAppBar.jsx` (MUI AppBar)
- `fashion-app-body.jsx` → React Router `<Routes>` for `/home`, `/aboutus`, `/contactus`
- `fashion-app-footer.jsx` — footer component
- `pages/home.jsx` — renders `<Products>` which fetches from the backend
- `pages/products.jsx` — fetches `GET http://localhost:3000/productlist`, renders `ProductCard` per item
- `pages/product-card.jsx` — individual product card component
- `portal/showinfo-modal.jsx` — modal via React Portal

### Backend

Express app (`app.js`) with the following routes:
- `GET /productlist` — fetches all products from MongoDB via `dboperations.js`
- `GET /calculate?a=&b=&operation=` — calculator (add/subtract/multiply/divide)
- `POST /login` — login route
- `GET /users` — users route

**MongoDB integration:**
- `models/products.js` — Mongoose schema: `{ imgsrc, product_name, product_price, is_stock_available, quantity }`
- `dboperations.js` — exports `getProducts()` which queries the `products` collection
- Connection string hardcoded: `mongodb://localhost:27017/fashion_db`

### API Base URL

The frontend hardcodes `http://localhost:3000` for all API calls (e.g., in `products.jsx` and `home.jsx`). The backend must be running on port 3000.
