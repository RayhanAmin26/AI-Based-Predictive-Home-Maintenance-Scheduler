@echo off
echo ========================================
echo GitHub Push Helper Script
echo ========================================
echo.
echo This script will help you push your code to GitHub
echo.
echo IMPORTANT: You will need to authenticate with GitHub
echo.
echo Option 1: Use a Personal Access Token
echo   - Go to: https://github.com/settings/tokens
echo   - Click "Generate new token (classic)"
echo   - Select scope: repo
echo   - Copy the token
echo.
echo Option 2: Use GitHub Desktop
echo   - Download from: https://desktop.github.com/
echo   - Sign in and add this repository
echo.
echo ========================================
echo.

cd /d "%~dp0"

echo Current directory: %CD%
echo.
echo Checking Git status...
git status
echo.
echo ========================================
echo.
echo Ready to push to GitHub!
echo.
echo When prompted:
echo   Username: RayhanAmin26
echo   Password: [Your Personal Access Token]
echo.
echo ========================================
echo.

pause

echo.
echo Pushing to GitHub...
echo.

git push -u origin main

echo.
echo ========================================
if %ERRORLEVEL% EQU 0 (
    echo SUCCESS! Your code has been pushed to GitHub!
    echo.
    echo View it at: https://github.com/RayhanAmin26/AI-Based-Predictive-Home-Maintenance-Scheduler
) else (
    echo FAILED! Please check the error message above.
    echo.
    echo Common solutions:
    echo 1. Make sure you're using a Personal Access Token, not your password
    echo 2. Check that the token has 'repo' permissions
    echo 3. Try using GitHub Desktop instead
)
echo ========================================
echo.

pause
