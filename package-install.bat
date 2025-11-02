@echo off
echo ========================================
echo Dopamine Trend Tracker - Setup Script
echo ========================================
echo.

echo [1/3] Installing npm packages...
call npm install --legacy-peer-deps
if %errorlevel% neq 0 (
    echo ERROR: npm install failed
    pause
    exit /b %errorlevel%
)
echo.

echo [2/3] Checking Android environment...
where adb >nul 2>nul
if %errorlevel% neq 0 (
    echo WARNING: Android SDK not found in PATH
    echo Please install Android Studio and configure ANDROID_HOME
    echo See SETUP.md for detailed instructions
) else (
    echo Android SDK found
)
echo.

echo [3/3] Setup complete!
echo.
echo Next steps:
echo 1. Start Metro bundler: npm start
echo 2. In a new terminal, run: npm run android
echo.
echo For detailed setup instructions, see SETUP.md
echo.
pause

