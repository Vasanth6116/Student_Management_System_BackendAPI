# Architecture & Code Structure

Deep dive into the Student Management System architecture, design patterns, and code organization.

---

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Design Patterns](#design-patterns)
3. [Folder Structure](#folder-structure)
4. [Code Flow](#code-flow)
5. [Database Design](#database-design)
6. [Security Architecture](#security-architecture)
7. [Error Handling Strategy](#error-handling-strategy)
8. [Middleware Pipeline](#middleware-pipeline)

---

## Architecture Overview

### Application Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      CLIENT (Frontend)                          │
│              (Browser, Mobile App, Desktop App)                  │
└────────────────────────┬────────────────────────────────────────┘
                         │ HTTP/HTTPS Requests
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                   CORS Middleware                               │
│              (Cross-Origin Resource Sharing)                     │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                   Express Server (Port 3000)                    │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              Request Processing Pipeline                │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │   │
│  │  │ Body Parser  │─→│ Rate Limiter │─→│ Validation   │  │   │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  │   │
│  │         ↓                 ↓                   ↓         │   │
│  │  ┌──────────────────────────────────────────────────┐  │   │
│  │  │           Authentication (JWT)                   │  │   │
│  │  └──────────────────────────────────────────────────┘  │   │
│  │         ↓                                             │   │
│  │  ┌──────────────────────────────────────────────────┐  │   │
│  │  │   Route Handler (Controller Logic)               │  │   │
│  │  └──────────────────────────────────────────────────┘  │   │
│  └─────────────────────────────────────────────────────────┘   │
└────────┬────────────────────────────────┬─────────────────────┘
         │                                │
         ▼                                ▼
  ┌────────────────┐            ┌────────────────────┐
  │ Mongoose ORM   │            │ Error Handler      │
  │ (Models)       │            │ (Standardized)     │
  └────────┬───────┘            └────────────────────┘
           │
           ▼
  ┌────────────────────────────┐
  │  MongoDB Database          │
  │  (User & Student Schemas)  │
  └────────────────────────────┘
```

### Layered Architecture

```
┌─────────────────────────────────────────────────────────┐
│              Presentation Layer (Routes)                │
│  ├─ auth-route.js      (Auth endpoints)                │
│  └─ student-route.js   (Student endpoints)             │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│             Business Logic Layer (Controllers)           │
│  ├─ auth-controller.js       (Register, Login)         │
│  ├─ student-controller.js    (Profile operations)      │
│  └─ refreshToken-controller  (Token refresh)           │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│            Data Access Layer (Models)                   │
│  ├─ user-model.js       (User schema & methods)        │
│  └─ student-model.js    (Student schema)               │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│         Data Persistence Layer (MongoDB)                │
│  ├─ Users Collection                                    │
│  └─ Students Collection                                 │
└─────────────────────────────────────────────────────────┘
```

---

## Design Patterns

### 1. MVC (Model-View-Controller)

**Model:** Database schemas

- `user-model.js` - User data structure
- `student-model.js` - Student data structure

**View:** API responses

- Standardized JSON responses via `ApiResponse.js`

**Controller:** Business logic

- `auth-controller.js` - Authentication logic
- `student-controller.js` - Profile operations

### 2. Middleware Pattern

Chain of responsibility pattern for request processing:

```
Request → CORS → Body Parser → Rate Limiter → Validation →
Auth Check → Controller → Response → Error Handler
```

### 3. Repository/DAO Pattern

Models act as repositories:

```javascript
// student-model.js - Repository for student data
const student = await Student.findOne({ user: userId });
student[key] = req.body[key];
await student.save();
```

### 4. Error Handling Pattern

Custom error class for consistent error handling:

```javascript
throw new ApiError(statusCode, message, error);
```

### 5. Async/Await Wrapper Pattern

AsyncHandler wraps async functions to catch errors:

```javascript
const asyncHandler = (fn) => (req, res, next) => {
   Promise.resolve(fn(req, res, next)).catch(next);
};
```

### 6. Dependency Injection

While not explicit, utilities are imported and injected:

```javascript
import asyncHandler from "../utils/AsyncHandler.js";
import { SendResponse } from "../utils/ApiResponse.js";
```

---

## Folder Structure

### `src/`

#### `app.js`

**Purpose:** Express application configuration
**Responsibilities:**

- Create Express app instance
- Configure middleware (CORS, body parsing)
- Define base routes
- Export app for use in index.js

**Key Code:**

```javascript
app.use(express.json({ limit: "16kb" }));
app.use(cors({ origin: ..., credentials: true }));
app.use("/api/v1/auth", registerRouter);
app.use("/api/v1/student", studentRouter);
```

#### `index.js`

**Purpose:** Server entry point
**Responsibilities:**

- Load environment variables
- Connect to MongoDB
- Start HTTP server
- Handle connection errors

**Key Code:**

```javascript
connectDb()
   .then(() => {
      app.listen(port, () => {
         console.log(`Server running on port ${port}`);
      });
   })
   .catch((err) => {
      console.error("Connection error", err);
      process.exit(1);
   });
```

#### `controllers/`

**auth-controller.js**

- `register()` - User registration logic
   - Validates input
   - Checks duplicate email
   - Hashes password via Mongoose hook
   - Creates User and Student records
- `login()` - User authentication
   - Finds user by email
   - Compares passwords
   - Generates access and refresh tokens
   - Returns tokens in response

**student-controller.js**

- `updateStudentProfile()` - Profile update
   - Extracts user ID from JWT
   - Finds student by user ID
   - Updates whitelisted fields
   - Saves to database
- `getStudentProfile()` - Profile retrieval
   - Extracts user ID from JWT
   - Populates user details
   - Returns complete profile

**refreshToken-controller.js**

- `refreshAccessToken()` - Token renewal
   - Validates refresh token
   - Verifies token signature
   - Generates new access token
   - Returns new token

#### `routes/`

**auth-route.js**

```
POST /register  → RegisterValidator → validate → register
POST /login     → LoginValidator → validate → login
```

- Rate limiting applied
- Validation before controller

**student-route.js**

```
PUT  /CreateProfile → verifyJWT → StudentValidator → validate → update
GET  /ViewProfile   → verifyJWT → getStudentProfile
```

- JWT verification on all endpoints
- Protected routes

#### `model/`

**user-model.js**

- Mongoose schema for User collection
- Password hashing via `pre("save")` middleware
- Password comparison method
- Custom `toJSON()` to exclude passwords

**student-model.js**

- Mongoose schema for Student collection
- Comprehensive sub-schemas for nested data
- Relationships with User model via `ref`
- CGPA and attendance validation

#### `middlewares/`

**auth-middleware.js** (verifyJWT)

```javascript
1. Extract Bearer token from Authorization header
2. Verify token signature using JWT_SECRET
3. Decode token to get user info
4. Attach user to req.user
5. Call next() to proceed
```

**validation-middleware.js**

- Checks validation results from express-validator
- Returns formatted error response if validation fails
- Proceeds to controller if validation passes

**ErrorHandler-middleware.js**

- Global error handler (must be last middleware)
- Extracts statusCode from error object
- Returns standardized error response
- Catches all thrown errors

#### `validators/`

**auth-validator.js**

- Uses express-validator `body()` method
- Validates name, email, password for registration
- Validates email, password for login
- Trims whitespace

**student-validator.js**

- Validates required fields (bloodGroup, CGPA, etc.)
- Validates enums (gender, blood group)
- Range validation (0-10 for CGPA, 0-100 for attendance)
- Email format validation
- Optional field handling

#### `utils/`

**ApiError.js**

- Custom error class extending Error
- Stores statusCode, message, and error details
- Used throughout app for consistent error throwing

**ApiResponse.js**

- Standardizes response format
- Takes response object, status code, message, data
- Returns JSON with consistent structure

**AsyncHandler.js**

- HOF (Higher Order Function) wrapper
- Wraps async controller functions
- Catches promise rejections
- Passes errors to error middleware

**tokenGenerator.js**

- Generates access tokens (1 hour default)
- Generates refresh tokens (7 days)
- Uses JWT_SECRET and JWT_REFRESH_SECRET
- Includes user id and email in payload

**rateLimitor.js**

- Configures express-rate-limit
- 5 requests per 15 minutes window
- Applied to auth endpoints

#### `db/`

**connect.js**

- Mongoose connection to MongoDB
- Uses MONGO_URI from environment
- Handles connection errors
- Logs success/failure

---

## Code Flow

### Registration Flow

```
1. POST /api/v1/auth/register
   ├─ Body Parser: Parse JSON body
   ├─ CORS: Check origin
   ├─ Rate Limiter: Check 5 requests/15 min
   ├─ RegisterValidator: Validate input
   │  ├─ name: required, non-empty
   │  ├─ email: required, valid email
   │  └─ password: required, non-empty
   ├─ ValidationMiddleware: Check validation results
   ├─ register() Controller
   │  ├─ Extract: name, email, password, studentId
   │  ├─ Validate: All fields required
   │  ├─ Check: Email doesn't already exist
   │  ├─ Create: User
   │  │  └─ Mongoose Hook: Hash password (bcrypt)
   │  ├─ Create: Student profile
   │  └─ Return: User data (password excluded)
   └─ Response: 201 Created, user object
```

### Login Flow

```
1. POST /api/v1/auth/login
   ├─ Rate Limiter: Check limit
   ├─ LoginValidator: Validate email & password
   ├─ ValidationMiddleware: Check results
   ├─ login() Controller
   │  ├─ Extract: email, password
   │  ├─ Find: User by email (select password)
   │  ├─ Compare: Input password with stored hash
   │  ├─ Generate: Access token (exp: 1h)
   │  ├─ Generate: Refresh token (exp: 7d)
   │  ├─ Store: Refresh token in database
   │  └─ Return: Both tokens
   └─ Response: 200 OK, {token, refreshToken}
```

### Profile Update Flow

```
1. PUT /api/v1/student/CreateProfile
   ├─ Extract Bearer: Token from Auth header
   ├─ verifyJWT: Verify token signature
   │  ├─ Decode: Get user ID from token
   │  └─ Attach: req.user = decoded payload
   ├─ StudentValidator: Validate input fields
   ├─ ValidationMiddleware: Check validation
   ├─ updateStudentProfile() Controller
   │  ├─ Get: User ID from req.user
   │  ├─ Find: Student by user ID
   │  ├─ Validate: Student exists
   │  ├─ Whitelist: Allowed fields to update
   │  ├─ Update: Each field if present
   │  ├─ Save: To database
   │  └─ Return: Updated profile
   └─ Response: 200 OK, updated student object
```

### Get Profile Flow

```
1. GET /api/v1/student/ViewProfile
   ├─ verifyJWT: Check & decode token
   ├─ getStudentProfile() Controller
   │  ├─ Get: User ID from req.user
   │  ├─ Find: Student by user ID
   │  ├─ Populate: User details (exclude password)
   │  └─ Return: Complete profile with user info
   └─ Response: 200 OK, student with user details
```

---

## Database Design

### Entity Relationship Diagram

```
┌──────────────────────┐
│      User            │
├──────────────────────┤
│ _id (PK)             │
│ email (UNIQUE)       │◄────┐
│ password             │     │ ref
│ isActive             │     │
│ refreshToken         │     │
│ createdAt            │     │
│ updatedAt            │     │
└──────────────────────┘     │
                             │
                             │
┌──────────────────────┐     │
│    Student           │     │
├──────────────────────┤     │
│ _id (PK)             │     │
│ user (FK, UNIQUE)    ├─────┘
│ studentId (UNIQUE)   │
│ Name                 │
│ bio                  │
│ gender               │
│ dateOfBirth          │
│ bloodGroup           │
│ contact {            │
│   collegeEmail       │
│   personalEmail      │
│   phone              │
│   emergencyContact   │
│   address            │
│ }                    │
│ academic {           │
│   course             │
│   department         │
│   year               │
│   semester           │
│   section            │
│   rollNumber         │
│   cgpa               │
│   attendance         │
│ }                    │
│ profile {            │
│   skills[]           │
│   certifications[]   │
│   projects[]         │
│   internships[]      │
│ }                    │
└──────────────────────┘
```

### Indexing Strategy

```javascript
// User Model Indexes (Automatic)
_id: Primary Key Index
email: Unique Index (for fast lookups)

// Student Model Indexes (Automatic)
_id: Primary Key Index
user: Unique Index (one student per user)
studentId: Unique Index (unique identifier)
```

### Data Relationships

- **1-to-1 Relationship:** User ↔ Student
   - Each user has exactly one student profile
   - Each student profile belongs to exactly one user
   - Implemented via `ref` and `unique: true`

---

## Security Architecture

### Authentication Strategy

#### JWT Token Structure

```
Header: { alg: "HS256", typ: "JWT" }
Payload: {
  id: "user_id",
  email: "user@example.com",
  expiresIn: "1h"
}
Signature: HMAC256(secret, header + payload)
```

#### Token Types

```
Access Token:
├─ Expiry: 1 hour (short-lived)
├─ Used for: API request authorization
└─ Secret: JWT_SECRET

Refresh Token:
├─ Expiry: 7 days (long-lived)
├─ Used for: Obtaining new access token
└─ Secret: JWT_REFRESH_SECRET
```

### Password Security

```
User Input Password
         ↓
Mongoose Schema pre("save") Hook
         ↓
bcrypt.hash(password, 10)
  └─ Generate random salt (rounds: 10)
  └─ Hash password with salt
         ↓
Store Hashed Password in Database
         ↓
(Never store plain text)
```

**Login Verification:**

```
User Input Password
         ↓
bcrypt.compare(inputPassword, storedHash)
         ↓
Returns: true/false
```

### Rate Limiting

```
Client Request
     ↓
Check: IP Address in rate limiter
  ├─ New IP: Add to tracking
  ├─ Existing: Increment counter
     ↓
Within Window (15 minutes)?
  ├─ No: Reset counter
  └─ Yes: Continue
     ↓
Requests < Limit (5)?
  ├─ Yes: Allow request
  └─ No: Return 429 (Too Many Requests)
```

### CORS Security

```
Client Origin Check
     ↓
Origin in CORS_ORIGIN whitelist?
  ├─ Yes: Add CORS headers
  └─ No: Reject request
     ↓
Allowed Methods: GET, POST, PUT, PATCH, DELETE
Allowed Headers: Content-Type, Authorization
```

---

## Error Handling Strategy

### Error Hierarchy

```
Error Thrown
     ↓
Try-Catch Block (if sync) or
Promise.catch (if async)
     ↓
AsyncHandler catches and forwards to next()
     ↓
Error Middleware processes
     ↓
Extract: statusCode, message, error details
     ↓
Format: Standardized JSON response
     ↓
Send: HTTP response
```

### Error Types

**Validation Errors (400)**

```javascript
throw new ApiError(400, "Validation failed", errors);
```

**Authentication Errors (401)**

```javascript
throw new ApiError(401, "Invalid credentials");
throw new ApiError(401, "Token invalid or expired");
```

**Authorization Errors (403)**

```javascript
throw new ApiError(403, "Invalid refresh token");
```

**Not Found Errors (404)**

```javascript
throw new ApiError(404, "Student profile not found");
```

**Server Errors (500)**

```javascript
throw new ApiError(500, "Internal server error");
```

### Error Response Format

```json
{
   "statusCode": 400,
   "message": "Validation failed",
   "error": [
      {
         "field": "email",
         "message": "Invalid email format"
      }
   ]
}
```

---

## Middleware Pipeline

### Request Processing Order

```
1. CORS Middleware
   ├─ Check origin
   ├─ Set response headers
   └─ Handle preflight requests

2. Body Parser Middleware
   ├─ Parse application/json
   ├─ Parse application/x-www-form-urlencoded
   └─ Limit: 16kb per request

3. Rate Limiter Middleware (on auth routes only)
   ├─ Track requests per IP
   └─ Limit: 5/15 minutes

4. Express Validator (route-specific)
   ├─ Validate request fields
   └─ Store results for validation middleware

5. Validation Middleware (route-specific)
   ├─ Check validation results
   └─ Return errors if validation failed

6. JWT Verification Middleware (on protected routes)
   ├─ Extract token from Authorization header
   ├─ Verify token signature
   ├─ Decode and attach user to request
   └─ Proceed if token valid

7. Controller Handler
   ├─ Execute business logic
   ├─ Access request data and user info
   └─ Send response or throw error

8. Error Handler Middleware
   ├─ Catch all errors
   ├─ Format error response
   └─ Send error response
```

### Middleware Application

```javascript
// Global Middleware (all routes)
app.use(express.json());
app.use(cors());

// Route-specific Middleware
app.use("/api/v1/auth", authRouter);
// Inside authRouter:
// - Rate limiter
// - Express validators
// - Validation middleware
// - Controller

app.use("/api/v1/student", studentRouter);
// Inside studentRouter:
// - JWT verification
// - Express validators
// - Validation middleware
// - Controller

// Error Handler (must be last)
app.use(errorHandler);
```

---

## Performance Considerations

### Database Optimization

- Indexes on `_id`, `email`, `user`, `studentId`
- Connection pooling for MongoDB
- Single query for student retrieval via populate

### Response Optimization

- Password excluded from User responses
- Selective field inclusion with select()
- Limited response payload size

### Request Handling

- 16KB limit on request body
- Early validation to reject bad requests
- Rate limiting to prevent abuse

### Caching Opportunities (Future)

- Cache user profiles in Redis
- Cache JWT token blacklist
- Cache static student data

---

## Scalability Considerations

### Current Limitations

- Single MongoDB instance
- No database replication
- No caching layer
- Linear scalability with database size

### Improvements for Scale

1. **Database:**
   - MongoDB sharding
   - Read replicas
   - Connection pooling optimization

2. **Caching:**
   - Redis for session storage
   - Token blacklist caching
   - Profile data caching

3. **Services:**
   - Separate auth service
   - Microservices architecture
   - Message queues for async operations

4. **Infrastructure:**
   - Load balancing
   - Horizontal scaling
   - CDN for static assets

---

**Last Updated:** February 19, 2024
