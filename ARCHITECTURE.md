# System Architecture

## 📐 Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND (Browser)                       │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              index.html (Marathi UI)                     │  │
│  │  ┌────────┬────────┬──────────┬──────────┬────────────┐ │  │
│  │  │Dashboard│ Info  │ Members  │Committee │ Donations  │ │  │
│  │  └────────┴────────┴──────────┴──────────┴────────────┘ │  │
│  │  ┌────────┬────────┬──────────────────────────────────┐ │  │
│  │  │Expenses│ Signatures│      Report (PDF)            │ │  │
│  │  └────────┴────────┴──────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────┘  │
│                            │                                     │
│                            │ Fetch API (HTTP/JSON)               │
│                            ▼                                     │
└─────────────────────────────────────────────────────────────────┘
                             │
                             │ JWT Token Bearer Auth
                             │
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND (Node.js/Express)                     │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    Express Routes                         │  │
│  │  ┌──────────────────┐    ┌──────────────────────────┐   │  │
│  │  │  /api/auth       │    │    /api/user             │   │  │
│  │  │  - register      │    │    - data (GET/PUT)      │   │  │
│  │  │  - login         │    │    - members (POST/DEL)  │   │  │
│  │  └──────────────────┘    │    - years (POST/DEL)    │   │  │
│  │                           │    - years/:year (PUT)   │   │  │
│  │                           └──────────────────────────┘   │  │
│  └──────────────────────────────────────────────────────────┘  │
│                            │                                     │
│                            ▼                                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              Authentication Middleware                    │  │
│  │              (JWT Verification)                           │  │
│  └──────────────────────────────────────────────────────────┘  │
│                            │                                     │
│                            ▼                                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                  Mongoose Models                          │  │
│  │                  (User Schema)                            │  │
│  └──────────────────────────────────────────────────────────┘  │
│                            │                                     │
└─────────────────────────────────────────────────────────────────┘
                             │
                             │ Mongoose ODM
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    DATABASE (MongoDB)                            │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │          Collection: users                                │  │
│  │  ┌─────────────────────────────────────────────────────┐ │  │
│  │  │ Document: {                                          │ │  │
│  │  │   loginId: "ganapati123",                           │ │  │
│  │  │   password: "$2a$10$hashed...",                     │ │  │
│  │  │   groupName: "श्री गणपती मंडळ",                     │ │  │
│  │  │   masterMembers: ["Member 1", "Member 2"],          │ │  │
│  │  │   records: {                                         │ │  │
│  │  │     "2024": {                                        │ │  │
│  │  │       group: { ... },                               │ │  │
│  │  │       membersAmounts: { ... },                      │ │  │
│  │  │       committee: [ ... ],                           │ │  │
│  │  │       donations: [ ... ],                           │ │  │
│  │  │       expenseGroups: { ... },                       │ │  │
│  │  │       signRoles: [ ... ]                            │ │  │
│  │  │     }                                                │ │  │
│  │  │   }                                                  │ │  │
│  │  │ }                                                    │ │  │
│  │  └─────────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  Options: Local MongoDB / MongoDB Atlas (Cloud)                │
└─────────────────────────────────────────────────────────────────┘
```

## 🔄 Data Flow

### 1. User Registration Flow

```
User fills form → Frontend validates → POST /api/auth/register
                                              ↓
                              Express receives request
                                              ↓
                              Validate input (express-validator)
                                              ↓
                              Check if user exists (MongoDB)
                                              ↓
                              Hash password (bcrypt, 10 rounds)
                                              ↓
                              Save to MongoDB (Mongoose)
                                              ↓
                              Return success ← Response to frontend
                                              ↓
                              Show success message
```

### 2. User Login Flow

```
User enters credentials → POST /api/auth/login
                                ↓
                  Find user by loginId (MongoDB)
                                ↓
                  Compare password (bcrypt.compare)
                                ↓
                  Generate JWT token (7 days expiry)
                                ↓
                  Return token + user info
                                ↓
                  Store token in localStorage
                                ↓
                  Fetch user data (GET /api/user/data)
                                ↓
                  Render dashboard
