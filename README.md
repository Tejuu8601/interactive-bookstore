# 📚 Interactive Bookstore Application

## 📌 Overview

## 🚀 Live Demo

https://interactive-bookstore.vercel.app

Interactive Bookstore is a React-based web application that allows users to browse books, search books, view book details, add books to cart, and complete the checkout process.

The application provides a smooth online bookstore experience with reusable components, API integration, and global cart state management using React Context API.

---

## 🎯 Objective

The main objective of this project is to build an interactive bookstore application with:

- Browse books
- Search books
- View book details
- Add books to cart
- Remove books from cart
- Place orders through checkout flow

---

## 🛠️ Tech Stack

### Frontend
- React JS
- Vite
- JavaScript (ES6+)
- HTML5
- CSS3

### Libraries
- React Router DOM
- React Context API
- Axios
- React Icons
- React Loader Spinner
- RC Slider

### API
- Open Library API

### Tools
- Git
- GitHub
- VS Code

---

## ✨ Features

### 🏠 Home Page
- Navigation header
- Banner section
- Explore Books button
- Navigate to book listing page

### 📚 Book List Page
- Display books dynamically
- Search books
- Filter books
- Book cards with details

### 📖 Book Details Page
- Book title
- Book image
- Book description
- Book information
- Add to Cart button
- Back navigation

### 🛒 Cart Page
- View cart items
- Remove books
- Order summary
- Checkout option

### 💳 Checkout Page
- User details form
- Order summary
- Place order functionality

### ✅ Order Success Page
- Order confirmation message

---

## 📂 Project Structure

src
│
├── assets
│ ├── hero.png
│ ├── react.svg
│ └── vite.svg
│
├── components
│ ├── BookCard
│ │ ├── index.jsx
│ │ └── index.css
│ │
│ ├── ErrorMessage
│ ├── Footer
│ ├── Header
│ │ ├── index.jsx
│ │ └── index.css
│ │
│ ├── Loader
│ └── SearchBar
│
├── context
│ └── CartContext.jsx
│
├── pages
│ ├── Home
│ │ ├── index.jsx
│ │ └── index.css
│ │
│ ├── BookList
│ │ ├── index.jsx
│ │ └── index.css
│ │
│ ├── BookDetails
│ │ ├── index.jsx
│ │ └── index.css
│ │
│ ├── Cart
│ │ ├── index.jsx
│ │ └── index.css
│ │
│ ├── Checkout
│ │ ├── index.jsx
│ │ └── index.css
│ │
│ ├── OrderSuccess
│ │ ├── index.jsx
│ │ └── index.css
│ │
│ └── NotFound
│ └── index.jsx
│
├── services
│ └── booksApi.js
│
├── utils
│
├── App.jsx
├── App.css
├── index.css
└── main.jsx

---

## 🚀 Available Routes

| Page | Route |
|---|---|
| Home | `/` |
| Book List | `/books` |
| Book Details | `/books/:id` |
| Cart | `/cart` |
| Checkout | `/checkout` |
| Order Success | `/order-success` |
| Not Found | `/not-found` |

---

## ⚙️ Installation & Setup

Clone the repository:

```bash
git clone https://github.com/Tejuu8601/interactive-bookstore.git
