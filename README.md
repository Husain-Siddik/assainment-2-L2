# Vehicle Booking System

A simple **Vehicle Booking System** built with **Node.js, Express, PostgreSQL, and TypeScript**, featuring **admin & customer roles**, JWT authentication, and booking management.

---

## Live Link : https://bookingsystem-iota.vercel.app/

---

## Features

- User registration & login (JWT-based)  
- Admin can view all bookings  
- Customer can view and create only their own bookings  
- Vehicle availability check (prevents double booking)  
- Automatic expired booking updates  
- CRUD operations for users and vehicles  

---

## Tech Stack

- **Backend:** Node.js, Express.js, TypeScript  
- **Database:** PostgreSQL  
- **Authentication:** JWT  
- **Deployment:** Vercel (API routes & scheduled functions)  

---

## Authentication Flow

1. Passwords are hashed using bcrypt before storage into the database  
2. User login via `/api/v1/auth/signin` and receives a JWT (JSON Web Token)  
3. Protected endpoints require token in header: `Authorization: Bearer <token>`  
4. Validates the token and checks user permissions  
5. Access granted if authorized, otherwise returns `401` (Unauthorized) or `403` (Forbidden)  

---

### Authentication

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST   | `/api/v1/auth/signup` | Public | Register new user account |
| POST   | `/api/v1/auth/signin` | Public | Login and receive JWT token |

---

### Vehicles

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST   | `/api/v1/vehicles` | Admin only | Add new vehicle with name, type, registration, daily rent price, and availability status |
| GET    | `/api/v1/vehicles` | Public | View all vehicles in the system |
| GET    | `/api/v1/vehicles/:vehicleId` | Public | View specific vehicle details |
| PUT    | `/api/v1/vehicles/:vehicleId` | Admin only | Update vehicle details, daily rent price, or availability status |
| DELETE | `/api/v1/vehicles/:vehicleId` | Admin only | Delete vehicle (only if no active bookings exist) |

---

### Users

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET    | `/api/v1/users` | Admin only | View all users in the system |
| PUT    | `/api/v1/users/:userId` | Admin or Own | Admin: Update any user's role or details<br>Customer: Update own profile only |
| DELETE | `/api/v1/users/:userId` | Admin only | Delete user (only if no active bookings exist) |

---

### Bookings

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST   | `/api/v1/bookings` | Customer or Admin | Create booking with start/end dates<br>• Validates vehicle availability<br>• Calculates total price (daily rate × duration)<br>• Updates vehicle status to "booked" |
| GET    | `/api/v1/bookings` | Role-based | Admin: View all bookings<br>Customer: View own bookings only |
| PUT    | `/api/v1/bookings/:bookingId` | Role-based | Customer: Cancel booking (before start date only)<br>Admin: Mark as "returned" (updates vehicle to "available")<br>System: Auto-mark as "returned" when period ends |

---

## ⚡ Installation

```bash
git clone https://github.com/Husain-Siddik/assainment-2-L2.git
cd assainment-2-L2
npm install

# For development
npm run dev

# Build and start
npm run build
npm start
```
----
## Environment Variables
```bash
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret

```
