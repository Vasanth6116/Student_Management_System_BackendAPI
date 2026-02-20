# API Reference

Complete API endpoint documentation for Student Management System.

**Base URL:** `http://localhost:3000/api/v1`

---

## Quick Reference

### Authentication Endpoints

| Method | Endpoint         | Auth | Rate Limit | Purpose              |
| ------ | ---------------- | ---- | ---------- | -------------------- |
| POST   | `/auth/register` | No   | 5/15min    | Register new user    |
| POST   | `/auth/login`    | No   | 5/15min    | Login user           |
| POST   | `/refresh-token` | No   | No         | Refresh access token |

### Student Endpoints

| Method | Endpoint                 | Auth | Purpose                       |
| ------ | ------------------------ | ---- | ----------------------------- |
| PUT    | `/student/CreateProfile` | Yes  | Create/update student profile |
| GET    | `/student/ViewProfile`   | Yes  | Get student profile           |

---

## Authentication Endpoints

### 1. Register New User

```http
POST /auth/register HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "studentId": "STU001"
}
```

**Response: 201 Created**

```json
{
   "message": "User registered successfully",
   "data": {
      "user": {
         "_id": "607f1f77bcf86cd799439011",
         "email": "john@example.com",
         "isActive": true,
         "createdAt": "2024-02-19T10:30:00.000Z",
         "updatedAt": "2024-02-19T10:30:00.000Z"
      }
   }
}
```

**Response: 400 Bad Request**

```json
{
   "message": "Email already exists",
   "error": null
}
```

**Validation Errors:**

```json
{
   "message": "Validation error",
   "error": [
      {
         "field": "email",
         "message": "enter a valid email"
      }
   ]
}
```

---

### 2. Login

```http
POST /auth/login HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response: 200 OK**

```json
{
   "message": "Login successful",
   "data": {
      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjYwN2YxZjc3YmNmODZjZDc5OTQzOTAxMSIsImVtYWlsIjoiam9obkBlY3htYXBsZS5jb20iLCJleHAiOjE3MDc5NjEwMDB9.xyz",
      "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjYwN2YxZjc3YmNmODZjZDc5OTQzOTAxMSIsImVtYWlsIjoiam9obkBlY3htYXBsZS5jb20iLCJleHAiOjE3MDg1NjEwMDB9.abc"
   }
}
```

**Response: 401 Unauthorized**

```json
{
   "message": "Invalid email or password",
   "error": null
}
```

---

### 3. Refresh Access Token

```http
POST /refresh-token HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response: 200 OK**

```json
{
   "message": "Access token refreshed",
   "data": {
      "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjYwN2YxZjc3YmNmODZjZDc5OTQzOTAxMSIsImVtYWlsIjoiam9obkBlY3htYXBsZS5jb20iLCJleHAiOjE3MDc5NjEwMDB9.xyz"
   }
}
```

**Response: 401 Unauthorized**

```json
{
   "message": "Refresh token required",
   "error": null
}
```

---

## Student Endpoints

### 1. Create/Update Student Profile

```http
PUT /student/CreateProfile HTTP/1.1
Host: localhost:3000
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "Name": "John Doe",
  "bio": "Passionate software developer with 2 years experience",
  "gender": "Male",
  "dateOfBirth": "2002-05-15",
  "bloodGroup": "O+",
  "contact": {
    "collegeEmail": "john.doe@college.edu",
    "personalEmail": "john@personal.com",
    "phone": "+91-9876543210",
    "emergencyContact": {
      "name": "Jane Doe",
      "relation": "Sister",
      "phone": "+91-9876543211"
    },
    "address": {
      "street": "123 Main Street",
      "city": "Bangalore",
      "state": "Karnataka",
      "pincode": "560001",
      "country": "India"
    }
  },
  "academic": {
    "course": "B.Tech",
    "department": "Computer Science and Engineering",
    "year": 3,
    "semester": 5,
    "section": "A",
    "rollNumber": "CS001",
    "cgpa": 8.5,
    "attendancePercentage": 85
  },
  "profile": {
    "skills": [
      "JavaScript",
      "React",
      "Node.js",
      "MongoDB",
      "AWS",
      "Docker"
    ],
    "certifications": [
      {
        "title": "AWS Certified Cloud Practitioner",
        "issuer": "Amazon Web Services",
        "year": 2024,
        "credentials": "https://aws.amazon.com/verification/..."
      },
      {
        "title": "JavaScript Web Development",
        "issuer": "Udemy",
        "year": 2023,
        "credentials": "https://udemy.com/..."
      }
    ],
    "projects": [
      {
        "title": "Student Management System",
        "description": "A full-stack web application for managing student records with real-time updates",
        "techStack": ["Node.js", "Express", "MongoDB", "React", "JWT"],
        "link": "https://student-mgmt.example.com",
        "githubLink": "https://github.com/user/student-management"
      },
      {
        "title": "E-Commerce Platform",
        "description": "Complete e-commerce solution with payment integration",
        "techStack": ["MERN Stack", "Stripe", "MongoDB"],
        "link": "https://ecommerce.example.com",
        "githubLink": "https://github.com/user/ecommerce"
      }
    ],
    "internships": [
      {
        "company": "Tech Company XYZ",
        "role": "Full Stack Developer Intern",
        "startDate": "2024-01-01",
        "endDate": "2024-03-31",
        "description": "Developed REST APIs and frontend components for internal tools"
      },
      {
        "company": "StartUp ABC",
        "role": "Backend Developer Intern",
        "startDate": "2023-06-01",
        "endDate": "2023-08-31",
        "description": "Built microservices and optimized database queries"
      }
    ]
  }
}
```

