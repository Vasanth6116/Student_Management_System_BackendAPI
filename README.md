# Student Management System

A real-time student management system built with Node.js, Express, and MongoDB. This RESTful API enables user registration, authentication, and comprehensive student profile management with JWT-based authorization.

**Version:** 1.0.0  
**Author:** Vasanth J P  
**License:** ISC

---

## Table of Contents

1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Installation & Setup](#installation--setup)
5. [Environment Variables](#environment-variables)
6. [API Endpoints](#api-endpoints)
7. [Database Schema](#database-schema)
8. [Middleware & Security](#middleware--security)
9. [Validation Rules](#validation-rules)
10.   [Error Handling](#error-handling)
11.   [Usage Examples](#usage-examples)
12.   [Development](#development)

---

## Features

✅ **User Authentication**

- User registration with email and password
- Secure login with bcrypt password hashing
- JWT-based access tokens (short-lived)
- Refresh token mechanism for token renewal
- Rate limiting on auth endpoints (5 requests per 15 minutes)

✅ **Student Profile Management**

- Create and update student profiles
- View student profile information
- Comprehensive profile data including academic details, contact information, and professional background

✅ **Security Features**

- Password hashing with bcrypt
- JWT authentication for protected routes
- Rate limiting on sensitive endpoints
- CORS configuration
- Input validation using express-validator

✅ **Data Management**

- MongoDB for persistent data storage
- Mongoose ODM for schema validation
- Relationship between User and Student models
- Professional-grade error handling

---

## Tech Stack

### Core Framework

- **Express.js** (v5.2.1) - Web server framework
- **Node.js** - JavaScript runtime

### Database

- **MongoDB** - NoSQL database
- **Mongoose** (v9.2.1) - ODM for MongoDB

### Authentication & Security

- **jsonwebtoken** (v9.0.3) - JWT token generation and verification
- **bcrypt** (v6.0.0) - Password hashing
- **express-rate-limit** (v8.2.1) - Rate limiting middleware
- **cors** (v2.8.6) - Cross-Origin Resource Sharing

### Input Validation

- **express-validator** (v7.3.1) - Request validation and sanitization

### Development Tools

- **nodemon** (v3.1.11) - Auto-reload on file changes
- **dotenv** (v17.3.1) - Environment variable management
- **prettier** (v3.8.1) - Code formatting

---

## Project Structure

```
StudentManagement/
│
├── src/
│   ├── app.js                          # Express app configuration
│   ├── index.js                        # Server entry point
│   │
│   ├── controllers/
│   │   ├── auth-controller.js          # Register & login logic
│   │   ├── student-controller.js       # Student profile operations
│   │   └── refreshToken-controller.js  # Token refresh logic
│   │
│   ├── routes/
│   │   ├── auth-route.js               # Authentication routes
│   │   └── student-route.js            # Student profile routes
│   │
│   ├── model/
│   │   ├── user-model.js               # User schema & methods
│   │   └── student-model.js            # Student schema
│   │
│   ├── middlewares/
│   │   ├── auth-middleware.js          # JWT verification
│   │   ├── validation-middleware.js    # Input validation
│   │   └── ErrorHandler-middleware.js  # Global error handler
│   │
│   ├── validators/
│   │   ├── auth-validator.js           # Auth input rules
│   │   └── student-validator.js        # Student input rules
│   │
│   ├── utils/
│   │   ├── ApiError.js                 # Custom error class
│   │   ├── ApiResponse.js              # Standardized response
│   │   ├── AsyncHandler.js             # Async error wrapper
│   │   ├── tokenGenerator.js           # JWT generation
│   │   └── rateLimitor.js              # Rate limit config
│   │
│   └── db/
│       └── connect.js                  # MongoDB connection
│
├── .env                                # Environment variables (create this)
├── package.json                        # Dependencies
└── README.md                           # Documentation
```

---

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

### Step 1: Clone/Download Project

```bash
# Navigate to project directory
cd StudentManagement
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Create Environment File

Create a `.env` file in the root directory with the following variables:

```env
# Server Configuration
PORT=3000

# Database Configuration
MONGO_URI=mongodb://localhost:27017/student-management
# OR for MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/student-management

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRY=1h
JWT_REFRESH_SECRET=your_jwt_refresh_secret_here
JWT_REFRESH_EXPIRY=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:3000,http://localhost:5173
# Use * for development (not recommended for production)
```

### Step 4: Start the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The server will start at `http://localhost:3000` (or configured PORT)

---

## Environment Variables

| Variable             | Type   | Default  | Description                            |
| -------------------- | ------ | -------- | -------------------------------------- |
| `PORT`               | Number | 3000     | Server port number                     |
| `MONGO_URI`          | String | Required | MongoDB connection string              |
| `JWT_SECRET`         | String | Required | Secret key for access tokens           |
| `JWT_EXPIRY`         | String | 1h       | Access token expiration time           |
| `JWT_REFRESH_SECRET` | String | Required | Secret key for refresh tokens          |
| `JWT_REFRESH_EXPIRY` | String | 7d       | Refresh token expiration time          |
| `CORS_ORIGIN`        | String | \*       | Allowed CORS origins (comma-separated) |

---

## API Endpoints

### Base URL

```
http://localhost:3000/api/v1
```

### Authentication Routes (`/auth`)

#### 1. Register User

**Endpoint:** `POST /auth/register`

**Rate Limit:** 5 requests per 15 minutes

**Request Body:**

```json
{
   "name": "John Doe",
   "email": "john@example.com",
   "password": "securePassword123",
   "studentId": "STU001"
}
```

**Success Response (201):**

```json
{
   "message": "User registered successfully",
   "data": {
      "user": {
         "_id": "507f1f77bcf86cd799439011",
         "email": "john@example.com",
         "isActive": true,
         "createdAt": "2024-02-19T10:30:00.000Z"
      }
   }
}
```

**Error Response (400):**

```json
{
   "message": "Email already exists",
   "error": null
}
```

---

#### 2. Login User

**Endpoint:** `POST /auth/login`

**Rate Limit:** 5 requests per 15 minutes

**Request Body:**

```json
{
   "email": "john@example.com",
   "password": "securePassword123"
}
```

**Success Response (200):**

```json
{
   "message": "Login successful",
   "data": {
      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   }
}
```

**Error Response (401):**

```json
{
   "message": "Invalid email or password",
   "error": null
}
```

---

#### 3. Refresh Access Token

**Endpoint:** `POST /refresh-token`

**Request Body:**

```json
{
   "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Success Response (200):**

```json
{
   "message": "Access token refreshed",
   "data": {
      "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   }
}
```

---

### Student Routes (`/student`)

#### 1. Create/Update Student Profile

**Endpoint:** `PUT /student/CreateProfile`

**Authentication:** Required (Bearer Token)

**Headers:**

```
Authorization: Bearer <access_token>
Content-Type: application/json
```

**Request Body:**

```json
{
   "Name": "John Doe",
   "bio": "Passionate software developer",
   "gender": "Male",
   "dateOfBirth": "2002-05-15",
   "bloodGroup": "O+",
   "contact": {
      "collegeEmail": "john.doe@college.edu",
      "personalEmail": "john@example.com",
      "phone": "+91-9876543210",
      "emergencyContact": {
         "name": "Jane Doe",
         "relation": "Sister",
         "phone": "+91-9876543211"
      },
      "address": {
         "street": "123 Main St",
         "city": "Bangalore",
         "state": "Karnataka",
         "pincode": "560001",
         "country": "India"
      }
   },
   "academic": {
      "course": "B.Tech",
      "department": "Computer Science",
      "year": 3,
      "semester": 5,
      "section": "A",
      "rollNumber": "CS001",
      "cgpa": 8.5,
      "attendancePercentage": 85
   },
   "profile": {
      "skills": ["JavaScript", "React", "Node.js", "MongoDB"],
      "certifications": [
         {
            "title": "AWS Cloud Practitioner",
            "issuer": "Amazon Web Services",
            "year": 2024,
            "credentials": "https://..."
         }
      ],
      "projects": [
         {
            "title": "Student Management System",
            "description": "A full-stack web application for managing student records",
            "techStack": ["Node.js", "Express", "MongoDB", "React"],
            "link": "https://example.com",
            "githubLink": "https://github.com/..."
         }
      ],
      "internships": [
         {
            "company": "Tech Company XYZ",
            "role": "Software Intern",
            "startDate": "2024-01-01",
            "endDate": "2024-03-31",
            "description": "Worked on web development projects"
         }
      ]
   }
}
```

**Success Response (200):**

```json
{
   "message": "Profile updated successfully",
   "data": {
      "student": {
         "_id": "507f1f77bcf86cd799439012",
         "user": "507f1f77bcf86cd799439011",
         "studentId": "STU001",
         "Name": "John Doe",
         "bio": "Passionate software developer",
         "gender": "Male",
         "dateOfBirth": "2002-05-15T00:00:00.000Z",
         "bloodGroup": "O+",
         "contact": {
            /* ... */
         },
         "academic": {
            /* ... */
         },
         "profile": {
            /* ... */
         }
      }
   }
}
```

---

#### 2. Get Student Profile

**Endpoint:** `GET /student/ViewProfile`

**Authentication:** Required (Bearer Token)

**Headers:**

```
Authorization: Bearer <access_token>
```

**Success Response (200):**

```json
{
   "message": "Profile retrieved successfully",
   "data": {
      "student": {
         "_id": "507f1f77bcf86cd799439012",
         "user": {
            "_id": "507f1f77bcf86cd799439011",
            "email": "john@example.com",
            "isActive": true,
            "createdAt": "2024-02-19T10:30:00.000Z"
         },
         "studentId": "STU001",
         "Name": "John Doe",
         "bio": "Passionate software developer",
         "contact": {
            /* ... */
         },
         "academic": {
            /* ... */
         },
         "profile": {
            /* ... */
         }
      }
   }
}
```

**Error Response (404):**

```json
{
   "message": "Student profile not found",
   "error": null
}
```

---

## Database Schema

### User Model (`user-model.js`)

```javascript
{
  _id: ObjectId,
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    select: false  // Excluded from queries by default
  },
  isActive: {
    type: Boolean,
    default: true
  },
  refreshToken: {
    type: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

**Methods:**

- `comparePassword(password)` - Compares input password with hashed password
- `toJSON()` - Excludes password from JSON output

---

### Student Model (`student-model.js`)

```javascript
{
  _id: ObjectId,
  user: {
    type: ObjectId,
    ref: "User",
    required: true,
    unique: true  // One student per user
  },
  studentId: {
    type: String,
    required: true,
    unique: true
  },
  Name: String,
  bio: {
    type: String,
    maxlength: 500
  },
  gender: {
    type: String,
    enum: ["Male", "Female", "Other"]
  },
  dateOfBirth: Date,
  bloodGroup: String,

  contact: {
    collegeEmail: String,
    personalEmail: String,
    phone: String,
    emergencyContact: {
      name: String,
      relation: String,
      phone: String
    },
    address: {
      street: String,
      city: String,
      state: String,
      pincode: String,
      country: String
    }
  },

  academic: {
    course: String,
    department: String,
    year: Number,
    semester: Number,
    section: String,
    rollNumber: String,
    cgpa: {
      type: Number,
      min: 0,
      max: 10
    },
    attendancePercentage: {
      type: Number,
      min: 0,
      max: 100
    }
  },

  profile: {
    skills: [String],
    certifications: [{
      title: String,
      issuer: String,
      year: Number,
      credentials: String
    }],
    projects: [{
      title: String,
      description: String,
      techStack: [String],
      link: String,
      githubLink: String
    }],
    internships: [{
      company: String,
      role: String,
      startDate: Date,
      endDate: Date,
      description: String
    }]
  }
}
```

---

## Middleware & Security

### 1. Authentication Middleware (`auth-middleware.js`)

- Verifies JWT access tokens from Authorization header
- Extracts token from `Bearer <token>` format
- Attaches decoded user data to `req.user`
- Throws `401` error if token is invalid or expired

**Application:** Applied to all student routes

### 2. Validation Middleware (`validation-middleware.js`)

- Processes express-validator validation results
- Returns validation errors in HTTP responses

### 3. Error Handler Middleware (`ErrorHandler-middleware.js`)

- Global error handler for all routes
- Extracts status code from error object
- Returns standardized error responses

### 4. Rate Limiting

- **authLimiter:** 5 requests per 15 minutes on `/register` and `/login`
- Prevents brute-force attacks
- Returns `429` status when limit exceeded

### 5. CORS Configuration

- Allowed origins configurable via `CORS_ORIGIN` env variable
- Allowed methods: GET, POST, PUT, PATCH, DELETE
- Allowed headers: Content-Type, Authorization
- Credentials enabled

---

## Validation Rules

### Authentication Validators

#### Register (`auth-validator.js`)

| Field      | Rules                        |
| ---------- | ---------------------------- |
| `name`     | Required, non-empty          |
| `email`    | Required, valid email format |
| `password` | Required, non-empty          |

#### Login

| Field      | Rules                        |
| ---------- | ---------------------------- |
| `email`    | Required, valid email format |
| `password` | Required, non-empty          |

---

### Student Update Validators

| Field                           | Rules                                              |
| ------------------------------- | -------------------------------------------------- |
| `dateOfBirth`                   | Required                                           |
| `bloodGroup`                    | Required, one of: A+, A-, B+, B-, O+, O-, AB+, AB- |
| `gender`                        | Required, one of: Male, Female, Other              |
| `contact.collegeEmail`          | Required, valid email                              |
| `contact.personalEmail`         | Optional, valid email if provided                  |
| `contact.phone`                 | Optional, valid phone number if provided           |
| `academic.cgpa`                 | Required, number 0-10                              |
| `academic.attendancePercentage` | Optional, number 0-100                             |
| `Name`                          | Optional, string                                   |
| `bio`                           | Optional, max 500 characters                       |

---

## Error Handling

### Custom Error Class (`ApiError.js`)

```javascript
throw new ApiError(statusCode, message, error);
```

### Error Response Format

```json
{
   "message": "Error description",
   "error": null // Additional error details if provided
}
```

### Common HTTP Status Codes

| Code | Scenario                                          |
| ---- | ------------------------------------------------- |
| 200  | Successful GET/UPDATE                             |
| 201  | Successful user registration                      |
| 400  | Validation errors, missing fields                 |
| 401  | Unauthorized (invalid credentials, missing token) |
| 403  | Forbidden (invalid refresh token)                 |
| 404  | Resource not found                                |
| 429  | Rate limit exceeded                               |
| 500  | Server error                                      |

---

## Usage Examples

### 1. Complete Registration & Login Flow

**Step 1: Register**

```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Password@123",
    "studentId": "STU001"
  }'
```

**Step 2: Login**

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Password@123"
  }'
```

**Response:**

```json
{
   "message": "Login successful",
   "data": {
      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   }
}
```

---

### 2. Update Student Profile

```bash
curl -X PUT http://localhost:3000/api/v1/student/CreateProfile \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <access_token>" \
  -d '{
    "Name": "John Doe",
    "gender": "Male",
    "dateOfBirth": "2002-05-15",
    "bloodGroup": "O+",
    "contact": {
      "collegeEmail": "john@college.edu",
      "phone": "+91-9876543210"
    },
    "academic": {
      "cgpa": 8.5,
      "attendancePercentage": 85
    }
  }'
```

---

### 3. Get Student Profile

```bash
curl -X GET http://localhost:3000/api/v1/student/ViewProfile \
  -H "Authorization: Bearer <access_token>"
```

---

### 4. Refresh Access Token

```bash
curl -X POST http://localhost:3000/refresh-token \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "<refresh_token>"
  }'
```

---

## Development

### Running Development Server

```bash
npm run dev
```

Uses `nodemon` for automatic server restart on file changes.

### Code Formatting

```bash
npx prettier --write src/
```

### Common Issues & Solutions

**Issue:** `MONGO_URI not found`

- **Solution:** Create `.env` file and add MONGO_URI

**Issue:** `JWT_SECRET is undefined`

- **Solution:** Add JWT_SECRET to `.env` file

**Issue:** Cannot connect to MongoDB

- **Solution:** Ensure MongoDB is running and connection string is correct

**Issue:** Rate limit exceeded\*\*

- **Solution:** Wait 15 minutes or use a different IP address

---

## Project Highlights

✨ **Professional Architecture:** Well-organized folder structure with separation of concerns

🔐 **Security:** Password hashing, JWT tokens, rate limiting, and input validation

📊 **Scalable Schema:** Comprehensive student profile with academic, contact, and professional data

⚡ **Async Handling:** AsyncHandler wrapper for clean error handling

🔄 **Token Refresh:** Refresh token mechanism for session management

📝 **Validation:** Express-validator for robust input validation

---

## Future Enhancements

- [ ] Email verification for new users
- [ ] Password reset functionality
- [ ] Role-based access control (Admin, Student, Teacher)
- [ ] Search and filtering for student profiles
- [ ] File upload for student documents
- [ ] Activity logging and audit trail
- [ ] Advanced analytics and reporting
- [ ] WebSocket support for real-time updates

---

## Support & Contact

For issues or questions, please create an issue in the repository or contact the author.

**Author:** Vasanth J P

---

**Last Updated:** February 19, 2026
