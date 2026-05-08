@echo off
echo.
echo ========================================
echo   Rotorua Ultra - Quick Deploy
echo ========================================
echo.

cd /d "%~dp0"

echo Checking Git...
git status >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo Initializing Git...
    git init
)

echo.
echo Staging all files...
git add -A

echo.
echo Committing...
git commit -m "Rotorua Ultra-Guide - Initial deploy with 3D map and Sanity CMS"

echo.
echo ========================================
echo PASTE YOUR GITHUB REPO URL
echo.
echo 1. Go to: https://github.com/new
echo 2. Create repo "rotorua-ultra" (leave empty, no README)
echo 3. Copy the "https://github.com/username/rotorua-ultra.git" URL
echo.
echo ========================================
echo.

set /p REPO_URL="Paste GitHub URL here: "

echo.
echo Pushing to GitHub...
git remote add origin %REPO_URL% 2>nul
git branch -M main
git push -u origin main

echo.
echo ========================================
echo DONE! Now deploy to Vercel:
echo.
echo 1. Go to: https://vercel.com
echo 2. Add New > Project
echo 3. Import "rotorua-ultra"
echo 4. Click Deploy!
echo.
echo ========================================
pause