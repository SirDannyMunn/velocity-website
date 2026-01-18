# VELOCITY Website

A modern, SEO-optimized marketing website for VELOCITY - the next-generation social media scheduler.

## Features

- ✅ Fully responsive design
- ✅ SEO optimized with React Helmet
- ✅ Client-side routing with React Router
- ✅ Proper /terms and /privacy routes
- ✅ Optimized CSS and JavaScript bundles
- ✅ Dark theme with neon accents

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

## Build

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## Deployment

The site is configured to work with multiple hosting providers:

### Netlify
Simply drag and drop the `dist/` folder to Netlify, or connect your Git repository. The `_redirects` file is included for proper routing.

### Vercel
```bash
npm install -g vercel
vercel --prod
```
Or connect your Git repository on vercel.com. The `vercel.json` is configured for proper routing.

### AWS S3 + CloudFront
```bash
aws s3 sync dist/ s3://your-bucket-name --delete
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

### GitHub Pages
Not recommended due to routing limitations with React Router.

### Firebase Hosting
```bash
firebase deploy
```

## Routes

- `/` - Home page
- `/privacy` - Privacy Policy
- `/terms` - Terms of Service

## SEO Features

- ✅ Dynamic meta tags with React Helmet
- ✅ Open Graph tags for social sharing
- ✅ Twitter Card support
- ✅ Structured data (JSON-LD)
- ✅ Canonical URLs
- ✅ Sitemap ready
- ✅ Robots.txt friendly

## Technology Stack

- React 18
- React Router DOM
- React Helmet Async
- Framer Motion (animations)
- Lucide React (icons)
- Vite (build tool)
