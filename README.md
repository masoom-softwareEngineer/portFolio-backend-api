# Portfolio Backend API 🚀

This is a **Node.js + Express backend API** built for a full-stack developer portfolio application.

The backend provides a **secure authentication system**, **role-based authorization**, and **admin-protected APIs** to manage portfolio data such as projects, growth timeline, and skills.

It is designed using **real-world backend practices**, clean architecture, and scalable structure suitable for production-level applications.

---

## ✨ Key Features

- User Signup & Login with JWT Authentication
- Password hashing using bcrypt
- Role-based access control (Admin / User)
- Admin-only protected routes
- Secure CRUD operations
- Clean folder structure (Controllers, Models, Routes, Middleware,Type,)
- Environment variable support using `.env`

---


## 🛠 Technologies Used

<p align="left">
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white"/></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white"/></a>
  <a href="https://expressjs.com/"><img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white"/></a>
  <a href="https://www.mongodb.com/"><img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white"/></a>
  <a href="https://jwt.io/"><img src="https://img.shields.io/badge/JWT-F7DF1E?style=for-the-badge&logo=jsonwebtokens&logoColor=black"/></a>
  <img src="https://img.shields.io/badge/MVC-Architecture-blue?style=for-the-badge"/>
</p>
## 🔐 Authentication & Authorization Flow

This backend implements a **secure authentication system** using **JWT (JSON Web Token)**.

### 📝 Signup Flow
- User registers with **name, email, and password**
- Password is **hashed using bcrypt**
- Duplicate email validation is applied
- User data is securely stored in MongoDB

### 🔑 Login Flow
- User logs in using **email & password**
- Password is verified using bcrypt
- A **JWT token** is generated on successful login
- Token contains:
  - User ID
  - Email
  - Role (admin / user)
- Token is sent to frontend and stored in **localStorage**

### 🛡 Authorization (Middleware)
- JWT token is verified using a custom middleware
- Protected routes require a valid token
- Admin-only routes check the user role before allowing access

Unauthorized users:
- Cannot delete data
- Cannot create admin-level content
- Receive proper error responses

---

## 📸 Authentication Screenshots

Below are some authentication-related results from the application:

<div style="display:flex; gap:10px; flex-wrap:wrap;">
  <img src="./public/signupError.jpeg" width="600" />
  <img src="./public/signupSuccess.jpeg" width="600" />
  <img src="./public/loginwithtoken.jpeg" width="600" />
</div>

> These screenshots demonstrate successful signup, validation errors, and login with JWT token generation.

---
---

## 🛠 Admin APIs & Data Management

This backend includes a **role-based admin system** that allows only authorized administrators to manage application data.

### 👤 Admin Role Features
- Only users with **admin role** can access protected admin routes
- Role is verified from the **JWT token** using middleware
- Unauthorized users receive proper error responses

### 📊 Growth & Project Data Management
Admin users can:

- ➕ Create growth timeline data (year-wise skills & progress)
- 📥 Fetch all growth data securely
- 🗑 Delete growth or project data
- ✏ Update existing records

Each request is:
- Protected by JWT verification
- Role-checked before execution
- Validated at backend level

---

## 🚫 Unauthorized Access Protection

If a non-admin user tries to:
- Delete data
- Create admin-level content

The system:
- Blocks the request
- Returns an authorization error
- Prevents database modification

This ensures **data integrity and security**.

---

## 📸 Admin & Authorization Screenshots

<div style="display:flex; gap:10px; flex-wrap:wrap;">
  <img src="./public/createGrowth.jpeg" width="300" />
  <img src="./public/getGrowth.jpeg" width="300" />
  <img src="./public/withadmin.jpeg" width="300" />
</div>

> These screenshots demonstrate admin-only data creation, data fetching, and blocked unauthorized delete attempts.

---
---

