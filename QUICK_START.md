# Quick Start & Cheatsheet

Fast reference guide for common tasks and commands.

---

## Quick Start (5 Minutes)

### 1. Install & Setup
```bash
# Navigate to project
cd StudentManagement

# Install dependencies
npm install

# Create .env file
echo PORT=3000 > .env
echo MONGO_URI=mongodb://localhost:27017/student-management >> .env
echo JWT_SECRET=your_secret_key_32chars_or_more >> .env
echo JWT_REFRESH_SECRET=your_refresh_secret_key_32chars >> .env
```

### 2. Start Server
```bash
# Development mode
npm run dev

# You should see:
# mongo db connected successfully
# app listening at port http://localhost:3000
```

### 3. Test Endpoint
```bash
curl http://localhost:3000/route
# Response: "welcome to router"
```

✅ **You're ready to use the API!**

---

## Common API Commands

### Register New User
```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Password123",
    "studentId": "STU001"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Password123"
  }'
```

**Save the token from response!**

### Get Profile (Replace TOKEN with actual token)
```bash
curl -X GET http://localhost:3000/api/v1/student/ViewProfile \
  -H "Authorization: Bearer TOKEN"
```

### Update Profile
```bash
curl -X PUT http://localhost:3000/api/v1/student/CreateProfile \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "gender": "Male",
    "dateOfBirth": "2002-05-15",
    "bloodGroup": "O+",
    "contact": {
      "collegeEmail": "john@college.edu"
    },
    "academic": {
      "cgpa": 8.0
    }
  }'
```

---

## Environment Variables Cheatsheet

```env
# Server
PORT=3000

# Database - Local
MONGO_URI=mongodb://localhost:27017/student-management

# Database - Cloud (Atlas)
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/student-management

# JWT
JWT_SECRET=abc123defghijklmnopqrstuvwxyz#@!
JWT_EXPIRY=1h
JWT_REFRESH_SECRET=xyz789abcdefghijklmnopqrstuvw#@!
JWT_REFRESH_EXPIRY=7d

# CORS (comma-separated)
CORS_ORIGIN=http://localhost:3000,http://localhost:5173
```

**Generate secure keys:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## Project Scripts

```bash
# Development (auto-reload)
npm run dev

# Production
npm start

# Install dependencies
npm install

# Check for outdated packages
npm outdated

# Update packages
npm update

# Audit security vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix
```

---

## Validation Rules Quick Reference

### Register/Login
| Field | Required | Rules |
|-------|----------|-------|
| name | Yes | Non-empty string |
| email | Yes | Valid email format |
| password | Yes | Non-empty string |

### Update Profile
| Field | Required | Rules |
|-------|----------|-------|
| dateOfBirth | Yes | ISO 8601 format |
| bloodGroup | Yes | A+/A-/B+/B-/O+/O-/AB+/AB- |
| gender | Yes | Male/Female/Other |
| academic.cgpa | Yes | 0-10 |
| contact.collegeEmail | Yes | Valid email |
| contact.phone | No | Valid phone format |
| academic.attendancePercentage | No | 0-100 |

---

## HTTP Status Codes

| Code | Status | When |
|------|--------|------|
| 200 | OK | Successful GET/PUT |
| 201 | Created | User registered |
| 400 | Bad Request | Validation failed |
| 401 | Unauthorized | Invalid token/credentials |
| 403 | Forbidden | Invalid refresh token |
| 404 | Not Found | Resource not found |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Server Error | Internal server error |

---

## Troubleshooting Quick Fixes

**MongoDB not connecting?**
```bash
# Check if running (Windows)
Get-Process mongod

# Start MongoDB (Windows)
net start MongoDB

# Start MongoDB (macOS)
brew services start mongodb-community
```

**Port 3000 already in use?**
```bash
# Change port in .env
PORT=3001

# Or kill process on 3000 (Windows)
Get-NetTCPConnection -LocalPort 3000 | Stop-Process -Force
```

**JWT_SECRET error?**
```bash
# Create or update .env with secrets
echo JWT_SECRET=your_secret >> .env
echo JWT_REFRESH_SECRET=your_refresh_secret >> .env

# Restart server
```

**Validation errors?**
```bash
# Check blood group is valid: A+, A-, B+, B-, O+, O-, AB+, AB-
# Check CGPA is 0-10
# Check email format is valid
# Check phone number format
```

---

## File Structure Summary

```
StudentManagement/
├── src/
│   ├── app.js                    ← Express config
│   ├── index.js                  ← Server start
│   ├── controllers/              ← Business logic
│   ├── routes/                   ← API endpoints
│   ├── model/                    ← Database schemas
│   ├── middlewares/              ← Middleware functions
│   ├── validators/               ← Input validation
│   ├── utils/                    ← Helper functions
│   └── db/                       ← Database connection
├── .env                          ← Environment variables
├── package.json                  ← Dependencies
├── README.md                     ← Main documentation
├── API_REFERENCE.md              ← API details
├── SETUP_GUIDE.md                ← Installation guide
├── ARCHITECTURE.md               ← Design & structure
└── QUICK_START.md               ← This file
```

---

## API Endpoints Summary

### Authentication
```
POST   /api/v1/auth/register     Register new user
POST   /api/v1/auth/login        Login user
POST   /refresh-token            Refresh access token
```