**Response: 200 OK**

```json
{
  "message": "Profile updated successfully",
  "data": {
    "student": {
      "_id": "607f1f77bcf86cd799439012",
      "user": "607f1f77bcf86cd799439011",
      "studentId": "STU001",
      "Name": "John Doe",
      "bio": "Passionate software developer with 2 years experience",
      "gender": "Male",
      "dateOfBirth": "2002-05-15T00:00:00.000Z",
      "bloodGroup": "O+",
      "contact": {
        "collegeEmail": "john.doe@college.edu",
        "personalEmail": "john@personal.com",
        "phone": "+91-9876543210",
        "emergencyContact": {
          "name": "Jane Doe",
          "relation": "Sister",
          "phone": "+91-9876543211"
        },
        "address": {
          "street": "123 Main Street",
          "city": "Bangalore",
          "state": "Karnataka",
          "pincode": "560001",
          "country": "India"
        }
      },
      "academic": {
        "course": "B.Tech",
        "department": "Computer Science and Engineering",
        "year": 3,
        "semester": 5,
        "section": "A",
        "rollNumber": "CS001",
        "cgpa": 8.5,
        "attendancePercentage": 85
      },
      "profile": {
        "skills": ["JavaScript", "React", "Node.js", "MongoDB", "AWS", "Docker"],
        "certifications": [
          {
            "title": "AWS Certified Cloud Practitioner",
            "issuer": "Amazon Web Services",
            "year": 2024,
            "credentials": "https://aws.amazon.com/verification/..."
          }
        ],
        "projects": [...],
        "internships": [...]
      }
    }
  }
}
```

**Response: 400 Bad Request (Validation Error)**

```json
{
   "message": "Validation error",
   "error": [
      {
         "field": "bloodGroup",
         "message": "Invalid blood group"
      },
      {
         "field": "academic.cgpa",
         "message": "CGPA must be between 0 and 10"
      }
   ]
}
```

**Response: 401 Unauthorized**

```json
{
   "message": "Not authorized",
   "error": null
}
```

**Response: 404 Not Found**

```json
{
   "message": "Student profile not found",
   "error": null
}
```

---

### 2. Get Student Profile

