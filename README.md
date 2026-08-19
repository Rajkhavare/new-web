# Ganapati Mandal Management System

## MongoDB-Powered Full Stack Application

A full-stack web application for managing Ganapati Mandal activities, members, committees, donations, expenses, yearly records and reports.

## 🎯 Features Preserved

✅ All existing HTML, CSS, and UI design
✅ Complete Marathi text and navigation
✅ All forms and dashboard functionality
✅ Year-wise data management
✅ Members and amounts tracking
✅ Executive committee management
✅ Donations (cash and items)
✅ Expense groups and items
✅ Signature roles
✅ Report generation
✅ PDF/Print functionality
✅ Group and Ganpati logo upload
✅ Import/Export functionality

## 🚀 New Features

✨ MongoDB database storage (replaces localStorage)
✨ Secure JWT authentication
✨ Password hashing with bcrypt
✨ Multi-user support with data isolation
✨ RESTful API architecture
✨ Works with MongoDB Atlas (cloud) or local MongoDB

## 📁 Project Structure

```
ganapati/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── middleware/
│   │   └── auth.js            # JWT authentication middleware
│   ├── models/
│   │   └── User.js            # Mongoose User schema
│   ├── routes/
│   │   ├── auth.js            # Registration & login routes
│   │   └── user.js            # User data management routes
│   ├── .env.example           # Environment variables template
│   ├── .gitignore
│   ├── package.json
│   └── server.js              # Express server entry point
├── index.html                 # MongoDB-connected frontend
├── api-client.js              # Frontend API client helpers
└── README.md                  # This file
```

## 🛠️ Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB ODM
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables

