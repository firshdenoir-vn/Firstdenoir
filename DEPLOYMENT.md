# 🚀 LUXE SCENT - Deployment Guide

Complete guide for deploying your LUXE SCENT website to production platforms.

---

## 📋 Table of Contents

1. [Vercel (Recommended)](#vercel-recommended)
2. [Netlify](#netlify)
3. [AWS Amplify](#aws-amplify)
4. [GitHub Pages](#github-pages)
5. [Docker & Self-Hosting](#docker--self-hosting)
6. [CI/CD Pipeline](#cicd-pipeline)

---

## Vercel (Recommended)

Vercel is the optimal choice for Vite React projects. Fast deployments, edge functions, and zero-configuration setup.

### Option 1: Via Vercel Dashboard

1. **Create a Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub, GitLab, or Bitbucket

2. **Push Your Code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: LUXE SCENT website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/luxe-scent.git
   git push -u origin main
   ```

3. **Import Project in Vercel**
   - Click "Add New..." → "Project"
   - Select your GitHub repository
   - Click "Import"
   - Framework preset will auto-detect as Vite
   - Click "Deploy"

### Option 2: Via Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy from project directory
vercel

# Deploy to production
vercel --prod
```

### Environment Variables on Vercel

1. Go to your project settings
2. Navigate to "Environment Variables"
3. Add these variables:

```
VITE_APP_TITLE=LUXE SCENT
```

### Custom Domain

1. In Vercel Dashboard: Settings → Domains
2. Add your custom domain
3. Update DNS records at your domain registrar

```
Type: CNAME
Name: @
Value: cname.vercel.com

Type: CNAME
Name: www
Value: cname.vercel.com
```

### Auto-Deploy Updates

- Push to main branch → Automatic deployment
- Create preview with pull requests
- Rollback any version in one click

---

## Netlify

Alternative to Vercel with excellent DX and free tier.

### Prerequisites

- GitHub, GitLab, or Bitbucket account
- Project pushed to repository

### Deploy Steps

1. **Via Netlify UI**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Connect your Git provider
   - Select repository
   - Set build command: `npm run build`
   - Set publish directory: `dist`
   - Click "Deploy site"

2. **Via Netlify CLI**
   ```bash
   npm install -D netlify-cli
   netlify deploy --prod
   ```

### Environment Variables

Settings → Build & Deploy → Environment

```
VITE_APP_TITLE=LUXE SCENT
```

### Custom Domain

Domain settings → Add custom domain → Follow DNS instructions

### Netlify Functions (Optional)

Create `netlify/functions/contact.js` for serverless functions:

```javascript
exports.handler = async (event) => {
  const { name, email, message } = JSON.parse(event.body);
  
  // Send email notification
  // Save to database
  
  return {
    statusCode: 200,
    body: JSON.stringify({ success: true })
  };
};
```

---

## AWS Amplify

For advanced features and AWS ecosystem integration.

### Setup

1. **Install Amplify CLI**
   ```bash
   npm install -g @aws-amplify/cli
   amplify configure
   ```

2. **Initialize Project**
   ```bash
   amplify init
   # Follow prompts
   ```

3. **Build Configuration**
   - Amplify auto-detects Vite setup
   - Build command: `npm run build`
   - Build folder: `dist`

4. **Deploy**
   ```bash
   amplify publish
   ```

### Add Hosting

```bash
amplify add hosting
# Select "Hosting with Amplify Console"
# Confirm build settings
amplify publish
```

### Connect to Git

1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify)
2. Create new app → Connect repository
3. Select your GitHub/GitLab repo
4. Configure build settings
5. Deploy

---

## GitHub Pages

Free hosting directly from GitHub (static site only).

### Setup

1. **Update vite.config.ts**
   ```typescript
   import { defineConfig } from 'vite'
   import react from '@vitejs/plugin-react'

   export default defineConfig({
     plugins: [react()],
     base: '/luxe-scent/', // If deploying to subdirectory
   })
   ```

2. **Update package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/luxe-scent"
   }
   ```

3. **Create GitHub Actions Workflow**
   
   Create `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy to GitHub Pages

   on:
     push:
       branches: [main]

   jobs:
     build-and-deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         
         - name: Setup Node.js
           uses: actions/setup-node@v3
           with:
             node-version: '18'
         
         - name: Install dependencies
           run: npm install
         
         - name: Build
           run: npm run build
         
         - name: Deploy
           uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist
   ```

4. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Set source to "GitHub Actions"

---

## Docker & Self-Hosting

Deploy to your own server with Docker.

### Dockerfile

```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

### Docker Compose

```yaml
version: '3.8'
services:
  luxe-scent:
    build: .
    ports:
      - "3000:3000"
    environment:
      - VITE_APP_TITLE=LUXE SCENT
    restart: always
```

### Build and Deploy

```bash
# Build Docker image
docker build -t luxe-scent:latest .

# Run container
docker run -d -p 3000:3000 luxe-scent:latest

# With Docker Compose
docker-compose up -d
```

### Nginx Reverse Proxy

```nginx
server {
    listen 80;
    server_name luxescent.com www.luxescent.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # Cache static assets
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

---

## CI/CD Pipeline

### GitHub Actions for Automated Testing & Deployment

Create `.github/workflows/deploy.yml`:

```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test-and-build:
    runs-on: ubuntu-latest

    strategy:
      matrix:
        node-version: [18.x]

    steps:
      - uses: actions/checkout@v3

      - name: Use Node.js ${{ matrix.node-version }}
        uses: actions/setup-node@v3
        with:
          node-version: ${{ matrix.node-version }}
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run linter
        run: npm run lint

      - name: Type check
        run: npm run typecheck

      - name: Build
        run: npm run build

      - name: Cache build
        uses: actions/upload-artifact@v3
        with:
          name: dist
          path: dist/

  deploy-vercel:
    needs: test-and-build
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'

    steps:
      - uses: actions/checkout@v3

      - name: Deploy to Vercel
        uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          production: true
```

### Set Up GitHub Secrets

1. Go to Settings → Secrets and variables → Actions
2. Add these secrets:

```
VERCEL_TOKEN          # From vercel.com/account/tokens
VERCEL_ORG_ID        # Your Vercel organization ID
VERCEL_PROJECT_ID    # Your Vercel project ID
```

---

## Performance Optimization for Production

### Before Deploying:

1. **Test Production Build Locally**
   ```bash
   npm run build
   npm run preview
   ```

2. **Enable Compression**
   ```bash
   npm install -D compression
   ```

3. **Optimize Images**
   - Use modern formats (WebP, AVIF)
   - Compress images before uploading
   - Use image CDN services

4. **Enable Caching**
   - Cache-Control headers for static assets
   - Service Worker for offline support

5. **Monitor Performance**
   - Use WebPageTest
   - Google PageSpeed Insights
   - Lighthouse in DevTools

### Vercel Analytics

Enable automatic performance monitoring:

1. Install package:
   ```bash
   npm install @vercel/analytics @vercel/speed-insights
   ```

2. Add to `src/main.tsx`:
   ```typescript
   import { Analytics } from '@vercel/analytics/react';
   import { SpeedInsights } from '@vercel/speed-insights/react';

   <App />
   <Analytics />
   <SpeedInsights />
   ```

---

## Security Checklist

- [ ] Enable HTTPS (all platforms do this automatically)
- [ ] Set security headers in Vercel/Netlify settings
- [ ] Add Content Security Policy (CSP)
- [ ] Enable CORS if needed
- [ ] Keep dependencies updated: `npm audit`
- [ ] Review environment variables
- [ ] Add rate limiting for forms
- [ ] Implement proper error handling
- [ ] Regular security audits

### CSP Headers (Vercel)

Add to `vercel.json`:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Content-Security-Policy",
          "value": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'"
        }
      ]
    }
  ]
}
```

---

## Monitoring & Analytics

### Set Up Monitoring

1. **Error Tracking**: Sentry, LogRocket
2. **Analytics**: Google Analytics, Plausible
3. **Uptime**: Pingdom, UptimeRobot
4. **Performance**: New Relic, Datadog

### Add Google Analytics

```typescript
// In src/main.tsx
import ReactGA from "react-ga4";

ReactGA.initialize("G-XXXXXXXXXX");
ReactGA.send("pageview");
```

---

## Rollback & Disaster Recovery

### Vercel Rollback
- Deployments → Select previous version → Redeploy

### Netlify Rollback
- Deploy history → Click on previous deploy → Publish deploy

### Database Backups
- Set up automated daily backups
- Store in separate S3 bucket
- Test restore procedures monthly

---

## Troubleshooting Deployment

### Build Fails
```bash
# Clear cache
rm -rf node_modules dist
npm install
npm run build
```

### Blank Page on Production
- Check browser console for errors
- Verify base path in `vite.config.ts`
- Check if assets are loading correctly

### Routes Not Working
- Ensure router config is correct
- Check production build with `npm run preview`
- Verify deployment is serving SPA correctly

### Slow Performance
- Analyze bundle size: `npm install -D vite-plugin-visualizer`
- Check image sizes
- Enable gzip compression

---

## Next Steps

1. Choose a deployment platform
2. Follow the setup guide above
3. Deploy and test thoroughly
4. Set up monitoring
5. Monitor analytics and performance
6. Plan regular maintenance schedule

**Questions?** Check platform-specific documentation or contact support.

---

**Last Updated**: March 2, 2026
**Maintainer**: LUXE SCENT Team
