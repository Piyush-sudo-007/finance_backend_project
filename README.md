# Finance Data Processing and Access Control Backend

## Overview

This project is a backend system for a finance dashboard that manages financial records, users, roles, and provides summary analytics. It is designed with a focus on clean architecture, role-based access control, and maintainability.

---

## Tech Stack

- **Backend Framework:** Node.js with Express
- **Database:** MongoDB (Mongoose ODM)
- **Authentication:** JWT-based authentication
- **Validation:** Joi

---

## Architecture

The project follows a layered architecture:

- **Routes Layer**: Handles API endpoints
- **Service Layer**: Contains business logic
- **Model Layer**: Defines database schemas
- **Middleware Layer**: Handles authentication and role-based access control

---

## Features

### 1. User and Role Management

- Create users
- Assign roles: Viewer, Analyst, Admin
- Activate/Deactivate users

**Roles & Permissions:**

| Role    | Permissions                          |
| ------- | ------------------------------------ |
| Viewer  | Read-only access to dashboard        |
| Analyst | Read financial records + analytics   |
| Admin   | Full access (CRUD + user management) |

---

### 2. Financial Records Management

Each financial record contains:

- Amount
- Type (income/expense)
- Category
- Date
- Description

**Supported Operations:**

- Create record
- Get records (with filters)
- Update record
- Delete record

---

### 3. Dashboard Summary APIs

- Total income
- Total expenses
- Net balance
- Category-wise totals
- Recent transactions
- Monthly trends

---

### 4. Access Control

Implemented using middleware:

- `authenticate`: Verifies JWT token
- `authorize(role)`: Restricts access based on roles

Example:

```
router.post('/records', authenticate, authorize('Admin'), createRecord);
```

---

### 5. Validation & Error Handling

- Joi used for request validation
- Centralized error handler
- Proper HTTP status codes

---

## API Endpoints

### Auth

- POST /api/auth/register
- POST /api/auth/login

### Users

- GET /api/users
- PATCH /api/users/:id

### Records

- POST /api/records
- GET /api/records
- PUT /api/records/:id
- DELETE /api/records/:id

### Dashboard

- GET /api/dashboard/summary

---

## Filtering & Query Support

Records can be filtered using:

- Date range
- Category
- Type

Example:

```
GET /api/records?type=expense&category=food
```

---

## Assumptions

- Authentication is required for all endpoints except login/register
- Admin manages users
- Analyst and Viewer cannot modify records

---

## Setup Instructions

1. Clone repository
2. Install dependencies:

```
npm install
```

3. Run server:

```
npm run dev
```

---

## Conclusion

This backend demonstrates clean architecture, proper role-based access control, and scalable API design suitable for a finance dashboard system.
