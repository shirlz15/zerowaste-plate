# ZeroWaste Plate Backend

A Node.js Express backend for the ZeroWaste Plate application that connects food donors with volunteers for food redistribution.

## Features

- User authentication (Donors and Volunteers)
- Food donation management
- Pickup coordination
- Delivery tracking
- MongoDB integration
- JWT-based authentication

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Donations
- `GET /api/donations` - Get all donations (filtered by user role)
- `GET /api/donations/:id` - Get specific donation
- `POST /api/donations` - Create new donation (donors only)
- `POST /api/donations/:id/accept` - Accept pickup (volunteers only)
- `POST /api/donations/:id/complete` - Mark delivery completed (volunteers only)

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file with your MongoDB URI and JWT secret:
   ```
   MONGODB_URI=mongodb://localhost:27017/zerowaste-plate
   JWT_SECRET=your-super-secret-jwt-key
   PORT=5000
   ```

3. Start MongoDB service

4. Run the server:
   ```bash
   npm run dev  # For development with nodemon
   npm start    # For production
   ```

## Project Structure

```
backend/
├── controllers/
│   ├── authController.js
│   └── donationController.js
├── middleware/
│   └── auth.js
├── models/
│   ├── User.js
│   └── Donation.js
├── routes/
│   ├── auth.js
│   └── donations.js
├── .env
├── package.json
├── server.js
└── README.md
```

## Models

### User
- name: String
- email: String (unique)
- password: String (hashed)
- role: String (donor/volunteer)
- phone: String
- address: String
- location: GeoJSON Point

### Donation
- title: String
- description: String
- quantity: String
- foodType: String
- expiryDate: Date
- pickupAddress: String
- pickupLocation: GeoJSON Point
- donor: ObjectId (ref: User)
- volunteer: ObjectId (ref: User)
- status: String (pending/accepted/completed)
- acceptedAt: Date
- completedAt: Date
- notes: String

## Authentication

All protected routes require a Bearer token in the Authorization header:
```
Authorization: Bearer <jwt-token>
```

## Error Handling

The API returns appropriate HTTP status codes and error messages in JSON format.