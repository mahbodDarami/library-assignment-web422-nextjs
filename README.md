# 📚 Modern Library Management System (Next.js + MongoDB)

A full-stack library management platform built with **Next.js**, **MongoDB**, and **Bootstrap**.  
Users can register, log in, manage books, and perform borrow/return transactions in a clean, modern UI.

This project uses **Next.js API routes** for backend logic, **Mongoose** for database models, and a fully interactive frontend with authentication.

---

## 🚀 Features

### 🔐 Authentication

- User registration & login
- Secure JWT-based sessions (stored in HTTP-only cookies)
- Protected `/library` page (only accessible when logged in)

### 📚 Book Management (CRUD)

- Add, edit, delete books
- Auto-generated modern book cover images
- Real-time UI updates

### 📖 Borrow & Return System

- Borrow a book (marks unavailable)
- Return a borrowed book (marks available)
- Linked with authenticated user activity

### 🎨 Modern Responsive UI

- Clean glassmorphism cards
- Animated landing page with cycling hero images
- Fully responsive (mobile + desktop)
- Bootstrap Icons + custom animations

---

## 🛠️ Tech Stack

**Frontend & Backend:**

- Next.js 16 (Pages Router)
- Bootstrap 5
- Bootstrap Icons

**Database:**

- MongoDB
- Mongoose ORM

**Authentication:**

- JWT tokens
- HTTP-only cookies
- Secure login session manager

---

## 📁 Project Structure

/components → Shared UI components (Navbar, etc.)
/lib → Database + Auth helpers
/models → Mongoose models (User, Book, Transaction)
/pages
/api → API routes for auth, books, borrow/return
/library → Main authenticated dashboard
/about → About page
/index → Landing + login + registration
/public → Static assets
/styles → Global & custom styling

---

## ⚙️ Setup Instructions

### 1. Install dependencies

```bash
npm install

2. Create .env.local
MONGODB_URI=mongodb://127.0.0.1:27017/library_next
JWT_SECRET=YOUR_SECRET
JWT_EXPIRES_IN=7d

3. Start development server
npm run dev


Visit the app at →
http://localhost:3000
```
