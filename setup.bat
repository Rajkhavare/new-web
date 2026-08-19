@echo off
echo ============================================
echo Ganapati Mandal Management System - Setup
echo ============================================
echo.

cd backend

echo Step 1: Installing Node.js dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error: Failed to install dependencies
    pause
    exit /b 1
)
echo.

echo Step 2: Creating .env file...
if not exist .env (
    copy .env.example .env
    echo .env file created. Please edit it with your MongoDB connection string.
    echo.
    echo For local MongoDB, use:
    echo   MONGODB_URI=mongodb://localhost:27017/ganapati_mandal
    echo.
    echo For MongoDB Atlas, use:
    echo   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ganapati_mandal
    echo.
) else (
    echo .env file already exists. Skipping creation.
)
echo.

echo ============================================
echo Setup Complete!
echo ============================================
echo.
echo Next steps:
echo 1. Edit backend\.env file with your MongoDB connection string
echo 2. Make sure MongoDB is running (if using local)
echo 3. Run: start-server.bat
echo 4. Open index-mongodb.html in your browser
echo.
pause
