@echo off
setlocal enabledelayedexpansion

echo.
echo ========================================
echo   Rotorua Ultra - Deploy Script
echo ========================================
echo.

cd /d "%~dp0"

echo [1/6] Checking git installation...
where git >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo ERROR: Git is not installed. Please install Git first.
    echo Download from: https://git-scm.com
    pause
    exit /b 1
)
echo    ✓ Git found

echo.
echo [2/6] Initializing Git repository...
if exist ".git" (
    echo    ✓ Git repository already exists
) else (
    git init
    echo    ✓ Git repository initialized
)

echo.
echo [3/6] Checking for .gitignore...
if not exist ".gitignore" (
    echo # Dependencies
    echo node_modules/
    echo .next/
    echo out/
    echo 
    echo # Build output
    echo dist/
    echo build/
    echo 
    echo # Environment
    echo .env
    echo .env.local
    echo .env.production
    echo 
    echo # IDE
    echo .vscode/
    echo .idea/
    echo 
    echo # OS
    echo .DS_Store
    echo Thumbs.db
    > .gitignore
    echo    ✓ Created .gitignore
)

echo.
echo [4/6] Staging files...
git add -A
echo    ✓ Files staged

echo.
echo [5/6] Creating commit...
set /p commit_msg="Enter commit message (or press Enter for default): "
if "%commit_msg%"=="" set commit_msg=Initial commit - Rotorua Ultra-Guide built with 3D map and Sanity CMS

git commit -m "%commit_msg%"
echo    ✓ Commit created

echo.
echo ========================================
echo   GitHub Setup
echo ========================================
echo.
echo INSTRUCTIONS:
echo 1. Go to https://github.com/new
echo 2. Create a new repository named: rotorua-ultra
echo 3. Do NOT initialize with README (leave it empty)
echo 4. Click "Create Repository"
echo 5. Copy the "push an existing repository" commands
echo.
set /p github_url="Paste the GitHub repository URL (e.g., https://github.com/username/rotorua-ultra.git): "

if "%github_url%"=="" (
    echo ERROR: You must provide a GitHub repository URL
    pause
    exit /b 1
)

echo.
echo [6/6] Pushing to GitHub...
git remote add origin %github_url% 2>nul
git branch -M main
git push -u origin main

if %ERRORLEVEL% neq 0 (
    echo.
    echo ERROR: Failed to push to GitHub
    echo Please check your GitHub credentials and try again
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Vercel Setup
echo ========================================
echo.
echo SUCCESS! Code pushed to GitHub.
echo.
echo NOW TO DEPLOY TO VERCEL:
echo.
echo 1. Go to https://vercel.com
echo 2. Click "Add New..." > "Project"
echo 3. Import your "rotorua-ultra" GitHub repo
echo 4. Framework Preset: Next.js (auto-detected)
echo 5. Build Command: (leave as default)
echo 6. Output Directory: (leave as default)
echo 7. Click "Deploy"
echo.
echo ========================================
echo   Next Steps
echo ========================================
echo.
echo 1. Set up Sanity CMS:
echo    - Go to https://sanity.io and create free project
echo    - Copy your Project ID
echo    - Edit .env.local with your project ID
echo.
echo 2. Run locally:
echo    - npm run dev
echo    - Visit http://localhost:3000
echo.
echo 3. Access CMS:
echo    - Visit http://localhost:3000/studio
echo    - Add your places, lakes, and trails
echo.
echo ========================================
echo   Deploy Complete!
echo ========================================
echo.
pause