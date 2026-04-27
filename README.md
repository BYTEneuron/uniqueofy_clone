# Uniqueofy - On-Demand Home Services Platform

Uniqueofy is a full-stack, on-demand home services platform (MERN stack). It allows users to discover, book, and manage home services such as AC servicing, plumbing, and cleaning with trusted professionals.

## ⚠️ Testing & Demo Instructions (Magic Login)

To make testing easier without incurring SMS charges or requiring a real phone number, the following bypasses are hardcoded in the system:

- **Magic OTP**: Use **`123456`** for ANY phone number to instantly pass OTP verification.
- **Admin Access**: Use phone number **`9999999999`** (and the magic OTP `123456`) to access the Admin Dashboard.

## 🚀 Quick Start

Ensure you have Node.js and MongoDB installed and running.

### 1. Start the Backend
```bash
cd backend
npm install
npm run dev
```
*(The backend runs on `http://localhost:5000` by default)*

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
*(The frontend runs on `http://localhost:5173` by default)*

Visit: `http://localhost:5173`

---

## 🎯 Features Included

### ✅ User Flow
- **Home Page**: Modern hero section, service category discovery (AC Services, Home Services).
- **Service Selection**: Dedicated modals with quantity selectors for AC Servicing, Installation, Bathroom/Kitchen, and Water Tank cleaning.
- **Cart System**: Real-time cart updates, quantity adjusters, persistent state, and minimum order validation (₹399).
- **Authentication**: Phone + OTP based login flow (integrated with backend).
- **Booking**: Fill booking details and select service dates (strictly >= tomorrow).
- **Order Management**: Track booking status (`pending_review`, `confirmed`, `completed`, `cancelled`) and manage past orders.

### ✅ Admin Flow
- **Admin Dashboard**: Accessible via the admin phone number (`9999999999`).
- **Order Management**: View all orders, update statuses per the transition policy.
- **Payment Tracking**: Mark confirmed orders as paid.
- **Service Management**: List all services, change prices, and toggle active/inactive states.

## 🛠️ Tech Stack

**Frontend:**
- React 19, Vite 7
- React Router DOM 7
- Context API (AuthContext + CartContext)
- Tailwind CSS / Mobile-First CSS3
- Axios

**Backend:**
- Node.js + Express 5
- MongoDB + Mongoose
- Joi validation
- JWT (Access token + HttpOnly Refresh cookie)
- bcryptjs, helmet, cors, express-rate-limit

## 📁 Repository Structure

```text
├── backend/
│   ├── src/
│   │   ├── controllers/      # Route controllers (Auth, Orders, Admin, Services)
│   │   ├── models/           # Mongoose schemas
│   │   ├── routes/           # Express API standard routes
│   │   ├── domain/           # Business logic (e.g., order status policy)
│   │   ├── middleware/       # Auth guards, validators, custom loggers
│   │   └── ...
│   └── tests/                # Jest integration & lifecycle tests
├── frontend/
│   ├── src/
│   │   ├── components/       # UI elements (Header, Cart, ServiceCard, Modals)
│   │   ├── context/          # Auth Context & Cart Context
│   │   ├── pages/            # Home, Cart, Orders, Login, Admin Dashboard, etc.
│   │   └── api/              # Axios client config
│   └── ...
└── REPORT_*.txt              # Various technical documentation & architecture reports
```

## 🔧 Post-Setup & Customization

- **Change Services**: Modify the database or use the Admin API to add/update services.
- **Backend Environment**: Check `backend/.env.example` to set up proper secrets, JWT signatures, and Mongo URIs.
- **Minimum Order**: Edit cart components on the frontend to modify validation rules (currently set at ₹399). 

## 📊 Business Logic at a Glance

- **Pricing**: Fixed-price model. Server strictly computes total from DB prices.
- **Status Machine**: `pending_review` -> `confirmed` (or `cancelled`), then `confirmed` -> `completed` (only if paid).
- **Security**: Rate limiters in place, JWT tokens secured with lax SameSite `HttpOnly` cookies.

## 🤝 Contributing

This project is part of the Uniqueofy platform and is currently in active development. Backend integration, testing suites, and MVP features are complete. Next phases involve production deployment and real payment gateway integration.
