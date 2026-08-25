# Deployment Guide

## Quick Deploy Options

This is a static React application that can be deployed to any static hosting service.

### Option 1: Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Vercel auto-detects Vite configuration
5. Click "Deploy"

**Build Settings (Auto-detected):**
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

### Option 2: Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. "New site from Git"
4. Select your repository
5. Configure build:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

### Option 3: GitHub Pages

1. Install gh-pages:
   ```bash
   npm install -D gh-pages
   ```

2. Add to `package.json`:
   ```json
   {
     "homepage": "https://yourusername.github.io/bundle-builder",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

4. Enable GitHub Pages in repository settings

### Option 4: Docker

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:
```bash
docker build -t bundle-builder .
docker run -p 80:80 bundle-builder
```

### Option 5: AWS S3 + CloudFront

1. Build the project:
   ```bash
   npm run build
   ```

2. Create S3 bucket (enable static hosting)

3. Upload `dist/` contents to bucket

4. Create CloudFront distribution pointing to S3

5. Update DNS (optional)

## Environment Variables

Currently, this app doesn't use environment variables. If you add API endpoints:

1. Create `.env.production`:
   ```
   VITE_API_URL=https://api.example.com
   ```

2. Access in code:
   ```javascript
   const apiUrl = import.meta.env.VITE_API_URL
   ```

3. Update deployment platform with environment variables

## Build Optimization

### Analyzing Bundle Size

```bash
npm run build
```

Check output for bundle sizes. If too large:

1. **Code Splitting**
   ```javascript
   const ReviewPanel = lazy(() => import('./ReviewPanel'));
   ```

2. **Tree Shaking**
   - Already enabled in Vite
   - Import only what you use

3. **Image Optimization**
   - Use WebP format
   - Lazy load images
   - Use appropriate sizes

### Performance Checklist

- [ ] Minified JS/CSS (automatic in build)
- [ ] Gzip/Brotli compression (server config)
- [ ] CDN distribution (CloudFront, Vercel Edge, etc.)
- [ ] Service Worker (optional, for PWA)
- [ ] Lazy loading (optional, for code splitting)

## Custom Domain

### Vercel
1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as shown

### Netlify
1. Go to Domain Settings
2. Add custom domain
3. Follow DNS instructions

### CloudFlare (with any host)
1. Add site to CloudFlare
2. Update nameservers
3. Enable caching and optimization

## Monitoring

### Recommended Tools

- **Vercel Analytics** - Free, built-in
- **Google Analytics** - User tracking
- **Sentry** - Error tracking
- **LogRocket** - Session replay

### Adding Sentry

```bash
npm install @sentry/react
```

```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: "production"
});
```

## CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Build
      run: npm run build
    
    - name: Deploy to Vercel
      uses: amondnet/vercel-action@v20
      with:
        vercel-token: ${{ secrets.VERCEL_TOKEN }}
        vercel-org-id: ${{ secrets.ORG_ID }}
        vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## Rollback Strategy

### Vercel/Netlify
- Each deployment is immutable
- Use the dashboard to roll back to previous deployment
- Keep deployment history

### Manual Hosting
- Tag releases in Git
- Keep previous builds in separate folders
- Symlink to switch versions

## Health Checks

After deployment, verify:

1. **Homepage loads** - `https://your-domain.com`
2. **Assets load** - Check browser console for 404s
3. **Routing works** - If using React Router
4. **localStorage works** - Test "Save for later"
5. **Responsive design** - Test on mobile
6. **Performance** - Run Lighthouse audit

## Troubleshooting

### Blank page after deployment
- Check browser console for errors
- Verify `base` in `vite.config.js` matches hosting path
- Check if all assets loaded (network tab)

### 404 on refresh
- Configure server redirects for SPA
- Netlify: Add `_redirects` file
  ```
  /*    /index.html   200
  ```
- Vercel: Add `vercel.json`
  ```json
  {
    "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
  }
  ```

### Slow loading
- Enable gzip/brotli compression
- Add CDN
- Check bundle size (npm run build)
- Implement code splitting

## Security Checklist

- [ ] HTTPS enabled
- [ ] CSP headers configured (optional)
- [ ] No sensitive data in client code
- [ ] Dependencies up to date (npm audit)
- [ ] No API keys in source code

## Cost Estimates

### Free Tier Options
- **Vercel**: Free for personal projects, unlimited bandwidth
- **Netlify**: 100GB bandwidth/month free
- **GitHub Pages**: Free, unlimited sites

### Paid Options
- **AWS S3 + CloudFront**: ~$0.50-5/month for low traffic
- **DigitalOcean App Platform**: $5/month
- **Custom VPS**: $5-10/month

## Post-Deployment

1. **Test thoroughly** in production
2. **Monitor errors** with Sentry
3. **Track analytics** with GA
4. **Set up alerts** for downtime
5. **Document** the deployment process
6. **Share URL** with stakeholders

---

For any deployment issues, check the official documentation:
- [Vite Deployment](https://vitejs.dev/guide/static-deploy.html)
- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)
