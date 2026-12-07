# ShopEase — Full Stack E-Commerce App

## 🔗 Deployed URLs

| Service | URL |
|---|---|
| **Frontend** | https://shopease-frontend.vercel.app *(replace after deploy)* |
| **Backend API** | https://shopease-backend.onrender.com *(replace after deploy)* |

## 🔗 Source Code

| Repo | URL |
|---|---|
| **Frontend** | https://github.com/your-username/shopease-frontend |
| **Backend** | https://github.com/your-username/shopease-backend |

---

## Features

- JWT Authentication (register, login, rate limiting)
- Product listing with search (debounced), category filter, sort, pagination
- Product detail page with reviews & ratings
- Cart (add, update qty, remove, clear) — persisted in MongoDB
- Wishlist (toggle, view)
- Order placement & history with status tracking
- User profile with stats & password change
- Admin dashboard — product CRUD, order status management, revenue stats
- Toast notifications
- Fully responsive UI

---

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, Vite, React Router v6, Axios |
| Backend | Node.js, Express, MongoDB, Mongoose |
| Auth | JWT + bcryptjs |
| Deployment | Vercel (frontend), Render (backend), MongoDB Atlas (DB) |

---

## Local Development

### Backend
```bash
cd backend
cp .env.example .env   # fill in your values
npm install
npm run dev            # runs on http://localhost:5000
```

### Frontend
```bash
cd frontend
cp .env.example .env   # set VITE_API_URL
npm install
npm run dev            # runs on http://localhost:5173
```

### Seed Products
```
POST http://localhost:5000/api/products/seed
```

### Make Admin User
In MongoDB shell or Compass:
```js
db.users.updateOne({ email: "your@email.com" }, { $set: { role: "admin" } })
```

---

## Deployment Guide

### Backend → Render.com
1. Push `backend/` folder to a GitHub repo
2. Create new **Web Service** on [render.com](https://render.com)
3. Set environment variables: `MONGO_URI`, `JWT_SECRET`, `CLIENT_ORIGIN`
4. Deploy — copy the URL

### Frontend → Vercel
1. Push `frontend/` folder to a GitHub repo
2. Import on [vercel.com](https://vercel.com)
3. Set env variable: `VITE_API_URL=https://your-render-url.onrender.com/api`
4. Deploy — copy the URL
5. Update backend `CLIENT_ORIGIN` with the Vercel URL

### Database → MongoDB Atlas
1. Create free cluster at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Get connection string → set as `MONGO_URI` in Render
