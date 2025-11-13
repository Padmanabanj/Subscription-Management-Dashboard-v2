# Subscription Dashboard

A complete subscription management system with user authentication, subscription plans, and admin dashboard.

## 🛠️ Tech Stack

**Frontend:** React, Vite, Tailwind CSS, Redux Toolkit, Axios  
**Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcrypt

## 🚀 Quick Setup

### 1. Backend Setup
```bash
cd server
npm install
npm start [or] npm run dev 
```
Backend runs on: http://localhost:5000

### 2. Frontend Dashboard
```bash
cd client
npm install
npm run dev
```
Frontend runs on: http://localhost:5173

📋 Features

🔐 Authentication

User registration and login
JWT token-based authentication
Protected routes

💳 Subscription Management

Browse subscription plans
One active subscription per user
Subscription progress tracking
Plan expiration monitoring

👑 Admin Dashboard

View all user subscriptions
Admin-only access control
Subscription analytics

🎨 User Experience

Responsive design
Modern UI with Tailwind CSS
Mobile-friendly interface

🌐 Usage

Open http://localhost:5173 in your browser
Register a new account or login
Browse and subscribe to plans
View your subscription dashboard

Admin Access:

Visit /admin/subscriptions to manage all subscriptions

🔧 API Endpoints

POST /api/auth/register - User registration
POST /api/auth/login - User login
GET /api/plans - Get all plans
POST /api/subscribe/:planId - Subscribe to plan
GET /api/my-subscription - Get user subscription
GET /api/admin/subscriptions - Get all subscriptions (Admin)