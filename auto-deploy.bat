@echo off
setlocal

echo.
echo ========================================
echo   Rotorua Ultra - Auto Deploy
echo ========================================
echo.

cd /d "%~dp0"

echo [1/4] Preparing Git...

if not exist ".git" (
    git init
    git branch -M main
)

git add -A
git commit -m "Rotorua Ultra - Initial deploy" 2>nul

echo    ✓ Ready

echo.
echo [2/4] GitHub Setup
echo.
echo Go to: https://github.com/new
echo Create repo: rotorua-ultra (leave unchecked "Add a README")
echo.
set /p GH_USER="GitHub Username: "
set /p GH_TOKEN="GitHub Token (repo scope): "

if "%GH_USER%"=="" goto :error

echo.
echo [3/4] Pushing to GitHub...
git remote add origin https://%GH_USER%:%GH_TOKEN%@github.com/%GH_USER%/rotorua-ultra.git 2>nul
git push -u origin main --force

if %ERRORLEVEL% neq 0 (
    echo ERROR: Push failed. Check token has "repo" permission.
    pause
    exit /b 1
)

echo    ✓ Pushed

echo.
echo [4/4] Deploying to Vercel...
echo.
echo In a new terminal, run:
echo   vercel link --yes
echo   vercel --prod
echo.
echo OR go to https://vercel.com/import/git/github/%GH_USER%/rotorua-ultra
echo.

echo ========================================
echo   COMPLETE!
echo ========================================
echo.
echo 1. Now go to https://vercel.com
echo 2. Import your GitHub repo "rotorua-ultra"
echo 3. Click Deploy
echo.
echo Your site will be live in ~1 minute!
echo.
pause
exit /b 0

:error
echo ERROR: Username required
pause
exit /b 1