# Research Paper Aggregator

A modern, mobile-first PWA for aggregating and browsing the latest Computer Science research papers from arXiv. Built with Next.js, Tailwind CSS, and optimized for daily use by CS Master's students.

## 🚀 Features

- **3-Day Paper Coverage**: Fetches papers from current day and 2 previous days
- **Save Papers**: Bookmark interesting papers to read later (stored in localStorage)
- **Saved Papers View**: Dedicated section to view all your bookmarked papers
- **Daily Updates**: Automated cron job fetches fresh papers every day at 00:00 UTC
- **Smart Filtering**: Filter by AI, Software Engineering, LLM & ML, Algorithms, Computer Vision, or view saved papers
- **Real-time Search**: Instantly search through titles, abstracts, and authors
- **Dark/Light Mode**: Comfortable reading in any environment
- **PWA Support**: Install on iPhone with "Add to Home Screen" for native-like experience
- **Responsive Design**: Mobile-first, optimized for all screen sizes
- **Smooth Animations**: Powered by Framer Motion for delightful interactions
- **One-Click Access**: Open papers directly on arXiv with a single tap

## 📋 Tech Stack

- **Framework**: Next.js 14 (Pages Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Date Handling**: date-fns
- **XML Parsing**: xml2js
- **Deployment**: Vercel with Cron Jobs

## 🛠️ Installation

1. **Clone or navigate to the project**:
```bash
cd /Users/hoangtriet/Desktop/news-paper-everyday
```

2. **Install dependencies**:
```bash
npm install
```

3. **Run development server**:
```bash
npm run dev
```

4. **Open browser**:
Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Project Structure

```
news-paper-everyday/
├── src/
│   ├── components/
│   │   ├── Layout.tsx           # Main layout with dark mode toggle
│   │   ├── PaperCard.tsx        # Individual paper card component
│   │   ├── FilterBar.tsx        # Category filters and search
│   │   └── LoadingSkeleton.tsx  # Loading state placeholder
│   ├── pages/
│   │   ├── api/
│   │   │   └── fetch-papers.ts  # arXiv API integration
│   │   ├── _app.tsx             # App wrapper
│   │   ├── _document.tsx        # HTML document structure
│   │   └── index.tsx            # Main page
│   ├── styles/
│   │   └── globals.css          # Global styles and Tailwind
│   └── types/
│       └── paper.ts             # TypeScript interfaces
├── public/
│   ├── manifest.json            # PWA manifest
│   ├── icon-192x192.png         # PWA icon (192x192)
│   ├── icon-512x512.png         # PWA icon (512x512)
│   └── apple-touch-icon.png     # iOS home screen icon
├── vercel.json                  # Vercel config with cron job
├── tailwind.config.ts           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Dependencies
```

## 🔧 Configuration

### arXiv API Categories

The app fetches papers from these categories:
- `cs.AI` - Artificial Intelligence
- `cs.SE` - Software Engineering
- `cs.LG` - Machine Learning (includes LLMs)
- `cs.CL` - Computation and Language (NLP)
- `cs.DS` - Data Structures and Algorithms
- `cs.CV` - Computer Vision

Papers are fetched from the **last 3 days** (current day + 2 previous days).

To modify categories, edit [src/pages/api/fetch-papers.ts](src/pages/api/fetch-papers.ts):

```typescript
const CATEGORIES = ['cs.AI', 'cs.SE', 'cs.LG', 'cs.CL', 'cs.DS', 'cs.CV'];
```

To change the date range (default is 3 days):

```typescript
const DAYS_TO_FETCH = 3; // Current day + 2 previous days
```

### Saved Papers

Papers are saved to browser's **localStorage**, so they persist across sessions:

- **Save a paper**: Click the bookmark icon on any paper card
- **View saved papers**: Click the "Saved" filter tab
- **Remove from saved**: Click the bookmark icon again (now filled)
- **Data location**: Browser localStorage (not synced across devices)

To export/backup saved papers, run this in browser console:
```javascript
// Export saved papers
const saved = localStorage.getItem('savedPapers');
console.log(saved); // Copy this JSON

// Import saved papers
localStorage.setItem('savedPapers', 'PASTE_JSON_HERE');
```

### Cron Job Schedule

The cron job runs daily at 00:00 UTC. To change the schedule, edit [vercel.json](vercel.json):

```json
{
  "crons": [
    {
      "path": "/api/fetch-papers",
      "schedule": "0 0 * * *"  // Cron expression
    }
  ]
}
```

**Cron Format**: `minute hour day month dayOfWeek`
- `0 0 * * *` = Every day at midnight UTC
- `0 */6 * * *` = Every 6 hours
- `0 12 * * *` = Every day at noon UTC

## 🚢 Deployment on Vercel

1. **Push to GitHub**:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

2. **Deploy on Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Vercel will automatically detect Next.js configuration
   - Click "Deploy"

3. **Enable Cron Jobs**:
   - Cron jobs are automatically configured via `vercel.json`
   - Requires a **Pro plan** or higher on Vercel
   - View cron logs in Vercel Dashboard → Your Project → Functions

## 📱 PWA Installation (iPhone)

1. Open the deployed site in Safari on your iPhone
2. Tap the "Share" button (square with arrow)
3. Scroll down and tap "Add to Home Screen"
4. Name the app and tap "Add"
5. The app icon will appear on your home screen

## 🎨 Customization

### Change Theme Colors

Edit [tailwind.config.ts](tailwind.config.ts):

```typescript
theme: {
  extend: {
    colors: {
      primary: '#3B82F6',  // Your brand color
    },
  },
}
```

### Adjust Paper Card Limit

Edit [src/pages/api/fetch-papers.ts](src/pages/api/fetch-papers.ts):

```typescript
const MAX_RESULTS = 50;  // Change to your desired number
```

### Cache Duration

Edit [src/pages/api/fetch-papers.ts](src/pages/api/fetch-papers.ts):

```typescript
const CACHE_DURATION_MS = 24 * 60 * 60 * 1000;  // 24 hours in milliseconds
```

## 🧪 Development Commands

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type checking
npm run lint
```

## 📊 API Endpoints

### GET `/api/fetch-papers`

Fetches papers from arXiv or returns cached results.

**Response**:
```json
{
  "papers": [...],
  "cached": false,
  "timestamp": "2026-02-01T00:00:00.000Z"
}
```

**Headers**:
- `x-vercel-cron: 1` - Forces fresh fetch (used by cron job)

## 🔒 Environment Variables

No environment variables required! The app uses public arXiv API.

## 🐛 Troubleshooting

### Papers not loading

1. Check browser console for errors
2. Verify arXiv API is accessible: `http://export.arxiv.org/api/query?search_query=cat:cs.AI`
3. Clear browser cache and reload

### Cron job not running

1. Verify Vercel Pro plan is active
2. Check [vercel.json](vercel.json) syntax
3. View logs in Vercel Dashboard → Functions tab

### PWA not installing

1. Ensure site is served over HTTPS (automatic on Vercel)
2. Verify [manifest.json](public/manifest.json) is accessible
3. Use Safari on iOS (Chrome's "Add to Home Screen" works differently)

## 📄 License

MIT License - feel free to use this project for your studies and research!

## 🤝 Contributing

This is a personal project for academic use, but suggestions are welcome!

## 📧 Support

For issues or questions about arXiv API, visit [arXiv API Documentation](https://arxiv.org/help/api/).

---

Built with ❤️ for CS Master's students