```http
GET /student/ViewProfile HTTP/1.1
Host: localhost:3000
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response: 200 OK**

```json
{
  "message": "Profile retrieved successfully",
  "data": {
    "student": {
      "_id": "607f1f77bcf86cd799439012",
      "user": {
        "_id": "607f1f77bcf86cd799439011",
        "email": "john@example.com",
        "isActive": true,
        "createdAt": "2024-02-19T10:30:00.000Z",
        "updatedAt": "2024-02-19T10:30:00.000Z"
      },
      "studentId": "STU001",
      "Name": "John Doe",
      "bio": "Passionate software developer",
      "gender": "Male",
      "dateOfBirth": "2002-05-15T00:00:00.000Z",
      "bloodGroup": "O+",
      "contact": {
        "collegeEmail": "john.doe@college.edu",
        "personalEmail": "john@personal.com",
        "phone": "+91-9876543210",
        "emergencyContact": {
          "name": "Jane Doe",
          "relation": "Sister",
          "phone": "+91-9876543211"
        },
        "address": {
          "street": "123 Main Street",
          "city": "Bangalore",
          "state": "Karnataka",
          "pincode": "560001",
          "country": "India"
        }
      },
      "academic": {
        "course": "B.Tech",
        "department": "Computer Science and Engineering",
        "year": 3,
        "semester": 5,
        "section": "A",
        "rollNumber": "CS001",
        "cgpa": 8.5,
        "attendancePercentage": 85
      },
      "profile": {
        "skills": ["JavaScript", "React", "Node.js", "MongoDB"],
        "certifications": [...],
        "projects": [...],
        "internships": [...]
      }
    }
  }
}
```

**Response: 401 Unauthorized**

```json
{
   "message": "Token invalid or expired",
   "error": null
}
```

---

## Error Codes

### HTTP Status Codes

| Code | Status            | Description                           |
| ---- | ----------------- | ------------------------------------- |
| 200  | OK                | Request successful                    |
| 201  | Created           | Resource created successfully         |
| 400  | Bad Request       | Validation errors or missing fields   |
| 401  | Unauthorized      | Invalid credentials or missing token  |
| 403  | Forbidden         | Access denied (invalid refresh token) |
| 404  | Not Found         | Resource not found                    |
| 429  | Too Many Requests | Rate limit exceeded                   |
| 500  | Server Error      | Internal server error                 |

---

## Request/Response Headers

### Request Headers

```
Content-Type: application/json
Authorization: Bearer <access_token>  // Required for protected endpoints
```

### Response Headers

```
Content-Type: application/json
X-RateLimit-Limit: 5
X-RateLimit-Remaining: 3
X-RateLimit-Reset: 1645251600
```

---

## Authentication

### Bearer Token Format

```
Authorization: Bearer <jwt_access_token>
```

### Token Structure

```
Header.Payload.Signature

Header: { alg: "HS256", typ: "JWT" }
Payload: { id: "user_id", email: "user@example.com", exp: 1234567890 }
```

### Token Expiry

- **Access Token:** 1 hour (default)
- **Refresh Token:** 7 days

---

## Rate Limiting

### Auth Endpoints

- **Limit:** 5 requests
- **Window:** 15 minutes
- **Status Code:** 429 (Too Many Requests)

### Response Headers

```
X-RateLimit-Limit: 5
X-RateLimit-Remaining: 2
X-RateLimit-Reset: 1645251600
```

---

## Validation Rules Reference

### Auth Endpoints

**Register Validator:**

- `name`: Required, non-empty string
- `email`: Required, valid email format
- `password`: Required, non-empty string

**Login Validator:**

- `email`: Required, valid email format
- `password`: Required, non-empty string

### Student Update

**Required Fields:**

- `dateOfBirth`: ISO 8601 date format
- `bloodGroup`: One of [A+, A-, B+, B-, O+, O-, AB+, AB-]
- `gender`: One of [Male, Female, Other]
- `contact.collegeEmail`: Valid email
- `academic.cgpa`: Number between 0-10

**Optional Fields:**

- `Name`: String
- `bio`: String (max 500 characters)
- `contact.personalEmail`: Valid email if provided
- `contact.phone`: Valid phone number if provided
- `academic.attendancePercentage`: Number 0-100 if provided

---

## Examples in Different Languages

### JavaScript/Fetch

```javascript
// Login
const response = await fetch("http://localhost:3000/api/v1/auth/login", {
   method: "POST",
   headers: { "Content-Type": "application/json" },
   body: JSON.stringify({
      email: "john@example.com",
      password: "Password123",
   }),
});

const { data } = await response.json();
const token = data.token;

// Get Profile
const profileRes = await fetch(
   "http://localhost:3000/api/v1/student/ViewProfile",
   {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
   },
);
```

### Python/Requests

```python
import requests

# Login
response = requests.post(
    'http://localhost:3000/api/v1/auth/login',
    json={'email': 'john@example.com', 'password': 'Password123'}
)
token = response.json()['data']['token']

# Get Profile
headers = {'Authorization': f'Bearer {token}'}
profile = requests.get(
    'http://localhost:3000/api/v1/student/ViewProfile',
    headers=headers
)
```

### cURL

```bash
# Login
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"Password123"}'

# Get Profile (using token from login response)
curl -X GET http://localhost:3000/api/v1/student/ViewProfile \
  -H "Authorization: Bearer <access_token>"
```

### Postman Collection Variables

```json
{
   "baseUrl": "http://localhost:3000/api/v1",
   "accessToken": "your_token_here",
   "refreshToken": "your_refresh_token_here"
}
```

---

## Version History

| Version | Date       | Changes         |
| ------- | ---------- | --------------- |
| 1.0.0   | 2024-02-19 | Initial release |

---

**Last Updated:** February 19, 2024
