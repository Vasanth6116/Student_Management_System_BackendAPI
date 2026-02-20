# Postman Collection Guide

Complete guide to using the Postman collection for Student Management System API.

---

## Table of Contents

1. [What is Postman?](#what-is-postman)
2. [Installation](#installation)
3. [Importing the Collection](#importing-the-collection)
4. [Setting Up Environment](#setting-up-environment)
5. [Using the Collection](#using-the-collection)
6. [Authentication Flow](#authentication-flow)
7. [Testing Requests](#testing-requests)
8. [Pre-request Scripts](#pre-request-scripts)
9. [Tests & Automation](#tests--automation)
10.   [Troubleshooting](#troubleshooting)

---

## What is Postman?

**Postman** is a powerful API testing tool that allows you to:

- ✅ Make HTTP requests to API endpoints
- ✅ Test different scenarios easily
- ✅ Organize requests into collections
- ✅ Store environment variables
- ✅ Automate testing
- ✅ Share API documentation
- ✅ Generate code snippets

**Download:** https://www.postman.com/downloads/

---

## Installation

### Windows

1. Go to https://www.postman.com/downloads/
2. Click "Download" for Windows
3. Run the installer (PostmanSetup.exe)
4. Follow installation steps
5. Launch Postman

### macOS

1. Go to https://www.postman.com/downloads/
2. Click "Download" for macOS (Intel or Apple Silicon)
3. Extract the downloaded zip file
4. Drag Postman to Applications folder
5. Launch Postman

### Linux

```bash
# Using snap
snap install postman

# Or download from website
```

### Sign Up (Optional)

Create free Postman account for cloud sync and sharing features (recommended).

---

## Importing the Collection

### Method 1: Import from File

1. **Open Postman**
2. Click **"File"** → **"Import"**
3. Select **"Upload Files"** tab
4. Choose **`postman_collection.json`** from project root
5. Click **"Import"**

### Method 2: Import via URL

If file is hosted online:

1. Click **"File"** → **"Import"**
2. Select **"Link"** tab
3. Paste collection URL
4. Click **"Continue"** → **"Import"**

### Method 3: Drag and Drop

1. Locate `postman_collection.json` in your file explorer
2. Drag and drop into Postman window
3. Click **"Import"**

---

## Setting Up Environment

### Create Environment

1. Click **"Environments"** (left sidebar)
2. Click **"Create New"**
3. Name it: **"Student Management Dev"**
4. Add variables:

| Variable       | Initial Value                  | Current Value                  |
| -------------- | ------------------------------ | ------------------------------ |
| `baseUrl`      | `http://localhost:3000/api/v1` | `http://localhost:3000/api/v1` |
| `accessToken`  | (empty)                        | (auto-populated on login)      |
| `refreshToken` | (empty)                        | (auto-populated on login)      |

5. Click **"Save"**

### Select Active Environment

1. Top-right corner, select **"Student Management Dev"** from dropdown
2. Environment variables now available to all requests

### Using Variables in Requests

Variables in requests use `{{variableName}}` syntax:

```
URL: {{baseUrl}}/student/ViewProfile
Headers: Authorization: Bearer {{accessToken}}
```

---

## Using the Collection

### Collection Structure

```
Student Management System API
├── Authentication
│   ├── Register User
│   ├── Login User
│   └── Refresh Access Token
├── Student Profile
│   ├── Create/Update Student Profile
│   └── Get Student Profile
└── Test Endpoints
    └── Server Health Check
```

### Making Your First Request

#### 1. Health Check (No Auth Required)

1. Expand **"Test Endpoints"** folder
2. Click **"Server Health Check"**
3. Click **"Send"** button
4. Response should show: `"welcome to router"`

**Status:** 200 OK ✓

#### 2. Register New User

1. Go to **"Authentication"** → **"Register User"**
2. Update request body with your details:
   ```json
   {
      "name": "Your Name",
      "email": "your.email@example.com",
      "password": "YourPassword123",
      "studentId": "STU002"
   }
   ```
3. Click **"Send"**

**Response:** 201 Created ✓

```json
{
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "...",
      "email": "your.email@example.com",
      ...
    }
  }
}
```

#### 3. Login

1. Go to **"Authentication"** → **"Login User"**
2. Update email/password to match registered user
3. Click **"Send"**

**Response:** 200 OK ✓

```json
{
   "message": "Login successful",
   "data": {
      "token": "eyJhbGci...",
      "refreshToken": "eyJhbGci..."
   }
}
```

**Tokens Saved Automatically** ✓

- `accessToken` automatically saved to environment
- `refreshToken` automatically saved to environment

#### 4. Get Student Profile

1. Go to **"Student Profile"** → **"Get Student Profile"**
2. Click **"Send"**

**Response:** 200 OK ✓

```json
{
  "message": "Profile retrieved successfully",
  "data": {
    "student": {
      "_id": "...",
      "user": {...},
      ...
    }
  }
}
```

#### 5. Update Student Profile

1. Go to **"Student Profile"** → **"Create/Update Student Profile"**
2. Modify request body with your details:
   - Name
   - Email
   - Phone
   - CGPA
   - All other fields
3. Click **"Send"**

**Response:** 200 OK ✓

---

## Authentication Flow

### Complete Login Workflow

**Step 1: Register User**

```
POST /auth/register
Body: {name, email, password, studentId}
      ↓
Response: User created
```

**Step 2: Login**

```
POST /auth/login
Body: {email, password}
      ↓
Response: {token, refreshToken}
      ↓
Tests Script: Saves tokens to environment {{accessToken}}, {{refreshToken}}
```

**Step 3: Use Access Token**

```
GET /student/ViewProfile
Header: Authorization: Bearer {{accessToken}}
        ↓
Response: Student profile
```

**Step 4: Token Expires (after 1 hour)**

```
POST /refresh-token
Body: {refreshToken: {{refreshToken}}}
      ↓
Tests Script: Saves new {{accessToken}}
      ↓
Now can use new token for requests
```

---

## Testing Requests

### Request/Response View

**Left Panel (Request)**

- URL
- Method (GET, POST, PUT, etc.)
- Headers
- Body/Params

**Right Panel (Response)**

- Status Code
- Response Time
- Response Body
- Headers

### Response Status Codes

| Code | Meaning           | Action                        |
| ---- | ----------------- | ----------------------------- |
| 200  | OK                | Request successful            |
| 201  | Created           | Resource created              |
| 400  | Bad Request       | Check request body/validation |
| 401  | Unauthorized      | Login/check token             |
| 404  | Not Found         | Check URL/endpoint            |
| 429  | Too Many Requests | Rate limited, wait 15 min     |
| 500  | Server Error      | Check server logs             |

### Debugging Tips

**1. Check Request Body**

```json
{
   "bloodGroup": "O+", // ✓ Valid value
   "academic": {
      "cgpa": 8.5 // ✓ Between 0-10
   }
}
```

**2. Check Headers**

- `Content-Type: application/json` for POST/PUT
- `Authorization: Bearer <token>` for protected routes

**3. Check Environment Variables**

- Click environment selector → see current values
- Verify `{{accessToken}}` is populated after login

**4. Check Server Logs**

- Terminal showing `npm run dev`:
   - Watch for error messages
   - Verify database connection
   - See request logs

---

## Pre-request Scripts

Run code before sending request. Used for:

- Setting up test data
- Modifying headers/body dynamically
- Generating tokens

### Example: Add Timestamp to Request

```javascript
// Pre-request script (click "Pre-request Script" tab)
pm.environment.set("timestamp", new Date().toISOString());
```

Then use in request body:

```json
{
   "timestamp": "{{timestamp}}"
}
```

---

## Tests & Automation

### Test Scripts

Run after receiving response. Used for:

- Validating response status
- Extracting data
- Saving variables
- Running assertions

### Pre-built Tests in Collection

#### Login Test Script

```javascript
// Automatically runs after login response
if (pm.response.code === 200) {
   var jsonData = pm.response.json();
   pm.environment.set("accessToken", jsonData.data.token);
   pm.environment.set("refreshToken", jsonData.data.refreshToken);
   console.log("Tokens saved to environment");
}
```

**What it does:**

- Checks if login was successful (200 OK)
- Extracts access token from response
- Extracts refresh token from response
- Saves both to environment variables
- Logs success message

#### Refresh Token Test Script

```javascript
// Automatically runs after refresh token response
if (pm.response.code === 200) {
   var jsonData = pm.response.json();
   pm.environment.set("accessToken", jsonData.data.accessToken);
   console.log("New access token saved");
}
```

**What it does:**

- Checks if refresh was successful
- Extracts new access token
- Updates environment variable
- Ready to use for next request

### Adding Custom Tests

**Example: Test response contains email**

1. Click request → **"Tests"** tab
2. Add:

```javascript
pm.test("Response contains email", function () {
   var jsonData = pm.response.json();
   pm.expect(jsonData.data.user.email).to.exist;
});

pm.test("Status code is 200", function () {
   pm.expect(pm.response.code).to.equal(200);
});
```

3. Click **"Send"**
4. Check **"Test Results"** tab for results

---

## Running Collection

### Run All Tests in Sequence

1. Click **"Collection Runner"** (top-left)
2. Select **"Student Management System API"**
3. Select **"Student Management Dev"** environment
4. Set **"Iterations"**: 1
5. Click **"Run Student Management..."**

**Order:**

1. Server Health Check
2. Register User
3. Login User (saves tokens)
4. Get Student Profile (uses saved token)
5. Create/Update Profile (uses saved token)
6. Refresh Token

### Run Single Folder

1. Right-click folder (e.g., "Authentication")
2. Click **"Run Folder"**
3. Configure and run

### Run Specific Request

1. Click request
2. Click **"Send"**

---

## Exporting & Sharing

### Export Collection

1. Right-click collection name
2. Click **"Export"**
3. Choose format (JSON recommended)
4. Save file
5. Share with team

### Generate API Documentation

1. Click collection
2. Click **"View more actions"** (...)
3. Click **"View documentation"**
4. View auto-generated docs
5. Share documentation link

---

## Common Scenarios

### Scenario 1: Complete User Journey

**Goal:** Register, login, create profile, view profile

**Steps:**

1. **Register User** → Click Send
   - Note the registered email
2. **Login User** → Update email/password, Click Send
   - Tokens auto-saved
3. **Create/Update Profile** → Click Send
   - Fill in all details
4. **Get Profile** → Click Send
   - View complete profile

### Scenario 2: Test Token Expiration

**Goal:** See what happens when token expires

**Steps:**

1. **Login User** → Click Send (get tokens)
2. Wait 1+ hour OR modify `{{accessToken}}` with invalid value
3. **Get Student Profile** → Click Send
4. **Expected:** 401 Unauthorized error
5. **Use Refresh Token** → Click Send on Refresh request
6. **Get Student Profile** → Click Send again
7. **Expected:** 200 OK with fresh token

### Scenario 3: Test Rate Limiting

**Goal:** See rate limiting in action

**Steps:**

1. **Register User** → Click Send (1st request)
2. **Register User** → Click Send (2nd request)
3. **Register User** → Click Send (3rd request)
4. **Register User** → Click Send (4th request)
5. **Register User** → Click Send (5th request)
6. **Register User** → Click Send (6th request)
7. **Expected:** 6th request returns 429 Too Many Requests
8. **Wait:** 15 minutes
9. **Register User** → Click Send again
10.   **Expected:** 200 OK (counter reset)

### Scenario 4: Validate Input Rules

**Goal:** Test validation of student profile

**Steps:**

1. **Get Student Profile** (get valid profile first)
2. **Create/Update Profile** → Modify CGPA to 15
3. Click **Send**
4. **Expected:** 400 Bad Request - "CGPA must be between 0 and 10"
5. **Try again** → Set CGPA to 8.5
6. Click **Send**
7. **Expected:** 200 OK - Profile updated

---

## Troubleshooting

### Issue: "Cannot GET /api/v1/student/ViewProfile"

**Problem:** Server not running

**Solution:**

```bash
npm run dev
```

Verify terminal shows:

```
mongo db connected successfully
app listening at port http://localhost:3000
```

---

### Issue: "401 Not authorized"

**Problem:** Missing or invalid token

**Solution:**

1. Click **Login User** request
2. Click **"Send"**
3. Check that Test tab auto-populated tokens
4. Click **Get Student Profile** again

---

### Issue: "429 Too many login attempts"

**Problem:** Rate limited (5 requests per 15 minutes exceeded)

**Solution:**

```
Wait 15 minutes and try again
OR
Use different endpoint/scenario
```

---

### Issue: "Invalid blood group"

**Problem:** Invalid value in blood group field

**Solution:**
Use one of these values:

- A+, A-
- B+, B-
- O+, O-
- AB+, AB-

---

### Issue: "Token invalid or expired"

**Problem:** Access token expired

**Solution:**

1. Click **Refresh Access Token**
2. Click **Send**
3. Token auto-updated in environment
4. Try original request again

---

### Issue: "CGPA must be between 0 and 10"

**Problem:** CGPA value is outside allowed range

**Solution:**
Set CGPA to value between 0-10:

```json
{
   "academic": {
      "cgpa": 8.5
   }
}
```

---

## Tips & Tricks

### 1. Save Request Variations

Create multiple versions of same request:

```
Create/Update Profile - Minimal
Create/Update Profile - Full Details
Create/Update Profile - Invalid CGPA (for testing)
```

Right-click request → "Duplicate" to create copy

### 2. Use Collections for Different Scenarios

```
Production
├── Auth
├── Profile
└── Tests

Testing
├── Auth
├── Profile
└── Error Cases
```

### 3. Monitor Response Times

- Check **"Time"** indicator in response
- Normal: < 100ms
- Slow: > 500ms (check server/database)

### 4. Format JSON Response

Response showing in single line? Click **"Pretty"** button to format.

### 5. Compare Responses

Open request twice:

1. Send first time
2. Note response
3. Send second time
4. Compare responses side-by-side

### 6. Export Response

Click **"Save"** button in response panel to download response as JSON.

---

## Advanced Features

### Mock Servers

Create mock API for testing frontend without real backend:

1. Collection → "Publish" → "Setup mock server"
2. Define mock responses
3. Frontend can use mock URL
4. Switch to real API later

### Monitor

Schedule collection runs:

1. Postman dashboard → "Monitor"
2. Select collection
3. Set schedule (run every hour, day, etc.)
4. Monitor API health

### Postman API

Use Postman API to:

- Run collections programmatically
- Integrate with CI/CD
- Automate testing in GitHub Actions

```bash
curl -X POST https://api.getpostman.com/collections/{{collectionId}}/runs \
  -H "X-API-Key: {{postmanApiKey}}"
```

---

## Next Steps

1. ✅ Download and install Postman
2. ✅ Import the collection
3. ✅ Set up environment variables
4. ✅ Test server health check
5. ✅ Register new user
6. ✅ Login to get tokens
7. ✅ Test student profile endpoints
8. ✅ Explore tests and automation
9. ✅ Run collection runner
10.   ✅ Share collection with team

---

## Additional Resources

- **Postman Learning Center:** https://learning.postman.com/
- **Documentation:** https://documenter.postman.com/
- **Mock Servers:** https://learning.postman.com/docs/designing-and-developing-your-api/mocking-data/setting-up-mock/
- **Monitoring:** https://learning.postman.com/docs/monitoring-your-api/intro-monitors/
- **API Network:** https://www.postman.com/api-network/

---

**Last Updated:** February 19, 2024
