# Development Notes

## Quick Start Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev
# → Open http://localhost:3000

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

---

## Component Architecture

### Layout.tsx
- Main app wrapper
- Dark/light mode toggle
- Sticky header
- Footer with metadata

### PaperCard.tsx
- Individual paper display
- Category badges with color coding
- Truncated abstracts (3 lines)
- Click → Opens PDF in new tab
- Hover animations

### FilterBar.tsx
- Category filter tabs
- Search input
- Active state styling
- Smooth transitions

### LoadingSkeleton.tsx
- Placeholder during data fetch
- Matches card layout
- Pulsing animation

---

## API Route Details

### `/api/fetch-papers`

**Caching Strategy**:
- In-memory cache (production should use Redis/database)
- 24-hour cache duration
- Force refresh on cron execution (`x-vercel-cron` header)

**Query Parameters**: None (categories hardcoded)

**Response Schema**:
```typescript
{
  papers: ArxivPaper[];
  cached: boolean;
  timestamp: string; // ISO 8601
}
```

**Error Handling**:
- 500 on arXiv API failure
- Falls back to cached data if available
- Logs errors to console

---

## State Management

Uses React hooks (no external state library):
- `useState` for local state
- `useEffect` for data fetching
- `useMemo` for filtered data (performance optimization)

---

## Styling Approach

**Tailwind Utilities**:
- Mobile-first responsive design
- Dark mode via `dark:` prefix
- Custom color variables in `globals.css`
- Hover states on interactive elements

**Animations**:
- Framer Motion for enter/exit
- Tailwind transitions for hovers
- Staggered card animations (delay based on index)

---

## TypeScript Types

All types defined in `src/types/paper.ts`:
```typescript
interface ArxivPaper {
  id: string;
  title: string;
  authors: string[];
  abstract: string;
  categories: string[];
  published: string;
  link: string;
  pdfLink: string;
}
```

---

## Performance Optimizations

1. **Static Generation**: Home page pre-rendered at build time
2. **Memoization**: `useMemo` for filtered papers
3. **Code Splitting**: Automatic with Next.js
4. **Image Optimization**: Icons as SVG (small size)
5. **CSS Purging**: Tailwind removes unused styles
6. **API Caching**: Reduces arXiv API calls

---

## Mobile Optimization

- Viewport meta tag for proper scaling
- Touch-friendly tap targets (48px minimum)
- Horizontal scroll for filter tabs on small screens
- Line clamping for long text
- PWA manifest for installation

---

## Dark Mode Implementation

**System Detection**:
```typescript
const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
```

**Persistence**:
- Stores preference in `localStorage`
- Applies on mount to prevent flash

**Toggle**:
- Button in header
- Adds/removes `dark` class on `<html>`

---

## Category Mapping

```typescript
const categoryColors = {
  'cs.AI': 'purple',
  'cs.SE': 'blue',
  'cs.LG': 'green',
  'cs.CL': 'orange',
  'cs.DS': 'pink',
};

const categoryNames = {
  'cs.AI': 'Artificial Intelligence',
  'cs.SE': 'Software Engineering',
  'cs.LG': 'Machine Learning',
  'cs.CL': 'Computation & Language',
  'cs.DS': 'Data Structures & Algorithms',
};
```

---

## Future Enhancements

### Potential Features
- [ ] User accounts & saved papers
- [ ] Email notifications for new papers
- [ ] Advanced search filters (date range, specific authors)
- [ ] RSS feed generation
- [ ] Export to BibTeX
- [ ] Related papers recommendations
- [ ] Citation count integration
- [ ] Collaborative reading lists

### Technical Improvements
- [ ] Redis for persistent caching
- [ ] Rate limiting on API routes
- [ ] Server-side pagination
- [ ] Infinite scroll
- [ ] Offline support (Service Worker)
- [ ] Push notifications
- [ ] A/B testing framework

---

## Testing Strategy

### Manual Testing Checklist
- [ ] API returns papers
- [ ] Filters work correctly
- [ ] Search matches titles/abstracts/authors
- [ ] Cards open correct PDF links
- [ ] Dark mode toggles properly
- [ ] Responsive on mobile/tablet/desktop
- [ ] PWA installs correctly
- [ ] Loading states display
- [ ] Error states handled gracefully

### Automated Testing (Future)
```bash
# Unit tests with Jest
npm run test

# E2E tests with Playwright
npm run test:e2e
```

---

## Common Issues & Solutions

### Issue: Papers not loading
**Solution**: Check arXiv API status, verify internet connection

### Issue: Dark mode not persisting
**Solution**: Check `localStorage` permissions in browser

### Issue: PWA not installing
**Solution**: Ensure HTTPS, verify manifest.json, check browser console

### Issue: Cron job not running
**Solution**: Verify Vercel Pro plan, check function logs

---

## Debugging Tips

**API Issues**:
```bash
# Test arXiv API directly
curl "http://export.arxiv.org/api/query?search_query=cat:cs.AI&max_results=5"

# Test local API route
curl http://localhost:3000/api/fetch-papers
```

**Build Issues**:
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

**TypeScript Errors**:
```bash
# Check types without building
npx tsc --noEmit
```

---

## Code Quality Tools

**ESLint**: `npm run lint`
**Prettier**: Auto-formats on save (if configured)
**TypeScript**: Type checking during build

---

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [arXiv API Manual](https://arxiv.org/help/api/user-manual)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev/)

---

Happy coding! 🚀
