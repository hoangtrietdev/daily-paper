import type { NextApiRequest, NextApiResponse } from 'next';
import { parseString } from 'xml2js';
import { ArxivPaper, FetchPapersResponse } from '@/types/paper';

// In-memory cache (in production, use Redis or database)
let cachedPapers: ArxivPaper[] = [];
let lastFetchTime: Date | null = null;

const CATEGORIES = ['cs.AI', 'cs.SE', 'cs.LG', 'cs.CL', 'cs.DS', 'cs.CV'];
const MAX_RESULTS = 100;
const CACHE_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours
const DAYS_TO_FETCH = 3; // Current day + 2 previous days

async function fetchFromArxiv(): Promise<ArxivPaper[]> {
  const categoryQuery = CATEGORIES.map(cat => `cat:${cat}`).join(' OR ');
  const searchQuery = encodeURIComponent(categoryQuery);
  
  const url = `http://export.arxiv.org/api/query?search_query=${searchQuery}&start=0&max_results=${MAX_RESULTS}&sortBy=submittedDate&sortOrder=descending`;

  try {
    const response = await fetch(url);
    const xmlData = await response.text();

    return new Promise((resolve, reject) => {
      parseString(xmlData, { explicitArray: false }, (err, result) => {
        if (err) {
          reject(err);
          return;
        }

        const entries = result.feed.entry;
        if (!entries) {
          resolve([]);
          return;
        }

        const papers: ArxivPaper[] = (Array.isArray(entries) ? entries : [entries]).map((entry: any) => {
          const authors = Array.isArray(entry.author)
            ? entry.author.map((a: any) => a.name)
            : [entry.author?.name || 'Unknown'];

          const categories = Array.isArray(entry.category)
            ? entry.category.map((c: any) => c.$.term)
            : [entry.category?.$.term || 'Unknown'];

          const links = Array.isArray(entry.link) ? entry.link : [entry.link];
          const pdfLink = links.find((l: any) => l.$.title === 'pdf')?.$?.href || '';
          const htmlLink = links.find((l: any) => l.$.rel === 'alternate')?.$?.href || '';

          return {
            id: entry.id.split('/').pop()?.split('v')[0] || '',
            title: entry.title.replace(/\s+/g, ' ').trim(),
            authors,
            abstract: entry.summary.replace(/\s+/g, ' ').trim(),
            categories,
            published: entry.published,
            link: htmlLink,
            pdfLink,
          };
        });

        // Filter papers from last 3 days (be generous with the cutoff)
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - DAYS_TO_FETCH);
        cutoffDate.setHours(0, 0, 0, 0);
        
        const recentPapers = papers.filter((paper) => {
          const publishedDate = new Date(paper.published);
          return publishedDate >= cutoffDate;
        });

        console.log(`Fetched ${papers.length} papers, ${recentPapers.length} from last ${DAYS_TO_FETCH} days`);
        
        // If filtering resulted in too few papers, return all fetched papers
        const finalPapers = recentPapers.length > 10 ? recentPapers : papers;
        
        resolve(finalPapers);
      });
    });
  } catch (error) {
    console.error('Error fetching from arXiv:', error);
    throw error;
  }
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<FetchPapersResponse | { error: string }>
) {
  try {
    // Check if we have cached data and it's still fresh
    const now = new Date();
    const isCacheValid = 
      lastFetchTime && 
      cachedPapers.length > 0 && 
      (now.getTime() - lastFetchTime.getTime() < CACHE_DURATION_MS);

    // Force refresh for cron jobs or if cache is invalid
    const forceRefresh = req.headers['x-vercel-cron'] === '1' || !isCacheValid;

    if (forceRefresh) {
      console.log('Fetching fresh papers from arXiv...');
      cachedPapers = await fetchFromArxiv();
      lastFetchTime = now;

      return res.status(200).json({
        papers: cachedPapers,
        cached: false,
        timestamp: now.toISOString(),
      });
    }

    // Return cached data
    return res.status(200).json({
      papers: cachedPapers,
      cached: true,
      timestamp: lastFetchTime?.toISOString() || now.toISOString(),
    });
  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json({ 
      error: 'Failed to fetch papers' 
    });
  }
}
