# Finance Dashboard Backend

## Overview

This project is a backend system for a **Finance Dashboard** that manages financial records and enforces role-based access control.

It provides APIs for:

* User management
* Financial records management
* Dashboard analytics
* Secure access using JWT authentication

The system is designed with a **clean layered architecture** focusing on scalability, maintainability, and clarity.

---

# Tech Stack

* Node.js
* Express.js
* PostgreSQL
* Prisma ORM
* JWT Authentication
* Bcrypt (password hashing)

---

# Architecture

The project follows a **layered MVC architecture**:

```
Routes → Controllers → Services → Prisma → Database
```

### Layers:

* **Routes** → API endpoints
* **Controllers** → Handle request/response
* **Services** → Business logic
* **Middleware** → Auth + Role-based access
* **Prisma** → Database interaction

---

# 🧠 Core Features

## 🔐 Authentication

* Login using email & password
* JWT-based authentication
* No public signup (Admin controlled system)

---

## 👥 User Management

* Create users (Admin only)
* Update users (Admin only)
* Deactivate users (soft delete)
* Role assignment:

  * Admin
  * Analyst
  * Viewer

---

## 💰 Financial Records

* Create, update, delete (Admin only)
* View records (All roles)
* Filtering:

  * By type (income/expense)
  * By category
  * By date range

---

## 📊 Dashboard APIs

* Summary (Admin + Analyst only)
* Category-wise totals (Admin + Analyst only)
* Monthly trends (Admin + Analyst only)
* Recent transactions (All can access)

---

## 🔒 Role-Based Access Control (RBAC)
* Manage (Users+Record) - (Admin Only)
* View Record - (ALL)
* Dashboard (Summary+Trend+Category) - (Admin+Analyst)
* Dashboard Recent 5 - (ALL)

---

#  Database Design

## Users Table

* id
* name
* email (unique)
* password (hashed)
* role
* status
* createdAt

## Records Table

* id
* amount
* type (INCOME / EXPENSE)
* category
* date
* note
* createdAt

---

# ⚙️ Setup Instructions

## 1. Clone Repo

```
git clone <your-repo-link>
cd backend
```

---

## 2. Install Dependencies

```
npm install
```

---

## 3. Setup Environment Variables

Create `.env` file:

```
PORT=5000
DATABASE_URL="postgresql://user:password@localhost:5432/finance_db"
JWT_SECRET=your_secret_key
```

---

## 4. Setup Database

```
npx prisma migrate dev --name init
npx prisma generate
```

---

## 5. Seed Admin User

```
node prisma/seed/admin.js
```

Default Admin:

```
email: admin@mail.com
password: admin123
```

---

## 6. Run Server

```
npm run dev
```

---

#  API Endpoints

##  Auth

* POST /auth/login

---

##  Users (Admin only)

* POST /user
* GET /user
* PUT /user/:id
* DELETE /user/:id

---

## 💰 Records

* POST /record (Admin)
* GET /record (All)
* PUT /record/:id (Admin)
* DELETE /record/:id (Admin)

---

## 📊 Dashboard

* GET /dashboard/summary (Admin, Analyst)
* GET /dashboard/category (Admin, Analyst)
* GET /dashboard/trends (Admin, Analyst)
* GET /dashboard/recent (All)

---

# 🔍 Filtering Example

```
GET /records?type=INCOME
GET /records?category=Food
GET /records?startDate=2026-04-01&endDate=2026-04-30
```

---

# ⚠️ Error Handling

* Centralized error handling middleware
* Consistent response format

### Error Response:

```
{
  "success": false,
  "message": "Error message"
}
```

---

# ✅ Validation

* Input validation for:

  * Users
  * Records
* Prevents invalid data entry

---

#  Assumptions Made

* No public user registration (Admin creates users)
* Financial records are system-wide (not user-specific)
* No category table (kept simple as string)
* Dashboard data is computed dynamically (not stored)

---


#  Possible Improvements

* Pagination for records
* Swagger API documentation
* Rate limiting
* Logging (Winston)
* Unit testing
* Caching for dashboard APIs

---

# Conclusion

This project demonstrates:

* Clean backend architecture
* Proper role-based access control
* Efficient data handling and aggregation
* Structured API design
* Maintainable and scalable codebase