### Student Profile (Protected)
```
PUT    /api/v1/student/CreateProfile   Update profile
GET    /api/v1/student/ViewProfile     Get profile
```

---

## Development Tips

### Using Postman
1. Create new request
2. Set method (POST, GET, etc.)
3. Enter URL: `http://localhost:3000/api/v1/...`
4. Click "Body" → "raw" → "JSON"
5. Paste JSON data
6. Click "Send"
7. View response

### Using VS Code REST Client
Install "REST Client" extension, create `test.http`:

```http
### Register
POST http://localhost:3000/api/v1/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "studentId": "STU001"
}

### Login
POST http://localhost:3000/api/v1/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "Password123"
}

### Get Profile
GET http://localhost:3000/api/v1/student/ViewProfile
Authorization: Bearer YOUR_TOKEN_HERE
```

Click "Send Request" above each request.

### Debugging Tips

**Enable verbose logging:**
```javascript
// Add to index.js
console.log("Environment loaded:", {
  PORT: process.env.PORT,
  MONGO_URI: process.env.MONGO_URI ? "✓" : "✗",
  JWT_SECRET: process.env.JWT_SECRET ? "✓" : "✗"
});
```

**Check MongoDB connection:**
```bash
mongosh  # or mongo

# In MongoDB shell
show databases
db.version()
use student-management
db.users.find()
exit
```

**View request details:**
```javascript
// Add to controller
console.log("Request headers:", req.headers);
console.log("User from JWT:", req.user);
console.log("Request body:", req.body);
```

---

## Common Workflows

### Complete User Journey

**1. User Registration**
```bash
# User signs up
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@ex.com","password":"Pass123","studentId":"STU001"}'

# Response: User created
```

**2. User Login**
```bash
# User logs in
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@ex.com","password":"Pass123"}'

# Response: { token: "...", refreshToken: "..." }
# Save token!
```

**3. Create Profile**
```bash
# User creates profile
curl -X PUT http://localhost:3000/api/v1/student/CreateProfile \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"gender":"Male","bloodGroup":"O+","dateOfBirth":"2002-01-01",...}'

# Response: Updated profile
```

**4. View Profile**
```bash
# User views profile
curl -X GET http://localhost:3000/api/v1/student/ViewProfile \
  -H "Authorization: Bearer TOKEN"

# Response: Complete student profile
```

---

## Performance Optimization Checklist

- [ ] MongoDB indexes created (automatic)
- [ ] Response compression enabled (add gzip)
- [ ] Connection pooling configured
- [ ] Rate limiting active on auth endpoints
- [ ] CORS restricted to specific origins
- [ ] Sensitive data excluded from responses
- [ ] Error messages don't leak system info

---

## Security Checklist

- [ ] `.env` created with strong secrets
- [ ] `.env` added to `.gitignore`
- [ ] Passwords hashed with bcrypt
- [ ] JWT tokens signed with strong secret
- [ ] Rate limiting on auth routes
- [ ] CORS origins specified (not *)
- [ ] Input validated on all endpoints
- [ ] SQL injection impossible (using MongoDB)
- [ ] XSS protected (no eval, proper escaping)
- [ ] HTTPS recommended for production

---

## Deployment Quick Guide

### Deploy to Heroku

```bash
# Install Heroku CLI and login
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set JWT_SECRET=your_secret
heroku config:set MONGO_URI=your_mongo_uri

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### Deploy to Vercel

```bash
# Not recommended for Node.js backend
# Use Railway, Render, or traditional hosting
```

### Deploy to Railway

```bash
# Sign up at railway.app
# Connect GitHub repo
# Add MongoDB plugin
# Deploy automatically on push
```

---

## Useful Resources

- **Express.js:** https://expressjs.com
- **MongoDB:** https://docs.mongodb.com
- **Mongoose:** https://mongoosejs.com
- **JWT:** https://jwt.io
- **bcrypt:** https://www.npmjs.com/package/bcrypt
- **Postman:** https://www.postman.com

---

## FAQ

**Q: How do I reset the database?**
```bash
# In MongoDB shell
use student-management
db.dropDatabase()
```

**Q: Can I use the API from my frontend?**
```javascript
// Yes, make sure CORS_ORIGIN includes your frontend URL
// In .env: CORS_ORIGIN=http://localhost:3000,http://localhost:5173
```

**Q: How often do tokens expire?**
```
Access Token: 1 hour (use refresh token to get new one)
Refresh Token: 7 days (after 7 days, user must login again)
```

**Q: Is password stored securely?**
```
Yes, bcrypt hashes passwords with 10 rounds of salt
Plain text passwords are never stored
```

**Q: Can multiple users have the same email?**
```
No, email is unique field in User schema
Registration will fail if email already exists
```

**Q: Can one user have multiple student profiles?**
```
No, each user has one unique student profile
student.user field has unique: true constraint
```

---

## Support

For detailed information, see:
- `README.md` - Complete overview
- `API_REFERENCE.md` - All endpoints with examples
- `SETUP_GUIDE.md` - Installation & configuration
- `ARCHITECTURE.md` - System design & code flow

---

**Last Updated:** February 19, 2024
**Version:** 1.0.0
