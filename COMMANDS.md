# Complete Command Reference

## 📦 Installation Commands

### Install Backend Dependencies
```cmd
cd C:\Users\RAJ\Downloads\ganapati\backend
npm install
```

This installs:
- express (^4.18.2)
- mongoose (^7.6.3)
- bcryptjs (^2.4.3)
- jsonwebtoken (^9.0.2)
- cors (^2.8.5)
- dotenv (^16.3.1)
- express-validator (^7.0.1)
- nodemon (^3.0.1) - dev dependency

## ⚙️ Configuration Commands

### Create .env file
```cmd
cd C:\Users\RAJ\Downloads\ganapati\backend
copy .env.example .env
notepad .env
```

### Edit .env with these values:

**For Local MongoDB:**
```env
MONGODB_URI=mongodb://localhost:27017/ganapati_mandal
JWT_SECRET=your_super_secret_jwt_key_change_this
PORT=5000
NODE_ENV=development
```

**For MongoDB Atlas:**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ganapati_mandal?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this
PORT=5000
NODE_ENV=production
```

## 🚀 Running Commands

### Start Backend Server (Production Mode)
```cmd
cd C:\Users\RAJ\Downloads\ganapati\backend
npm start
```

### Start Backend Server (Development Mode with Auto-restart)
```cmd
cd C:\Users\RAJ\Downloads\ganapati\backend
npm run dev
```

### Using Batch Files (Windows)
```cmd
# Setup (one-time)
C:\Users\RAJ\Downloads\ganapati\setup.bat

# Start server
C:\Users\RAJ\Downloads\ganapati\start-server.bat
```

## 🧪 Testing Commands

### Test Server Health
```cmd
curl http://localhost:5000/api/health
```

### Test Registration API
```cmd
curl -X POST http://localhost:5000/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"loginId\":\"testmandal\",\"password\":\"test1234\",\"groupName\":\"Test Ganapati Mandal\"}"
```

### Test Login API
```cmd
curl -X POST http://localhost:5000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"loginId\":\"testmandal\",\"password\":\"test1234\"}"
```

### Test Protected Route (after login)
```cmd
# First, login and copy the token from response
curl -X GET http://localhost:5000/api/user/data ^
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 🗄️ MongoDB Commands

### Start Local MongoDB (if not running as service)
```cmd
mongod
```

### Connect to MongoDB Shell
```cmd
mongosh
```

### View Databases
```javascript
show dbs
```

### Use Ganapati Database
```javascript
use ganapati_mandal
```

### View Collections
```javascript
show collections
```

### View Users
```javascript
db.users.find().pretty()
```

### Count Users
```javascript
db.users.countDocuments()
```

### Delete All Users (careful!)
```javascript
db.users.deleteMany({})
```

### Find Specific User
```javascript
db.users.findOne({loginId: "testmandal"})
```

## 🔧 Development Commands

### Install Single Package
```cmd
cd C:\Users\RAJ\Downloads\ganapati\backend
npm install package-name
```

### Install Dev Dependency
```cmd
npm install --save-dev package-name
```

### Update All Packages
```cmd
npm update
```

### Check for Security Vulnerabilities
```cmd
npm audit
```

### Fix Security Vulnerabilities
```cmd
npm audit fix
```

## 📝 Git Commands (if using version control)

### Initialize Git
```cmd
cd C:\Users\RAJ\Downloads\ganapati
git init
```

### Add All Files
```cmd
git add .
```

### Commit
```cmd
git commit -m "Initial MongoDB version"
```

### Create .gitignore
```cmd
echo node_modules/ > .gitignore
echo .env >> .gitignore
echo *.log >> .gitignore
```

## 🌐 Browser Testing

### Open Frontend
```cmd
# Open in default browser
start C:\Users\RAJ\Downloads\ganapati\index-mongodb.html

# Or open specific browser
start chrome C:\Users\RAJ\Downloads\ganapati\index-mongodb.html
start firefox C:\Users\RAJ\Downloads\ganapati\index-mongodb.html
```

## 🔍 Debugging Commands

### Check if Port 5000 is in use
```cmd
netstat -ano | findstr :5000
```

### Kill Process on Port 5000
```cmd
# Find PID first
netstat -ano | findstr :5000
# Then kill (replace PID with actual number)
taskkill /PID 1234 /F
```

### View Backend Logs
```cmd
cd C:\Users\RAJ\Downloads\ganapati\backend
type npm-debug.log
```

### Check Node Version
```cmd
node --version
```

### Check NPM Version
```cmd
npm --version
```

### Check MongoDB Version
```cmd
mongod --version
```

## 📊 MongoDB Atlas Commands

### Test Atlas Connection
```cmd
mongosh "mongodb+srv://cluster.mongodb.net/ganapati_mandal" --username your_username
```

## 🛑 Stop Commands

### Stop Backend Server
```
Press Ctrl + C in the terminal where server is running
```

### Stop MongoDB (if running manually)
```
Press Ctrl + C in the terminal where mongod is running
```

## 🔄 Restart Commands

### Restart Backend (if using nodemon)
```
Type 'rs' and press Enter in the terminal
```

### Full Restart
```cmd
# Stop server (Ctrl+C)
# Then restart
npm start
```

## 📦 Backup Commands

### Export Database
```cmd
mongodump --db=ganapati_mandal --out=C:\backup\ganapati
```

### Import Database
```cmd
mongorestore --db=ganapati_mandal C:\backup\ganapati\ganapati_mandal
```

### Export Single Collection
```cmd
mongoexport --db=ganapati_mandal --collection=users --out=users.json
```

### Import Single Collection
```cmd
mongoimport --db=ganapati_mandal --collection=users --file=users.json
```

## 🔐 Security Commands

### Generate Random JWT Secret
```cmd
# Using Node.js
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### Hash Password Manually (for testing)
```cmd
node -e "const bcrypt=require('bcryptjs');bcrypt.hash('mypassword',10).then(console.log)"
```

## 📱 Production Deployment Commands

### Set Production Environment
```cmd
set NODE_ENV=production
npm start
```

### Install Only Production Dependencies
```cmd
npm install --production
```

## 🎯 Quick Start (All-in-One)

```cmd
cd C:\Users\RAJ\Downloads\ganapati\backend
npm install
copy .env.example .env
notepad .env
npm start
```

Then open `index-mongodb.html` in browser.

---

**Pro Tip:** Save commonly used commands in a text file for quick reference!
