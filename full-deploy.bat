@echo off
setlocal enabledelayedexpansion

echo.
echo ========================================
echo   Rotorua Ultra - Full Deploy
echo ========================================
echo.

cd /d "%~dp0"

echo [1/7] Checking prerequisites...
where git >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo ERROR: Git not found. Install from https://git-scm.com
    pause
    exit /b 1
)

where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo ERROR: Node.js not found. Install from https://nodejs.org
    pause
    exit /b 1
)

echo    ✓ Git found
echo    ✓ Node.js found

echo.
echo [2/7] Setting up Git...
if not exist ".git" (
    git init
)

if not exist ".gitignore" (
    echo node_modules/ > .gitignore
    echo .next/ >> .gitignore
    echo .env >> .gitignore
    echo .env.local >> .gitignore
    echo .vercel >> .gitignore
)

echo    ✓ Git ready

echo.
echo [3/7] Staging files...
git add -A
echo    ✓ Files staged

echo.
echo [4/7] Creating commit...
git commit -m "Rotorua Ultra-Guide - 3D map, Sanity CMS, premium UI" 2>nul
echo    ✓ Committed

echo.
echo ========================================
echo [5/7] GitHub Setup
echo ========================================
echo.
echo Please create a new repo at: https://github.com/new
echo Repo name: rotorua-ultra
echo IMPORTANT: Leave "Add a README" UNCHECKED
echo.
set /p GH_USER="Enter your GitHub username: "
set /p GH_TOKEN="Enter your GitHub Personal Access Token: "

if "%GH_USER%"=="" (
    echo ERROR: GitHub username required
    pause
    exit /b 1
)

echo.
echo [6/7] Pushing to GitHub...
git remote add origin https://%GH_USER%:%GH_TOKEN%@github.com/%GH_USER%/rotorua-ultra.git 2>nul
git branch -M main
git push -u origin main --force

if %ERRORLEVEL% neq 0 (
    echo ERROR: Failed to push to GitHub
    echo Check your token has "repo" permission
    pause
    exit /b 1
)

echo    ✓ Pushed to GitHub

echo.
echo [7/7] Deploying to Vercel...
echo.

vercel link --yes --token 2>nul
if %ERRORLEVEL% neq 0 (
    echo Creating new Vercel project...
)

echo.
echo Deploying...
vercel --yes --prod

echo.
echo ========================================
echo   DONE!
echo ========================================
echo.
echo Your site is now live!
echo Check your Vercel dashboard for the URL.
echo.
echo Next steps:
echo 1. Set up Sanity.io (free) at https://sanity.io
echo 2. Add your content at /studio
echo.
pause