# Setup & Configuration Guide

Complete setup instructions and environment configuration for Student Management System.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Installation Steps](#installation-steps)
3. [Environment Configuration](#environment-configuration)
4. [Database Setup](#database-setup)
5. [Running the Application](#running-the-application)
6. [Troubleshooting](#troubleshooting)
7. [Testing](#testing)

---

## Prerequisites

### Required Software

- **Node.js** v14 or higher
   - Download: https://nodejs.org/
   - Verify: `node --version`
- **npm** (comes with Node.js)
   - Verify: `npm --version`
- **MongoDB** (local or cloud)
   - Local: https://www.mongodb.com/try/download/community
   - Cloud: https://www.mongodb.com/cloud/atlas

### System Requirements

- **RAM:** Minimum 2GB (4GB recommended)
- **Disk:** Minimum 1GB free space
- **OS:** Windows, macOS, or Linux

### Optional Tools

- **Postman** - For API testing
- **MongoDB Compass** - MongoDB GUI client
- **VS Code** - Code editor

---

## Installation Steps

### Step 1: Clone/Download Project

```bash
# Navigate to your projects folder
cd path/to/your/projects

# Clone the repository (if using git)
git clone <repository-url>
cd StudentManagement

# OR download and extract the ZIP file, then navigate to it
```

### Step 2: Install Node Dependencies

```bash
# Install all dependencies from package.json
npm install

# Verify installation
npm list
```

**Expected output:**

```
studentmanagement@1.0.0
├── bcrypt@6.0.0
├── cors@2.8.6
├── dotenv@17.3.1
├── express@5.2.1
├── express-rate-limit@8.2.1
├── express-validator@7.3.1
├── jsonwebtoken@9.0.3
├── mongoose@9.2.1
└── nodemon@3.1.11
```

### Step 3: Create Environment File

Create a `.env` file in the root directory:

```bash
# On Windows (PowerShell)
New-Item -Path .env -ItemType File

# On macOS/Linux
touch .env
```

### Step 4: Configure Environment Variables

Open `.env` and add:

```env
# Server Configuration
PORT=3000

# MongoDB Configuration
MONGO_URI=mongodb://localhost:27017/student-management

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_min_32_chars
JWT_EXPIRY=1h
JWT_REFRESH_SECRET=your_super_secret_refresh_key_here_min_32_chars
JWT_REFRESH_EXPIRY=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:3000,http://localhost:5173,http://localhost:3001
```

⚠️ **Security Note:** Never commit `.env` to version control. Add it to `.gitignore`:

```
# .gitignore
.env
.env.local
.env.*.local
node_modules/
```

---

## Environment Configuration

### Environment Variables Explained

#### Server Configuration

```env
PORT=3000
```

- Server listening port
- Default: 3000
- For production, use port 80 (HTTP) or 443 (HTTPS)

#### Database Configuration

**Local MongoDB:**

```env
MONGO_URI=mongodb://localhost:27017/student-management
```

**MongoDB Atlas (Cloud):**

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/student-management?retryWrites=true&w=majority
```

**Connection String Format:**

```
mongodb+srv://[username]:[password]@[cluster].mongodb.net/[database]?[options]
```

#### JWT Configuration

```env
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRY=1h
JWT_REFRESH_SECRET=your_jwt_refresh_secret_key_here
JWT_REFRESH_EXPIRY=7d
```

- **JWT_SECRET:** Used to sign access tokens (min 32 characters)
- **JWT_EXPIRY:** Access token validity period (e.g., 1h, 24h, 7d)
- **JWT_REFRESH_SECRET:** Used to sign refresh tokens
- **JWT_REFRESH_EXPIRY:** Refresh token validity period

**Generate secure keys:**

```bash
# Generate random string
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

#### CORS Configuration

```env
CORS_ORIGIN=http://localhost:3000,http://localhost:5173
```

- Comma-separated list of allowed origins
- Use `*` for development only (security risk)
- Remove any trailing spaces

---

## Database Setup

### Local MongoDB Setup

#### Windows

1. Download MongoDB Community from https://www.mongodb.com/try/download/community
2. Run installer and follow setup wizard
3. MongoDB starts as a service

**Verify installation:**

```bash
mongod --version
```

**Start MongoDB:**

```bash
# If installed as service, it starts automatically
# Or run manually:
mongod
```

#### macOS (with Homebrew)

```bash
# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Stop MongoDB
brew services stop mongodb-community
```

#### Linux (Ubuntu/Debian)

```bash
# Install MongoDB
sudo apt-get update
sudo apt-get install -y mongodb

# Start MongoDB
sudo systemctl start mongodb
sudo systemctl enable mongodb

# Check status
sudo systemctl status mongodb
```

### MongoDB Atlas (Cloud) Setup

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create new project
4. Deploy cluster
5. Create database user with password
6. Add IP address to whitelist (or 0.0.0.0 for anywhere)
7. Get connection string
8. Update `.env` with connection string

**MongoDB Atlas Connection String:**

```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/student-management?retryWrites=true&w=majority
```

### Verify Database Connection

```bash
# Connect to MongoDB
mongosh  # or mongo for older versions

# In MongoDB shell
show databases
db.version()
exit
```

---

## Running the Application

### Development Mode

```bash
npm run dev
```

**Output:**

```
[nodemon] 3.1.11
[nodemon] to restart at any time, type `rs`
[nodemon] watching path(s): *.*
[nodemon] watching extensions: js,json
mongo db connected successfully
app listening at port http://localhost:3000
```

### Production Mode

```bash
npm start
```

### Access Application

```
Open browser: http://localhost:3000
Test endpoint: http://localhost:3000/route
Response: "welcome to router"
```

---

## Troubleshooting

### Common Issues & Solutions

#### Issue: "Cannot find module" error

**Error:**

```
Error: Cannot find module 'express'
```

**Solution:**

```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

---

#### Issue: MongoDB connection error

**Error:**

```
mongo connection error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solutions:**

1. **Check MongoDB is running:**

   ```bash
   # Windows
   net start MongoDB

   # macOS
   brew services start mongodb-community

   # Linux
   sudo systemctl start mongodb
   ```

2. **Check MongoDB URI:**

   ```env
   # For local MongoDB
   MONGO_URI=mongodb://localhost:27017/student-management

   # For Atlas
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/database
   ```

3. **Check firewall/network:**
   - Ensure MongoDB port 27017 is not blocked
   - For Atlas, verify IP whitelist

---

#### Issue: "JWT_SECRET is undefined"

**Error:**

```
JWT_SECRET is not defined
```

**Solution:**

1. Verify `.env` file exists in root directory
2. Check `.env` has `JWT_SECRET=...`
3. Restart server after creating `.env`

---

#### Issue: CORS errors

**Error:**

```
Access to XMLHttpRequest has been blocked by CORS policy
```

**Solution:**

1. Check `CORS_ORIGIN` in `.env`:

   ```env
   CORS_ORIGIN=http://localhost:3000,http://localhost:5173
   # Add your frontend URL
   ```

2. For development, use:

   ```env
   CORS_ORIGIN=*
   # Not recommended for production
   ```

3. Restart server

---

#### Issue: Port already in use

**Error:**

```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solutions:**

**Option 1: Change port**

```env
PORT=3001  # Use different port
```

**Option 2: Kill process using port 3000**

**Windows (PowerShell):**

```powershell
# Find process
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess

# Kill process
Stop-Process -Id <PID> -Force
```

**macOS/Linux:**

```bash
# Find and kill
lsof -i :3000
kill -9 <PID>
```

---

#### Issue: Rate limiting - "Too many requests"

**Error:**

```json
{
   "message": "Too many login attempts. Please try again later."
}
```

**Solutions:**

1. Wait 15 minutes for rate limit to reset
2. Use different IP address
3. In development, modify `rateLimitor.js` to increase limit

---

#### Issue: "Student profile not found" on profile update

**Error:**

```json
{
   "message": "Student profile not found"
}
```

**Solutions:**

1. Ensure student was created during registration
2. Check that JWT token is valid
3. Verify student exists in database:
   ```bash
   # In MongoDB shell
   db.students.find({})
   ```

---

#### Issue: Validation errors on profile update

**Error:**

```json
{
   "message": "Invalid blood group"
}
```

**Solutions:**

1. Check blood group is one of: `A+`, `A-`, `B+`, `B-`, `O+`, `O-`, `AB+`, `AB-`
2. Check CGPA is between 0 and 10
3. Verify email format is valid
4. Check phone number format

---

### Debug Mode

**Enable verbose logging:**

Edit `index.js`:

```javascript
dotenv.config({ path: "./.env" });

// Add debugging
console.log("Environment variables loaded:");
console.log("PORT:", process.env.PORT);
console.log("MONGO_URI:", process.env.MONGO_URI ? "✓ Set" : "✗ Not set");
console.log("JWT_SECRET:", process.env.JWT_SECRET ? "✓ Set" : "✗ Not set");
```

---

## Testing

### Manual Testing with cURL

#### 1. Register User

```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "TestPassword123",
    "studentId": "STU001"
  }'
```

#### 2. Login

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPassword123"
  }'
```

**Save the token from response and use below**

#### 3. Update Profile

```bash
curl -X PUT http://localhost:3000/api/v1/student/CreateProfile \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_token_here>" \
  -d '{
    "Name": "Test User Updated",
    "gender": "Male",
    "dateOfBirth": "2002-01-01",
    "bloodGroup": "O+",
    "contact": {
      "collegeEmail": "test@college.edu"
    },
    "academic": {
      "cgpa": 8.0
    }
  }'
```

#### 4. Get Profile

```bash
curl -X GET http://localhost:3000/api/v1/student/ViewProfile \
  -H "Authorization: Bearer <your_token_here>"
```

### Testing with Postman

1. Download Postman from https://www.postman.com/downloads/
2. Import endpoints from API_REFERENCE.md
3. Set up environment variables:
   - `baseUrl`: http://localhost:3000/api/v1
   - `token`: (auto-populate from login response)
4. Run requests

### Automated Testing

Create `test.js`:

```javascript
import axios from "axios";

const API_URL = "http://localhost:3000/api/v1";

async function runTests() {
   try {
      // Test 1: Register
      console.log("Testing registration...");
      const registerRes = await axios.post(`${API_URL}/auth/register`, {
         name: "Test User",
         email: `test${Date.now()}@example.com`,
         password: "TestPassword123",
         studentId: `STU${Date.now()}`,
      });
      console.log("✓ Registration successful");

      // Test 2: Login
      console.log("Testing login...");
      const loginRes = await axios.post(`${API_URL}/auth/login`, {
         email: registerRes.data.data.user.email,
         password: "TestPassword123",
      });
      console.log("✓ Login successful");

      const token = loginRes.data.data.token;

      // Test 3: Update Profile
      console.log("Testing profile update...");
      await axios.put(
         `${API_URL}/student/CreateProfile`,
         {
            gender: "Male",
            dateOfBirth: "2002-01-01",
            bloodGroup: "O+",
            contact: { collegeEmail: "test@college.edu" },
            academic: { cgpa: 8.0 },
         },
         { headers: { Authorization: `Bearer ${token}` } },
      );
      console.log("✓ Profile update successful");

      // Test 4: Get Profile
      console.log("Testing get profile...");
      const profileRes = await axios.get(`${API_URL}/student/ViewProfile`, {
         headers: { Authorization: `Bearer ${token}` },
      });
      console.log("✓ Profile retrieval successful");

      console.log("\n✓ All tests passed!");
   } catch (error) {
      console.error("✗ Test failed:", error.response?.data || error.message);
   }
}

runTests();
```

```bash
npm install axios
node test.js
```

---

## Performance Optimization

### Database Indexing

The database automatically creates indexes for:

- `user._id` (primary key)
- `user.email` (unique)
- `student.user` (unique)
- `student.studentId` (unique)

### Connection Pooling

MongoDB connection pool settings in `.env`:

```env
MONGO_URI=mongodb://localhost:27017/student-management?maxPoolSize=10&minPoolSize=5
```

### Response Compression

Edit `app.js` for gzip compression:

```javascript
import compression from "compression";
app.use(compression());
```

---

## Security Checklist

- [ ] Change default `JWT_SECRET` to strong value
- [ ] Change default `JWT_REFRESH_SECRET` to strong value
- [ ] Set `CORS_ORIGIN` to specific domains (not `*`)
- [ ] Use HTTPS in production
- [ ] Regularly update dependencies: `npm audit`
- [ ] Keep MongoDB credentials secure
- [ ] Use environment variables for secrets
- [ ] Add `.env` to `.gitignore`
- [ ] Implement rate limiting on all endpoints
- [ ] Add request logging in production

---

## Next Steps

1. ✓ Installation complete
2. ✓ Environment configured
3. ✓ Database connected
4. 📖 Read [API_REFERENCE.md](API_REFERENCE.md) for endpoint details
5. 🧪 Test endpoints using Postman or cURL
6. 🚀 Deploy to production

---

**Last Updated:** February 19, 2024
