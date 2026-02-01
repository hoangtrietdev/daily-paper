import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Calendar, User, Bookmark, BookmarkCheck } from 'lucide-react';
import { ArxivPaper } from '@/types/paper';
import { formatDistanceToNow } from 'date-fns';

interface PaperCardProps {
  paper: ArxivPaper;
  index: number;
  onSaveToggle?: (paper: ArxivPaper, isSaved: boolean) => void;
}

const categoryColors: Record<string, string> = {
  'cs.AI': 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
  'cs.SE': 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  'cs.LG': 'bg-green-500/10 text-green-600 dark:text-green-400',
  'cs.CL': 'bg-orange-500/10 text-orange-600 dark:text-orange-400',
  'cs.DS': 'bg-pink-500/10 text-pink-600 dark:text-pink-400',
  'cs.CV': 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
};

const categoryNames: Record<string, string> = {
  'cs.AI': 'Artificial Intelligence',
  'cs.SE': 'Software Engineering',
  'cs.LG': 'Machine Learning',
  'cs.CL': 'Computation & Language',
  'cs.DS': 'Data Structures & Algorithms',
  'cs.CV': 'Computer Vision',
};

export default function PaperCard({ paper, index, onSaveToggle }: PaperCardProps) {
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    // Check if paper is saved in localStorage
    const savedPapers = JSON.parse(localStorage.getItem('savedPapers') || '[]');
    setIsSaved(savedPapers.some((p: ArxivPaper) => p.id === paper.id));
  }, [paper.id]);

  const handleSaveToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const savedPapers = JSON.parse(localStorage.getItem('savedPapers') || '[]');
    
    if (isSaved) {
      // Remove from saved
      const updated = savedPapers.filter((p: ArxivPaper) => p.id !== paper.id);
      localStorage.setItem('savedPapers', JSON.stringify(updated));
      setIsSaved(false);
      onSaveToggle?.(paper, false);
    } else {
      // Add to saved
      savedPapers.push(paper);
      localStorage.setItem('savedPapers', JSON.stringify(savedPapers));
      setIsSaved(true);
      onSaveToggle?.(paper, true);
    }
  };

  const handleClick = () => {
    window.open(paper.pdfLink || paper.link, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      onClick={handleClick}
      className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5 cursor-pointer hover:border-blue-500 dark:hover:border-blue-400 transition-all duration-200 shadow-sm hover:shadow-md"
    >
      {/* Header with Categories and Save Button */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex flex-wrap gap-2">
          {paper.categories.slice(0, 3).map((cat) => (
            <span
              key={cat}
              className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                categoryColors[cat] || 'bg-gray-500/10 text-gray-600 dark:text-gray-400'
              }`}
            >
              {categoryNames[cat] || cat}
            </span>
          ))}
        </div>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleSaveToggle}
          className={`flex-shrink-0 p-2 rounded-lg transition-colors ${
            isSaved
              ? 'bg-blue-500 text-white'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
          aria-label={isSaved ? 'Remove from saved' : 'Save paper'}
        >
          {isSaved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
        </motion.button>
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 leading-tight">
        {paper.title}
      </h3>

      {/* Authors */}
      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-3">
        <User size={14} />
        <span className="line-clamp-1">
          {paper.authors.slice(0, 3).join(', ')}
          {paper.authors.length > 3 && ` +${paper.authors.length - 3} more`}
        </span>
      </div>

      {/* Abstract */}
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-3 leading-relaxed">
        {paper.abstract}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-500">
          <Calendar size={14} />
          <span>{formatDistanceToNow(new Date(paper.published), { addSuffix: true })}</span>
        </div>
        <ExternalLink size={16} className="text-gray-400 dark:text-gray-600" />
      </div>
    </motion.div>
  );
}