```

### 3. Data Save Flow

```
User modifies data → Update local userData object
                                ↓
                  Click Save button
                                ↓
                  PUT /api/user/years/:year
                                ↓
                  JWT middleware verifies token
                                ↓
                  Extract userId from token
                                ↓
                  Find user in MongoDB
                                ↓
                  Update year data
                                ↓
                  Save to MongoDB
                                ↓
                  Return success
                                ↓
                  Refresh UI / Show message
```

### 4. Report Generation Flow

```
User clicks Report → Fetch data from userData (in memory)
                                ↓
                  Calculate totals and summaries
                                ↓
                  Render HTML tables and sections
                                ↓
                  Apply print styles (CSS @media print)
                                ↓
                  User clicks Print
                                ↓
                  Browser print dialog → Save as PDF
```

## 🗂️ Data Structure

### MongoDB Document Structure

```javascript
{
  _id: ObjectId("..."),
  loginId: "ganapati123",
  password: "$2a$10$hashed_password_here...",
  groupName: "श्री गणपती मंडळ वाडाळा",
  masterMembers: [
    "राज पाटील",
    "अमोल देशमुख", 
    "सुनील कदम"
  ],
  records: {
    "2024": {
      group: {
        est: "2010",
        prevBalancePrincipal: 50000,
        prevBalanceInterest: 2500,
        prevBalance: 52500,
        moto: "सेवा व संस्कृती",
        groupLogo: "data:image/png;base64,iVBOR...",
        ganpatiLogo: "data:image/png;base64,iVBOR...",
        ganpatiDonorName: "श्री. संतोष पाटील",
        fontStyle: "'Baloo Bhai 2', sans-serif"
      },
      membersAmounts: {
        "राज पाटील": 1000,
        "अमोल देशमुख": 1500,
        "सुनील कदम": 1000
      },
      committee: [
        { name: "राज पाटील", role: "अध्यक्ष" },
        { name: "अमोल देशमुख", role: "सचिव" }
      ],
      donations: [
        {
          donorName: "श्री. रमेश शर्मा",
          type: "cash",
          amount: 5000
        },
        {
          donorName: "श्री. विकास गुप्ता",
          type: "item",
          itemName: "तांदूळ 50 किलो",
          itemValue: 2000
        }
      ],
      expenseGroups: {
        "स्वागत खर्च": [
          { name: "हार", a1: 500, a2: 200, total: 700 },
          { name: "फुले", a1: 300, a2: 0, total: 300 }
        ],
        "साहित्य खर्च": [
          { name: "कागद", a1: 150, a2: 100, total: 250 }
        ]
      },
      signRoles: ["अध्यक्ष", "सचिव", "खजिनदार"]
    },
    "2025": {
      // Similar structure
    }
  },
  createdAt: ISODate("2024-01-15T10:30:00Z"),
  updatedAt: ISODate("2024-12-01T15:45:00Z")
}
```

## 🔐 Security Architecture

### Authentication Layer

```
┌─────────────────────────────────────────────┐
│          Client (Browser)                    │
│                                              │
│  ┌────────────────────────────────────────┐ │
│  │ localStorage                           │ │
│  │  - authToken: "eyJhbGc..."            │ │
│  └────────────────────────────────────────┘ │
│                    │                         │
│                    │ Include in every request│
│                    ▼                         │
│  ┌────────────────────────────────────────┐ │
│  │ HTTP Header                            │ │
│  │ Authorization: Bearer eyJhbGc...      │ │
│  └────────────────────────────────────────┘ │
└─────────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────┐
│          Server (Express)                    │
│                                              │
│  ┌────────────────────────────────────────┐ │
│  │ Auth Middleware                        │ │
│  │  1. Extract token from header         │ │
│  │  2. Verify with JWT_SECRET            │ │
│  │  3. Decode userId from token          │ │
│  │  4. Attach to req.userId              │ │
│  └────────────────────────────────────────┘ │
│                    │                         │
│                    ▼                         │
│  ┌────────────────────────────────────────┐ │
│  │ Route Handler                          │ │
│  │  - Has access to req.userId           │ │
│  │  - Can only access own data           │ │
│  └────────────────────────────────────────┘ │
└─────────────────────────────────────────────┘
```

### Password Security

```
Registration:
  User Password (plain) 
       ↓
  bcrypt.hash(password, 10 rounds)
       ↓
  $2a$10$N9qo8uLOickgx2ZMRZoMye... (stored)

