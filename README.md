# 🛍️ MERN Products App

Full stack product manager: React (Vite) frontend with Axios and an Express + MongoDB REST API with Joi validation.

🔗 **Live demo:** [mern-products-app-two.vercel.app](https://mern-products-app-two.vercel.app)  
⚙️ **API:** [mern-products-api-m6r0.onrender.com](https://mern-products-api-m6r0.onrender.com) _(free Render instance — the first request may take ~50 s to wake up)_


![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white) ![React Router](https://img.shields.io/badge/React_Router-CA4245?style=flat-square&logo=reactrouter&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)

## ✨ Features

- REST API: list, get by id, create, update and delete products
- Mongoose model with validation and timestamps
- Request validation with Joi
- React Router pages (Home, Products, Branches, 404) with a shared layout
- Axios API client

## 🚀 Getting Started

```bash
git clone https://github.com/DevShohruhmirzo/mern-products-app.git
cd mern-products-app
# backend
cd backend
cp .env.example .env   # set MONGODB_URL
npm install
node server.js         # http://localhost:5000

# frontend
cd frontend
npm install
npm run dev
```

## 📁 Project Structure

```
backend/  (server.js, models/, routes/, validators/)
frontend/ (src/api.js, pages/, components/, layout/)
```

## 👤 Author

**Shohruhmirzo Nomonjonov** — [GitHub](https://github.com/DevShohruhmirzo) · [Telegram](https://t.me/Shohruhmirzo03)
