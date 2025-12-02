@echo off
echo ========================================
echo Hall Booking System - Setup Script
echo St. Joseph's College Devagiri
echo ========================================
echo.

echo Step 1: Checking MongoDB...
mongod --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [!] MongoDB is NOT installed locally
    echo.
    echo Please choose an option:
    echo   A. Use MongoDB Atlas (Cloud - Free, No Installation)
    echo      Visit: https://www.mongodb.com/cloud/atlas/register
    echo.
    echo   B. Install MongoDB locally
    echo      Visit: https://www.mongodb.com/try/download/community
    echo.
    echo After setting up MongoDB, update backend\.env with your connection string
    echo.
) else (
    echo [OK] MongoDB is installed
    echo.
)

echo Step 2: Checking if backend dependencies are installed...
cd backend
if not exist "node_modules\" (
    echo [!] Installing backend dependencies...
    call npm install
) else (
    echo [OK] Backend dependencies installed
)
echo.

echo Step 3: Checking if frontend dependencies are installed...
cd ..\frontend
if not exist "node_modules\" (
    echo [!] Installing frontend dependencies...
    call npm install
) else (
    echo [OK] Frontend dependencies installed
)
cd ..
echo.

echo ========================================
echo Setup Check Complete!
echo ========================================
echo.
echo NEXT STEPS:
echo.
echo 1. Configure backend\.env file:
echo    - Set MONGODB_URI (local or Atlas)
echo    - Set EMAIL credentials (Gmail app password)
echo    - Update JWT_SECRET
echo.
echo 2. Seed database:
echo    cd backend
echo    npm run seed:halls
echo.
echo 3. Create admin account:
echo    npm run create:admin
echo.
echo 4. Start backend (Terminal 1):
echo    npm run dev
echo.
echo 5. Start frontend (Terminal 2):
echo    cd frontend
echo    npm run dev
echo.
echo See SETUP.md for detailed instructions!
echo.
pause
