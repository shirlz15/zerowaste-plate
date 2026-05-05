@echo off
REM ZeroWaste Plate - Startup Script for Windows

echo.
echo ====================================
echo  ZeroWaste Plate - Startup Script
echo ====================================
echo.

REM Check if Node.js is installed
node --version > nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please download and install from: https://nodejs.org
    pause
    exit /b 1
)

echo [OK] Node.js is installed
node --version
echo.

REM Ask user what to start
echo Choose what to start:
echo 1 - Backend only (npm run dev in backend)
echo 2 - Frontend only (npm start in donor-app)
echo 3 - Both Backend and Frontend (recommended)
echo.

set /p choice="Enter choice (1-3): "

if "%choice%"=="1" (
    echo.
    echo Starting Backend...
    cd d:\zerowaste-plate\backend
    call npm run dev
) else if "%choice%"=="2" (
    echo.
    echo Starting Frontend...
    cd d:\zerowaste-plate\donor-app
    call npm install
    call npm start
) else if "%choice%"=="3" (
    echo.
    echo Starting Backend in new window...
    cd d:\zerowaste-plate\backend
    start cmd /k "npm run dev"
    
    echo Waiting 3 seconds for backend to start...
    timeout /t 3 /nobreak
    
    echo.
    echo Starting Frontend...
    cd d:\zerowaste-plate\donor-app
    if not exist "node_modules" (
        echo Installing dependencies...
        call npm install
    )
    call npm start
) else (
    echo Invalid choice. Please run the script again.
    pause
    exit /b 1
)

pause