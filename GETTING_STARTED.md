# 🚀 Getting Started - 5 Minute Guide

## ✅ Current Status

Your Research Paper Aggregator is **fully built and running**!

🌐 **Development Server**: http://localhost:3001 (already running)

---

## 📋 Quick Navigation

| Document | Purpose |
|----------|---------|
| [README.md](README.md) | Complete project documentation |
| [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) | Quick summary & overview |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Deploy to Vercel guide |
| [DEVELOPMENT.md](DEVELOPMENT.md) | Development tips & notes |

---

## ⚡ Quick Commands

```bash
# Start development (if not running)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Clean rebuild
rm -rf .next node_modules && npm install && npm run build
```

---

## 🎯 Test Your App (Checklist)

Visit http://localhost:3001 and test:

### Basic Functionality
- [ ] Papers load on page load
- [ ] Click "Refresh" button works
- [ ] Last updated timestamp shows

### Filtering
- [ ] Click "All Papers" shows all papers
- [ ] Click "AI" shows only AI papers
- [ ] Click "Software Eng" shows only SE papers
- [ ] Click "ML" shows only ML papers
- [ ] Click "Algorithms" shows only algorithm papers

### Search
- [ ] Type in search box filters results
- [ ] Search works for titles
- [ ] Search works for author names
- [ ] Clear search shows all papers again

### UI/UX
- [ ] Dark mode toggle (moon/sun icon) works
- [ ] Cards have smooth hover effect
- [ ] Clicking a card opens arXiv PDF in new tab
- [ ] Mobile view looks good (resize browser)
- [ ] Loading skeleton appears during fetch

### PWA (Production Only)
- [ ] Deploy to Vercel (HTTPS required)
- [ ] Open in iPhone Safari
- [ ] Share → Add to Home Screen
- [ ] App icon appears on home screen

---

## 🌐 Test API Directly

```bash
# Open new terminal
curl http://localhost:3001/api/fetch-papers

# Or visit in browser
# http://localhost:3001/api/fetch-papers
```

Expected response:
```json
{
  "papers": [...],
  "cached": false,
  "timestamp": "2026-02-01T..."
}
```

---

## 🚀 Deploy to Vercel (Production)

### Step 1: Create GitHub Repository

```bash
cd /Users/hoangtriet/Desktop/news-paper-everyday

# Initialize git (if not done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Research Paper Aggregator"

# Create repo on GitHub then:
git remote add origin https://github.com/YOUR_USERNAME/research-paper-aggregator.git
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "Add New" → "Project"
4. Import your repository
5. Click "Deploy" (no config needed!)
6. Wait 2-3 minutes
7. Visit your live URL!

### Step 3: Enable Cron Jobs

⚠️ **Requires Vercel Pro** ($20/month)

1. Go to Vercel Dashboard
2. Select your project
3. Settings → Cron Jobs
4. Verify cron job is listed:
   - Path: `/api/fetch-papers`
   - Schedule: `0 0 * * *` (daily at midnight UTC)

**Don't want to pay?** Remove `vercel.json` and use manual refresh button instead!

---

## 📱 Install as PWA (iPhone)

**Requirements**: Deployed on Vercel (HTTPS required)

1. Open your Vercel URL in Safari
2. Tap Share button (square with arrow)
3. Scroll down, tap "Add to Home Screen"
4. Name it "Research Papers"
5. Tap "Add"
6. Icon appears on home screen!

---

## 🎨 Customize Your App

### Change Number of Papers

[src/pages/api/fetch-papers.ts](src/pages/api/fetch-papers.ts) line 8:
```typescript
const MAX_RESULTS = 50; // Change to 100, 200, etc.
```

### Add More Categories

[src/pages/api/fetch-papers.ts](src/pages/api/fetch-papers.ts) line 7:
```typescript
const CATEGORIES = [
  'cs.AI',   // AI
  'cs.SE',   // Software Engineering  
  'cs.LG',   // Machine Learning
  'cs.CL',   // Natural Language Processing
  'cs.DS',   // Algorithms
  'cs.CR',   // 👈 ADD: Cryptography
  'cs.CV',   // 👈 ADD: Computer Vision
];
```

Then update [src/components/FilterBar.tsx](src/components/FilterBar.tsx) line 11:
```typescript
const filters = [
  { id: 'all', label: 'All Papers', emoji: '📚' },
  { id: 'cs.AI', label: 'AI', emoji: '🤖' },
  { id: 'cs.SE', label: 'Software Eng', emoji: '💻' },
  { id: 'cs.LG', label: 'ML', emoji: '🧠' },
  { id: 'cs.DS', label: 'Algorithms', emoji: '⚡' },
  { id: 'cs.CR', label: 'Cryptography', emoji: '🔐' }, // 👈 ADD
  { id: 'cs.CV', label: 'Vision', emoji: '👁️' },      // 👈 ADD
];
```

### Change Theme Colors

[tailwind.config.ts](tailwind.config.ts):
```typescript
extend: {
  colors: {
    primary: '#your-color-here',
  },
}
```

### Adjust Cron Schedule

[vercel.json](vercel.json):
```json
{
  "crons": [{
    "path": "/api/fetch-papers",
    "schedule": "0 */6 * * *"  // Every 6 hours
  }]
}
```

Cron syntax: `minute hour day month dayOfWeek`
- `0 0 * * *` = Daily at midnight
- `0 */6 * * *` = Every 6 hours
- `0 12 * * *` = Daily at noon
- `0 0 * * 1` = Every Monday at midnight

---

## 🐛 Troubleshooting

### Papers Not Loading

1. Check browser console (F12)
2. Verify API works: http://localhost:3001/api/fetch-papers
3. Check arXiv API status: https://status.arxiv.org/

### Port Already in Use

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3002
```

