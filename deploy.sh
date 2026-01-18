#!/bin/bash

# VELOCITY Website Deployment Script
# This script builds and deploys the website

set -e

echo "🚀 Starting VELOCITY website deployment..."

# Build the project
echo "📦 Building production bundle..."
npm run build

echo "✅ Build complete!"
echo ""
echo "📁 The dist/ folder contains your production files."
echo ""
echo "Choose your deployment method:"
echo ""
echo "1️⃣  Netlify (Drag & Drop):"
echo "   → Go to https://app.netlify.com/drop"
echo "   → Drag the 'dist' folder"
echo ""
echo "2️⃣  Vercel:"
echo "   → npm install -g vercel"
echo "   → vercel --prod"
echo ""
echo "3️⃣  AWS S3 + CloudFront:"
echo "   → aws s3 sync dist/ s3://YOUR-BUCKET-NAME --delete"
echo "   → aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths \"/*\""
echo ""
echo "4️⃣  Firebase:"
echo "   → firebase deploy"
echo ""
echo "✨ Deployment ready!"
