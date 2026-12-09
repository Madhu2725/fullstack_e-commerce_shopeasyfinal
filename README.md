# ShopEase — Full Stack E-Commerce App

## 🔗 Deployed URLs

| Service | URL |
|---|---|
| **Frontend** | https://madhu2725.github.io/fullstack_e-commerce_shopeasyfinal/ |
| **Backend API** | https://shopease-backend.onrender.com |

## 🔗 Source Code

| Repo | URL |
|---|---|
| **Full project** | https://github.com/Madhu2725/fullstack_e-commerce_shopeasyfinal |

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
| Deployment | GitHub Pages (frontend), Render (backend), MongoDB Atlas (DB) |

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
1. Create a **Web Service** on [render.com](https://render.com) connected to the full project repository above.
2. Set the Root Directory to `backend`, use `npm ci` as the build command, and `npm start` as the start command.
3. Set `MONGO_URI`, `JWT_SECRET`, and `CLIENT_ORIGIN` in the service environment. For a GitHub Pages site, `CLIENT_ORIGIN` is `https://<username>.github.io`.
4. Deploy and verify `https://<your-render-service>.onrender.com/api/health`.

GitHub Pages hosts only the frontend; it does not run this Express backend. The backend must be deployed separately.

### Frontend → GitHub Pages
1. In the repository's **Settings → Pages**, set the source to **GitHub Actions**.
2. Push to the `main` branch or run the **Deploy GitHub Pages** workflow manually. It builds the `frontend/` folder and deploys it to Pages.
3. If your Render URL differs, set the Actions repository variable `VITE_API_URL` to the URL ending in `/api`.

### Frontend → Netlify
1. Import this repository into Netlify.
2. Netlify reads `netlify.toml` to build from `frontend/` and publish `dist/`.
3. Set the Netlify environment variable `VITE_API_URL` to your backend URL ending in `/api`.

### Database → MongoDB Atlas
1. Create free cluster at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Get connection string → set as `MONGO_URI` in Render
