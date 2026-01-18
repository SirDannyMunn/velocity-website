@echo off
REM VELOCITY Website Deployment Script for Windows

echo.
echo Starting VELOCITY website deployment...
echo.

REM Build the project
echo Building production bundle...
call npm run build

if %ERRORLEVEL% NEQ 0 (
    echo Error: Build failed!
    exit /b %ERRORLEVEL%
)

echo.
echo Build complete!
echo.
echo The dist/ folder contains your production files.
echo.
echo Choose your deployment method:
echo.
echo 1. Netlify (Drag and Drop):
echo    - Go to https://app.netlify.com/drop
echo    - Drag the 'dist' folder
echo.
echo 2. Vercel:
echo    - npm install -g vercel
echo    - vercel --prod
echo.
echo 3. AWS S3 + CloudFront:
echo    - aws s3 sync dist/ s3://YOUR-BUCKET-NAME --delete
echo    - aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
echo.
echo 4. Firebase:
echo    - firebase deploy
echo.
echo Deployment ready!
echo.
pause