### Frontend
- **HTML5** - Structure
- **CSS3** - Responsive styling
- **Vanilla JavaScript** - Logic
- **Chart.js** - Dashboard charts
- **Fetch API** - HTTP requests

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - Choose one:
  - **MongoDB Atlas** (cloud, free tier) - [Sign up](https://www.mongodb.com/cloud/atlas)
  - **MongoDB Community Edition** (local) - [Download](https://www.mongodb.com/try/download/community)
- **npm** (comes with Node.js)

## 🚀 Installation & Setup

### Step 1: Install Backend Dependencies

Open Command Prompt and navigate to the backend folder:

```cmd
cd C:\Users\RAJ\Downloads\ganapati\backend
npm install
```

This will install all required packages.

### Step 2: Configure Environment Variables

1. Copy the example environment file:

```cmd
copy .env.example .env
```

2. Edit the `.env` file with your preferred text editor:

```cmd
notepad .env
```

3. Configure the following variables:

**For Local MongoDB:**
```env
MONGODB_URI=mongodb://localhost:27017/ganapati_mandal
JWT_SECRET=your_super_secret_jwt_key_change_this
PORT=5000
NODE_ENV=development
```

**For MongoDB Atlas (Cloud):**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ganapati_mandal?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this
PORT=5000
NODE_ENV=production
```

Replace `username`, `password`, and `cluster` with your MongoDB Atlas credentials.


### Step 3: Set Up MongoDB

**Option A: Using Local MongoDB**

1. Install MongoDB Community Edition
2. Start MongoDB service:
   - Windows: MongoDB service usually starts automatically
   - Or manually: `mongod --dbpath C:\data\db`
3. Use the connection string: `mongodb://localhost:27017/ganapati_mandal`

**Option B: Using MongoDB Atlas (Cloud)**

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user (username and password)
4. Whitelist your IP address (or use 0.0.0.0/0 for testing)
5. Get your connection string from "Connect" → "Connect your application"
6. Replace `<password>` in connection string with your database user password

### Step 4: Start the Backend Server

From the backend directory:

```cmd
cd C:\Users\RAJ\Downloads\ganapati\backend
npm start
```

For development with auto-restart on file changes:

```cmd
npm run dev
```

You should see:
```
✅ MongoDB Connected: ...
📊 Database: ganapati_mandal
🚀 Server running on port 5000
```

### Step 5: Open the Frontend

1. Navigate to the ganapati folder:
```cmd
cd C:\Users\RAJ\Downloads\ganapati
```

2. Open `index.html` in your web browser:
   - Double-click the file, or
   - Right-click → Open with → Your browser

3. The application should now be connected to the MongoDB backend!

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new group
- `POST /api/auth/login` - Login

### User Data Management
- `GET /api/user/data` - Get all user data
- `PUT /api/user/data` - Update complete user data
- `POST /api/user/members` - Add master member
- `DELETE /api/user/members/:name` - Remove member
- `POST /api/user/years` - Add new year
- `DELETE /api/user/years/:year` - Delete year
- `PUT /api/user/years/:year` - Update year data

### Health Check
- `GET /api/health` - Server health check

## 📊 Database Schema

### User Collection

```javascript
{
  loginId: String (unique, lowercase),
  password: String (hashed with bcrypt),
  groupName: String,
  masterMembers: [String],
  records: Map<year, {
    group: {
      est: String,
      prevBalancePrincipal: Number,
      prevBalanceInterest: Number,
      prevBalance: Number,
      moto: String,
      groupLogo: String (base64),
      ganpatiLogo: String (base64),
      ganpatiDonorName: String,
      fontStyle: String
    },
    membersAmounts: Map<name, Number|String>,
    committee: [{name, role}],
    donations: [{donorName, type, amount, itemName, itemValue}],
    expenseGroups: Map<groupName, [{name, a1, a2, total}]>,
    signRoles: [String]
  }>,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Security Features

- **Password Hashing**: Passwords are hashed using bcrypt (10 salt rounds)
- **JWT Authentication**: Secure token-based authentication
- **Data Isolation**: Each Ganpati Mandal can only access their own data
- **Token Expiry**: JWT tokens expire after 7 days
- **CORS Protection**: Configurable cross-origin resource sharing
- **Input Validation**: Server-side validation using express-validator

## 🔄 Migration from localStorage

If you have existing data in the old `index.html` (localStorage version):

1. Open the old `index.html`
2. Login to your account
3. Click "Export All (JSON)" button
4. Save the JSON file
5. Open the current `index.html`
6. Register a new account (or login if already registered)
7. Click "Import JSON" button
8. Select your exported JSON file

Your data will be imported to MongoDB!


## 🧪 Testing the Application

### Test Backend API

1. Check if server is running:
```cmd
curl http://localhost:5000/api/health
```

2. Test registration:
```cmd
curl -X POST http://localhost:5000/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"loginId\":\"test123\",\"password\":\"test1234\",\"groupName\":\"Test Mandal\"}"
```

3. Test login:
```cmd
curl -X POST http://localhost:5000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"loginId\":\"test123\",\"password\":\"test1234\"}"
```

### Test Frontend

1. Open `index.html` in browser
2. Register a new group
3. Login with credentials
4. Add a new year
5. Add members, committee, donations, expenses
6. Generate report
7. Test Print/PDF functionality

## 📱 Usage

1. **Registration**: Create a new Ganpati Mandal account
2. **Login**: Access your mandal's dashboard
3. **Add Year**: Create records for a specific year
4. **Group Info**: Add logo, moto, establishment year
5. **Members**: Add master members list with amounts
6. **Committee**: Assign roles to committee members
7. **Donations**: Track cash and item donations
8. **Expenses**: Organize expenses by groups
9. **Signatures**: Add signature roles for reports
10. **Report**: Generate and print comprehensive report
11. **Export/Import**: Backup and restore data

## 🔧 Troubleshooting

### Backend won't start

**Problem**: MongoDB connection error
**Solution**: 
- Check if MongoDB is running (local)
- Verify connection string in `.env`
- Check network connectivity (Atlas)
- Verify IP whitelist (Atlas)

**Problem**: Port 5000 already in use
**Solution**: Change PORT in `.env` file and update API_BASE_URL in frontend

### Frontend can't connect to backend

**Problem**: CORS errors
**Solution**: Backend already has CORS enabled for all origins

**Problem**: 401 Unauthorized
**Solution**: Login again to get a fresh JWT token

### Data not saving

**Problem**: Changes not persisted
**Solution**: 
- Check browser console for errors
- Verify backend is running
- Check JWT token is valid
- Refresh user data after operations

## 🚀 Production Deployment

### Backend Deployment (Example: Heroku)

1. Create `Procfile`:
```
web: node server.js
```

2. Push to Heroku:
```cmd
git init
git add .
git commit -m "Initial commit"
heroku create your-app-name
git push heroku main
```

3. Set environment variables:
```cmd
heroku config:set MONGODB_URI=your_atlas_connection_string
heroku config:set JWT_SECRET=your_secret_key
heroku config:set NODE_ENV=production
```

### Frontend Deployment

1. Update `API_BASE_URL` in `api-client.js` to your backend URL
2. Deploy to:
   - GitHub Pages
   - Netlify
   - Vercel
   - Any static hosting service

## 📝 Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/ganapati_mandal` |
| `JWT_SECRET` | Secret key for JWT tokens | `my_super_secret_key_12345` |
| `PORT` | Server port number | `5000` |
| `NODE_ENV` | Environment mode | `development` or `production` |

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section
2. Review MongoDB and Node.js documentation
3. Check browser console for frontend errors
4. Check server logs for backend errors

## 📄 License

MIT License - Feel free to use and modify for your Ganpati Mandal!

## 🙏 Credits

Original localStorage version preserved with all features intact.
MongoDB integration maintains complete backward compatibility.

---

**Made with ❤️ for Ganpati Mandals**

गणपती बाप्पा मोरया! 🙏
