# VELOCITY Website - Deployment Guide

## Quick Start Deployment

The website is now production-ready with:
- ✅ Fixed CSS loading
- ✅ SEO optimized with meta tags
- ✅ Working /privacy and /terms routes
- ✅ Sitemap and robots.txt
- ✅ Client-side routing configured

## Files Ready for Deployment

All production files are in the `dist/` folder:
- `index.html` - Main HTML with SEO tags
- `assets/` - Optimized JS and CSS bundles
- `_redirects` - Netlify routing configuration
- `404.html` - Fallback for SPA routing
- `sitemap.xml` - Search engine sitemap
- `robots.txt` - Search engine instructions
- `favicon.svg` - Site icon

## Deployment Options

### Option 1: Netlify (Recommended - Easiest)

**Method A: Drag & Drop (2 minutes)**
1. Go to https://app.netlify.com/drop
2. Drag the entire `dist/` folder into the drop zone
3. Wait for deployment
4. Your site is live! ✨

**Method B: Netlify CLI**
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

**Why Netlify?**
- Automatic HTTPS
- Global CDN
- The `_redirects` file is already configured
- Free tier available

### Option 2: Vercel (Great for Teams)

```bash
# Install Vercel CLI (one time)
npm install -g vercel

# Deploy
vercel --prod
```

The `vercel.json` is already configured for proper routing.

### Option 3: AWS S3 + CloudFront (Scalable)

**Setup (One Time):**
1. Create an S3 bucket (e.g., `www.velocity.app`)
2. Enable static website hosting
3. Create CloudFront distribution pointing to the bucket
4. Configure Route53 or your DNS provider

**Deploy:**
```bash
# Upload files
aws s3 sync dist/ s3://www.velocity.app --delete --acl public-read

# Invalidate CloudFront cache
aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/*"
```

**CloudFront Configuration:**
- Set "Default Root Object" to `index.html`
- Add custom error response: 404 -> /index.html (for SPA routing)

### Option 4: Firebase Hosting

**Setup (One Time):**
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init hosting
```

When prompted:
- Public directory: `dist`
- Configure as single-page app: **Yes**
- Set up automatic builds: **No**

**Deploy:**
```bash
firebase deploy
```

### Option 5: GitHub Pages (Not Recommended)

GitHub Pages doesn't natively support client-side routing well. Use Netlify or Vercel instead.

## Custom Domain Setup

### Netlify
1. Go to Site Settings > Domain Management
2. Add custom domain: `www.velocity.app`
3. Configure DNS with your provider:
   ```
   Type: CNAME
   Name: www
   Value: your-site.netlify.app
   ```

### Vercel
1. Go to Project Settings > Domains
2. Add: `www.velocity.app`
3. Configure DNS:
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

### AWS CloudFront
1. Add alternate domain name in CloudFront distribution
2. Request SSL certificate in ACM
3. Update Route53 with CloudFront distribution URL

## Post-Deployment Checklist

After deploying, verify:

- [ ] Homepage loads at https://www.velocity.app/
- [ ] Privacy page works at https://www.velocity.app/privacy
- [ ] Terms page works at https://www.velocity.app/terms
- [ ] Navigation between pages works smoothly
- [ ] CSS is properly applied (neon lime theme visible)
- [ ] All fonts and icons load correctly
- [ ] Site works on mobile devices
- [ ] HTTPS is enabled (should happen automatically)

## Testing URLs

Test these routes after deployment:
1. `https://www.velocity.app/` - Home page
2. `https://www.velocity.app/privacy` - Privacy Policy
3. `https://www.velocity.app/terms` - Terms of Service
4. `https://www.velocity.app/random-404-page` - Should redirect to home

## SEO Verification

After deployment, verify SEO:

1. **Google Search Console**: Submit sitemap at `https://www.velocity.app/sitemap.xml`
2. **Meta Tags**: Use https://metatags.io/ to preview
3. **Lighthouse**: Run in Chrome DevTools (target 90+ scores)
4. **Mobile Friendly**: Test at https://search.google.com/test/mobile-friendly

## Troubleshooting

### CSS Not Loading
- Clear browser cache (Ctrl+F5 or Cmd+Shift+R)
- Verify `dist/assets/` contains CSS file
- Check browser console for 404 errors

### Routes Not Working (404 on /privacy or /terms)
- **Netlify**: Verify `_redirects` file is in dist/
- **Vercel**: Check `vercel.json` is in project root
- **AWS**: Add CloudFront error page rule
- **Firebase**: Ensure "rewrites" in firebase.json

### SEO Issues
- Verify meta tags in browser "View Source"
- Check `robots.txt` allows crawling
- Submit sitemap to Google Search Console
- Wait 24-48 hours for Google to crawl

## Performance Tips

The build is already optimized, but for even better performance:

1. **Enable Compression**: Most hosting providers do this automatically
2. **Add Cache Headers**: Configure in your hosting provider
3. **Use CDN**: Netlify and Vercel include this by default
4. **Monitor**: Use Google Analytics or similar

## Continuous Deployment (Optional)

Connect your Git repository for automatic deployments:

**Netlify:**
1. Go to https://app.netlify.com/
2. "New site from Git"
3. Connect repository
4. Build command: `npm run build`
5. Publish directory: `dist`

**Vercel:**
1. Go to https://vercel.com/new
2. Import Git repository
3. Framework preset: Vite
4. Root directory: `./`
5. Deploy!

## Support

For issues or questions:
- Email: dev@velocity.app
- Documentation: Check README.md
- Test locally: `npm run dev`

---

**Ready to deploy?** Just run `./deploy.bat` (Windows) or `./deploy.sh` (Mac/Linux) and follow the instructions!