Login:
  User Password (plain)
       ↓
  bcrypt.compare(input, storedHash)
       ↓
  Returns true/false
```

## 📊 API Request/Response Examples

### Registration

**Request:**
```http
POST /api/auth/register
Content-Type: application/json

{
  "loginId": "ganapati123",
  "password": "securepass123",
  "groupName": "श्री गणपती मंडळ"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Registered successfully. Now login."
}
```

### Login

**Request:**
```http
POST /api/auth/login
Content-Type: application/json

{
  "loginId": "ganapati123",
  "password": "securepass123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "groupName": "श्री गणपती मंडळ",
  "loginId": "ganapati123"
}
```

### Get User Data

**Request:**
```http
GET /api/user/data
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response:**
```json
{
  "success": true,
  "data": {
    "loginId": "ganapati123",
    "groupName": "श्री गणपती मंडळ",
    "masterMembers": ["राज पाटील", "अमोल देशमुख"],
    "records": {
      "2024": {
        "group": { ... },
        "membersAmounts": { ... },
        "committee": [ ... ],
        "donations": [ ... ],
        "expenseGroups": { ... },
        "signRoles": [ ... ]
      }
    }
  }
}
```

## 🚀 Deployment Architecture

### Development Environment

```
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   Browser    │    │   Node.js    │    │   MongoDB    │
│  localhost   │◄──►│  localhost   │◄──►│  localhost   │
│              │    │  :5000       │    │  :27017      │
└──────────────┘    └──────────────┘    └──────────────┘
```

### Production Environment (Example)

```
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   Browser    │    │   Heroku /   │    │  MongoDB     │
│  (anywhere)  │◄──►│   AWS EC2    │◄──►│  Atlas       │
│              │    │  (Backend)   │    │  (Cloud DB)  │
└──────────────┘    └──────────────┘    └──────────────┘
       │
       │ HTTPS
       ▼
┌──────────────┐
│  Static Host │
│  (Frontend)  │
│ Netlify/GH   │
└──────────────┘
```

## 📦 Technology Layers

```
┌────────────────────────────────────────────┐
│         Presentation Layer                 │
│  HTML5 + CSS3 + Vanilla JavaScript         │
│  (Marathi UI, Forms, Reports, PDF)         │
└────────────────────────────────────────────┘
                    ▼
┌────────────────────────────────────────────┐
│         Application Layer                  │
│  Node.js + Express.js                      │
│  (REST API, Routing, Middleware)           │
└────────────────────────────────────────────┘
                    ▼
┌────────────────────────────────────────────┐
│         Business Logic Layer               │
│  JWT Auth + bcrypt + Validation            │
│  (Security, Data Processing)               │
└────────────────────────────────────────────┘
                    ▼
┌────────────────────────────────────────────┐
│         Data Access Layer                  │
│  Mongoose ODM                              │
│  (Schema, Models, Queries)                 │
└────────────────────────────────────────────┘
                    ▼
┌────────────────────────────────────────────┐
│         Data Storage Layer                 │
│  MongoDB (Local / Atlas)                   │
│  (NoSQL Document Database)                 │
└────────────────────────────────────────────┘
```

---

**This architecture ensures:**
- ✅ Scalability
- ✅ Security
- ✅ Maintainability
- ✅ Performance
- ✅ Data isolation
- ✅ Easy deployment
