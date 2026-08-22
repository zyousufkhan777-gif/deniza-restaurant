# 🍽️ Deniza Restaurant

A full-stack restaurant ordering platform built with **React, Node.js, Express, MongoDB, and Cloudinary**.

Deniza Restaurant provides a modern customer-facing website for browsing foods, managing a cart, creating orders, and completing checkout. It also includes a separate Admin Panel for managing foods, users, orders, and other restaurant data.

---

## 🌐 Live Demo

### 👤 User Interface

🔗 https://deniza-restaurant.vercel.app/

The customer-facing website where users can:

* Browse restaurant foods
* Search and filter foods
* Create an account
* Login
* Add foods to cart
* Increase/decrease food quantity
* Manage their cart
* Checkout
* Place orders
* View their orders

### 🔐 Admin Panel

🔗 https://deniza-restaurant-2isj.vercel.app/login

The admin dashboard allows administrators to:

* Login securely
* Manage foods
* Add new foods
* Edit foods
* Delete foods
* Manage users
* Manage orders
* Update order status
* View restaurant information

---

## 🚀 Features

### 👤 User Features

* User registration and login
* JWT authentication
* Food browsing
* Food categories
* Search functionality
* Shopping cart
* Quantity management
* Checkout
* Order management
* User profile
* Address management
* Responsive design

### 🔐 Admin Features

* Admin authentication
* Dashboard
* Food management
* Add food
* Edit food
* Delete food
* User management
* Order management
* Order status updates
* Contact management

---

## 🛠️ Technologies

### Frontend

* React.js
* React Router
* Tailwind CSS
* Axios
* React Icons
* React Toastify

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcrypt
* CORS
* dotenv

### Services

* MongoDB Atlas
* Cloudinary
* Vercel
* Render

---

## 📁 Project Structure

```text
Deniza-Restaurant/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── admin/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
└── backend/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── server.js
    ├── package.json
    └── ...
```

---

## 🔑 Authentication

The application uses **JWT-based authentication**.

Users can create an account and securely log in to access protected features such as:

* Cart
* Checkout
* Orders
* Profile

The Admin Panel also uses authentication to protect administrative routes.

---

## 🗄️ Database

The project uses **MongoDB** with **Mongoose**.

Main data includes:

* Users
* Foods
* Cart
* Orders
* Contacts
* Admin data

---

## ☁️ Image Upload

Food and profile images are handled using **Cloudinary**.

This allows images to be uploaded and stored remotely instead of keeping large image files directly inside the server.

---

## 📦 API Structure

Main API routes include:

```text
/api/user
/api/food
/api/order
/api/admin
/api/contact
/api/cart
```

---

## 📱 Responsive Design

The application is designed to work across different screen sizes:

* 💻 Desktop
* 📱 Mobile
* 📟 Tablet

---

## 🎯 Project Goal

The goal of this project was to build a complete real-world restaurant ordering system rather than only a static restaurant website.

The project demonstrates full-stack development skills including:

* Frontend development
* Backend development
* REST APIs
* Authentication
* Database management
* Image management
* Admin dashboard
* Order management
* Deployment

---

## 👨‍💻 Developer

Built with ❤️ as a full-stack web development project.

**Deniza Restaurant — Full-Stack Restaurant Ordering System**
