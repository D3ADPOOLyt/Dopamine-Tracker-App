#!/bin/bash

echo "========================================"
echo "Dopamine Trend Tracker - Setup Script"
echo "========================================"
echo ""

echo "[1/3] Installing npm packages..."
npm install --legacy-peer-deps
if [ $? -ne 0 ]; then
    echo "ERROR: npm install failed"
    exit 1
fi
echo ""

echo "[2/3] Checking Android environment..."
if ! command -v adb &> /dev/null; then
    echo "WARNING: Android SDK not found in PATH"
    echo "Please install Android Studio and configure ANDROID_HOME"
    echo "See SETUP.md for detailed instructions"
else
    echo "Android SDK found"
fi
echo ""

echo "[3/3] Setup complete!"
echo ""
echo "Next steps:"
echo "1. Start Metro bundler: npm start"
echo "2. In a new terminal, run: npm run android"
echo ""
echo "For detailed setup instructions, see SETUP.md"
echo ""

