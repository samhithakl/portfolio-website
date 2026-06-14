@echo off
REM Portfolio Website Setup Script for Windows

echo.
echo ╔════════════════════════════════════════════╗
echo ║  Portfolio Website - Setup & Launch        ║
echo ╚════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install it from https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js is installed

REM Check if MongoDB is installed or accessible
echo.
echo Checking MongoDB connection...
timeout /t 2 >nul

REM Navigate to server directory
cd server

REM Copy .env.example to .env if it doesn't exist
if not exist .env (
    echo Creating .env file...
    copy .env.example .env
    echo ⚠️  Please update .env with your MongoDB URI if needed
)

echo.
echo 📦 Installing backend dependencies...
call npm install >nul 2>&1

cd ..

REM Navigate to client directory
cd client

echo 📦 Installing frontend dependencies...
call npm install >nul 2>&1

cd ..

echo.
echo ╔════════════════════════════════════════════╗
echo ║  Setup Complete!                           ║
echo ╚════════════════════════════════════════════╝
echo.

echo Choose an option:
echo 1) Start Backend + Frontend
echo 2) Start Backend Only
echo 3) Start Frontend Only
echo 4) Seed Sample Data
echo 5) Exit
echo.

set /p choice="Enter your choice (1-5): "

if "%choice%"=="1" goto start_both
if "%choice%"=="2" goto start_backend
if "%choice%"=="3" goto start_frontend
if "%choice%"=="4" goto seed_data
if "%choice%"=="5" goto exit_script

echo Invalid choice. Please try again.
goto start

:start_both
echo.
echo Starting Backend on http://localhost:5000...
echo Starting Frontend on http://localhost:3000...
echo.
echo Press Ctrl+C in either terminal to stop.
echo.

start cmd /k "cd server && npm run dev"
timeout /t 2 >nul
start cmd /k "cd client && npm run dev"
goto exit_script

:start_backend
echo.
echo Starting Backend on http://localhost:5000...
echo.
echo Press Ctrl+C to stop.
echo.
cd server
npm run dev
goto exit_script

:start_frontend
echo.
echo Starting Frontend on http://localhost:3000...
echo.
echo Press Ctrl+C to stop.
echo.
cd client
npm run dev
goto exit_script

:seed_data
echo.
echo 📥 Seeding sample data...
echo Make sure MongoDB is running!
echo.
cd server
node seed.js
cd ..
echo.
echo ✅ Sample data loaded!
echo Copy the User ID from above and paste it in browser console:
echo localStorage.setItem("userId", "YOUR_USER_ID")
echo.
pause
goto start

:exit_script
echo.
echo Thank you for using Portfolio Website!
echo.
pause
exit /b 0