### Dark Mode Not Working

1. Check browser console for errors
2. Clear localStorage: Browser DevTools → Application → Local Storage → Clear
3. Hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)

### Build Fails

```bash
# Clear everything and rebuild
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

---

## 📚 Learning Resources

### Next.js
- [Next.js Tutorial](https://nextjs.org/learn)
- [Pages Router Docs](https://nextjs.org/docs/pages)

### TypeScript
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)

### Tailwind CSS
- [Tailwind Docs](https://tailwindcss.com/docs)
- [Tailwind UI Components](https://tailwindui.com/components)

### arXiv API
- [API User Manual](https://arxiv.org/help/api/user-manual)
- [Category Taxonomy](https://arxiv.org/category_taxonomy)

---

## 🎯 Next Steps

### Immediate (5 minutes)
1. ✅ Test app locally → http://localhost:3001
2. ✅ Try all filters and search
3. ✅ Toggle dark mode
4. ✅ Click a paper card

### Short Term (Today)
1. 📝 Push to GitHub
2. 🚀 Deploy to Vercel
3. 📱 Test on your phone
4. 🎨 Customize colors/theme

### Long Term (This Week)
1. 🔔 Setup cron job (if Pro plan)
2. 📲 Install as PWA on iPhone
3. 👥 Share with classmates
4. ⭐ Add to your portfolio

---

## ✨ Features You Got

✅ **Backend**
- arXiv API integration
- XML parsing
- 24-hour caching
- Vercel Cron Job ready

✅ **Frontend**
- Modern Daily.dev style
- Responsive grid layout
- Dark/light mode
- Filter by category
- Real-time search
- Smooth animations

✅ **Mobile**
- Mobile-first design
- PWA manifest
- iOS optimized
- Touch-friendly
- Add to Home Screen

✅ **Developer Experience**
- TypeScript
- ESLint
- Prettier config
- Full documentation
- Quick start script

---

## 🎉 You're Ready!

**Status**: ✅ Fully functional and ready to use

**Local App**: http://localhost:3001

**Next Action**: Test everything, then deploy to Vercel!

---

## 💬 Need Help?

Check these files:
- 📖 [README.md](README.md) - Complete docs
- 🚀 [DEPLOYMENT.md](DEPLOYMENT.md) - Deploy guide
- 🔧 [DEVELOPMENT.md](DEVELOPMENT.md) - Dev notes

**Have fun researching!** 🎓📚
