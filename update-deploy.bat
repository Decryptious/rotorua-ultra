@echo off
echo.
echo ========================================
echo   Rotorua Ultra - Update & Deploy
echo ========================================
echo.

cd /d "%~dp0"

echo [1/3] Committing changes...
git add -A
git commit -m "Update: %date% %time%" 2>nul
echo    ✓ Committed

echo.
echo [2/3] Pushing to GitHub...
git push origin main
echo    ✓ Pushed

echo.
echo [3/3] Deploying to Vercel...
vercel --prod --yes

echo.
echo ========================================
echo   DONE! Site updated!
echo ========================================
pause