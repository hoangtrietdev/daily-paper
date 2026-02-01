import React, { useState, useEffect, useMemo } from 'react';
import Layout from '@/components/Layout';
import PaperCard from '@/components/PaperCard';
import FilterBar from '@/components/FilterBar';
import LoadingSkeleton from '@/components/LoadingSkeleton';
import { ArxivPaper } from '@/types/paper';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, AlertCircle } from 'lucide-react';

export default function Home() {
  const [papers, setPapers] = useState<ArxivPaper[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [savedPapers, setSavedPapers] = useState<ArxivPaper[]>([]);

  useEffect(() => {
    // Load saved papers from localStorage
    const saved = JSON.parse(localStorage.getItem('savedPapers') || '[]');
    setSavedPapers(saved);
  }, []);

  const handleSaveToggle = (paper: ArxivPaper, isSaved: boolean) => {
    // Update saved papers state
    const saved = JSON.parse(localStorage.getItem('savedPapers') || '[]');
    setSavedPapers(saved);
  };

  const fetchPapers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('/api/fetch-papers');
      
      if (!response.ok) {
        throw new Error('Failed to fetch papers');
      }

      const data = await response.json();
      setPapers(data.papers);
      setLastUpdated(data.timestamp);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchPapers();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchPapers();
  };

  // Filter and search papers
  const filteredPapers = useMemo(() => {
    // If showing saved papers
    if (activeFilter === 'saved') {
      let filtered = savedPapers;
      
      // Apply search query to saved papers
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        filtered = filtered.filter(
          (paper) =>
            paper.title.toLowerCase().includes(query) ||
            paper.abstract.toLowerCase().includes(query) ||
            paper.authors.some((author) => author.toLowerCase().includes(query))
        );
      }
      
      return filtered;
    }

    let filtered = papers;

    // Apply category filter
    if (activeFilter !== 'all') {
      filtered = filtered.filter((paper) =>
        paper.categories.some((cat) => cat === activeFilter)
      );
    }

    // Apply search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (paper) =>
          paper.title.toLowerCase().includes(query) ||
          paper.abstract.toLowerCase().includes(query) ||
          paper.authors.some((author) => author.toLowerCase().includes(query))
      );
    }

    return filtered;
  }, [papers, savedPapers, activeFilter, searchQuery]);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-2">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {activeFilter === 'saved' ? 'Saved Papers' : 'Latest Research Papers'}
              </h2>
              {lastUpdated && activeFilter !== 'saved' && (
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Last updated: {new Date(lastUpdated).toLocaleString()} • Papers from last 3 days
                </p>
              )}
              {activeFilter === 'saved' && (
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {savedPapers.length} paper{savedPapers.length !== 1 ? 's' : ''} saved
                </p>
              )}
            </div>
            {activeFilter !== 'saved' && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleRefresh}
                disabled={refreshing}
                className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw
                  size={16}
                  className={refreshing ? 'animate-spin' : ''}
                />
                <span className="hidden sm:inline">Refresh</span>
              </motion.button>
            )}
          </div>
        </motion.div>

        {/* Filter Bar */}
        <FilterBar
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* Content */}
        {loading ? (
          <LoadingSkeleton />
        ) : error ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 text-center"
          >
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-red-900 dark:text-red-300 mb-2">
              Failed to load papers
            </h3>
            <p className="text-red-700 dark:text-red-400 mb-4">{error}</p>
            <button
              onClick={handleRefresh}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              Try Again
            </button>
          </motion.div>
        ) : filteredPapers.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No papers found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your filters or search query
            </p>
          </motion.div>
        ) : (
          <>
            {/* Results Count */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-4 text-sm text-gray-600 dark:text-gray-400"
            >
              Showing {filteredPapers.length} paper{filteredPapers.length !== 1 ? 's' : ''}
            </motion.div>

            {/* Papers Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeFilter}-${searchQuery}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-8"
              >
                {filteredPapers.map((paper, index) => (
                  <PaperCard 
                    key={paper.id} 
                    paper={paper} 
                    index={index} 
                    onSaveToggle={handleSaveToggle}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </>
        )}
      </div>
    </Layout>
  );
}
