# 🚀 Deployment Guide

## Vercel Deployment (Recommended)

### Prerequisites
- GitHub account
- Vercel account (free tier works, but **Pro plan required for Cron Jobs**)

### Step 1: Push to GitHub

```bash
# Initialize git repository (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Research Paper Aggregator"

# Create repository on GitHub and push
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/research-paper-aggregator.git
git push -u origin main
```

### Step 2: Deploy to Vercel

1. **Go to Vercel**: Visit [vercel.com](https://vercel.com) and sign in
2. **Import Project**: Click "Add New" → "Project"
3. **Select Repository**: Choose your GitHub repository
4. **Configure Project**:
   - Framework Preset: Next.js (auto-detected)
   - Root Directory: `./`
   - Build Command: `npm run build` (auto-filled)
   - Output Directory: `.next` (auto-filled)
5. **Click Deploy**: Vercel will build and deploy your app

### Step 3: Enable Cron Jobs

⚠️ **Important**: Cron Jobs require a **Vercel Pro plan** ($20/month)

1. Navigate to your project in Vercel Dashboard
2. Go to "Settings" → "Cron Jobs"
3. Verify the cron job from `vercel.json` is listed:
   - Path: `/api/fetch-papers`
   - Schedule: `0 0 * * *` (daily at midnight UTC)
4. Enable monitoring in "Functions" tab to see cron execution logs

### Step 4: Verify Deployment

1. Visit your deployed URL (e.g., `https://your-project.vercel.app`)
2. Test the API: `https://your-project.vercel.app/api/fetch-papers`
3. Check PWA installation on iPhone Safari

---

## Alternative: Deploy Without Cron Jobs (Free Tier)

If you don't need automatic daily updates, you can use Vercel's free tier:

1. Remove cron job configuration from `vercel.json`
2. Users can manually refresh papers using the "Refresh" button
3. Papers will be cached for 24 hours after first fetch

---

## Alternative Hosting Platforms

### Netlify

1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `.next`
4. Note: Cron jobs not natively supported, consider using external services like Zapier or IFTTT

### Railway

1. Connect GitHub repository
2. Framework auto-detected
3. Deploy automatically
4. Use Railway's Cron Jobs feature for scheduling

### Self-Hosted (VPS)

```bash
# Clone repository
git clone https://github.com/YOUR_USERNAME/research-paper-aggregator.git
cd research-paper-aggregator

# Install dependencies
npm install

# Build
npm run build

# Start with PM2
pm2 start npm --name "research-papers" -- start

# Setup cron job
crontab -e
# Add: 0 0 * * * curl https://yourdomain.com/api/fetch-papers
```

---

## Environment Configuration

### No environment variables needed!

The app uses public arXiv API with no authentication required.

---

## Custom Domain Setup (Vercel)

1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. SSL automatically provisioned

---

## Monitoring & Analytics

### Built-in Vercel Analytics

Add to `package.json`:
```json
"dependencies": {
  "@vercel/analytics": "^1.0.0"
}
```

Add to `src/pages/_app.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <Analytics />
    </>
  );
}
```

---

## Troubleshooting Deployment

### Build Fails

```bash
# Clear cache and rebuild locally
rm -rf .next node_modules
npm install
npm run build
```

### Cron Job Not Executing

1. Verify Pro plan is active
2. Check `vercel.json` syntax
3. View logs: Dashboard → Project → Functions → Cron Jobs
4. Test manually: `curl -X GET https://your-app.vercel.app/api/fetch-papers`

### PWA Not Working

1. Ensure HTTPS (automatic on Vercel)
2. Verify manifest.json is accessible
3. Check Service Worker registration
4. Test on real device (iOS Safari or Android Chrome)

---

## Performance Optimization

Already included:
- ✅ Static page generation
- ✅ API response caching
- ✅ Image optimization (if you add images)
- ✅ Code splitting
- ✅ Tailwind CSS purging

---

## Security Best Practices

- ✅ No API keys exposed
- ✅ HTTPS enforced
- ✅ Content Security Policy (add in next.config.mjs if needed)
- ✅ Rate limiting (handled by Vercel)

---

## Scaling Considerations

For high traffic:
1. Use Redis for caching instead of in-memory
2. Implement CDN for static assets
3. Add rate limiting to API routes
4. Consider edge functions for global distribution

---

## Cost Estimate

**Vercel Pro Plan**: $20/month
- Includes: Cron Jobs, Analytics, Priority Support
- Unlimited bandwidth and deployments
- Custom domains

**Free Alternatives**:
- Remove cron job → Use Vercel Free (Hobby)
- Trigger updates via external cron service

---

## Post-Deployment Checklist

- [ ] Site loads correctly
- [ ] API endpoint returns papers
- [ ] Dark/light mode works
- [ ] Filtering functions properly
- [ ] Search works
- [ ] PWA installs on iPhone
- [ ] Cron job executes (check logs)
- [ ] Custom domain configured (if applicable)
- [ ] Analytics tracking (if enabled)

---

🎉 **Congratulations!** Your Research Paper Aggregator is now live!

For support, check:
- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [arXiv API Help](https://arxiv.org/help/api)
