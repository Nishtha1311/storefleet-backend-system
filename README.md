# StoreFleet Backend System

## Overview

StoreFleet is a backend application developed using Node.js, Express.js, and MongoDB. It provides authentication, product management, order management, review handling, and role-based access control for an inventory and delivery management platform.

## Features

### User Management

* User Registration and Login
* JWT Authentication
* Role-Based Authorization (Admin/User)
* Forgot Password Functionality
* Password Reset with Secure Token
* Update Password
* User Profile Management

### Email Services

* Welcome Email on Registration
* Password Reset Email using Nodemailer

### Product Management

* Create Product
* Update Product
* Delete Product
* Get Product Details
* Search Products
* Filter Products
* Pagination Support

### Reviews

* Add Product Reviews
* Delete Own Reviews Only
* Automatic Product Rating Updates

### Orders

* Place Orders
* View Orders
* Order Management APIs

### Security

* Password Hashing using bcrypt
* JWT-based Authentication
* Protected Routes
* Admin Access Control

---

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcrypt
* Nodemailer

---

## Project Structure

```text
backend/
├── config/
├── middlewares/
├── src/
│   ├── user/
│   ├── product/
│   └── order/
├── utils/
├── app.js
└── server.js
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/Nishtha1311/storefleet-backend-system.git
```

Install dependencies:

```bash
npm install
```

Create environment variables:

```env
PORT=3000
mongoURI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run the application:

```bash
npm start
```

---

## API Modules

* Authentication APIs
* User APIs
* Product APIs
* Review APIs
* Order APIs

---

## Future Enhancements

* Payment Gateway Integration
* Inventory Dashboard
* Real-Time Order Tracking
* Admin Analytics

---

## Author

**Nishtha Vatsa**
