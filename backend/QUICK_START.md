# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies (2 minutes)

Open Command Prompt in the `backend` folder:

```cmd
cd C:\Users\RAJ\Downloads\ganapati\backend
npm install
```

### Step 2: Create .env File (1 minute)

Create a file named `.env` in the backend folder with this content:

```env
MONGODB_URI=mongodb://localhost:27017/ganapati_mandal
JWT_SECRET=replace_with_a_long_random_secret
PORT=5000
NODE_ENV=development
```

**OR** for MongoDB Atlas (cloud):

```env
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/ganapati_mandal?retryWrites=true&w=majority
JWT_SECRET=replace_with_a_long_random_secret
PORT=5000
NODE_ENV=production
```

### Step 3: Start MongoDB (if using local)

- **Windows**: MongoDB usually runs as a service automatically
- **Manual start**: Open another Command Prompt and run:
  ```cmd
  mongod
  ```

### Step 4: Start the Server (1 minute)

```cmd
npm start
```

You should see:
```
✅ MongoDB Connected: localhost
📊 Database: ganapati_mandal
🚀 Server running on port 5000
```

### Step 5: Test the API (30 seconds)

Open your browser and go to:
```
http://localhost:5000/api/health
```

You should see:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "..."
}
```

## ✅ You're Ready!

The backend is now running. Now open the frontend:

1. Navigate to `C:\Users\RAJ\Downloads\ganapati\`
2. Open `index-mongodb.html` in your browser
3. Register a new group
4. Start using the application!

## 🔄 Development Mode (Auto-restart)

For development, use nodemon which auto-restarts on file changes:

```cmd
npm run dev
```

## 📝 Quick Test Commands

### Test Registration
```cmd
curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d "{\"loginId\":\"test\",\"password\":\"test123\",\"groupName\":\"Test Mandal\"}"
```

### Test Login
```cmd
curl -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d "{\"loginId\":\"test\",\"password\":\"test123\"}"
```

## ❓ Troubleshooting

**Problem: MongoDB connection error**
- Solution: Make sure MongoDB is running
- Local: Start mongod service
- Atlas: Check your connection string and internet

**Problem: Port 5000 already in use**
- Solution: Change PORT=5001 in .env file

**Problem: npm install fails**
- Solution: Make sure you have Node.js installed
- Download from: https://nodejs.org/

## 📚 Next Steps

1. Read the full README.md for detailed documentation
2. Check INTEGRATION_GUIDE.md for frontend setup
3. Explore the API endpoints in routes/ folder

---

गणपती बाप्पा मोरया! 🙏
