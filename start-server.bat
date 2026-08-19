@echo off
echo ============================================
echo Starting Ganapati Mandal Backend Server
echo ============================================
echo.

cd backend

echo Checking .env file...
if not exist .env (
    echo Error: .env file not found!
    echo Please run setup.bat first.
    pause
    exit /b 1
)

echo Starting server...
echo Press Ctrl+C to stop the server
echo.

call npm start

pause
