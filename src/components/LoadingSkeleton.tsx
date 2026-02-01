import React from 'react';

export default function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5 animate-pulse"
        >
          {/* Categories */}
          <div className="flex gap-2 mb-3">
            <div className="h-6 w-20 bg-gray-200 dark:bg-gray-800 rounded-full" />
            <div className="h-6 w-24 bg-gray-200 dark:bg-gray-800 rounded-full" />
          </div>

          {/* Title */}
          <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded mb-2" />
          <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded mb-3 w-3/4" />

          {/* Authors */}
          <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded mb-3 w-2/3" />

          {/* Abstract */}
          <div className="space-y-2 mb-4">
            <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded" />
            <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded" />
            <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-5/6" />
          </div>

          {/* Footer */}
          <div className="pt-3 border-t border-gray-100 dark:border-gray-800">
            <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-1/3" />
          </div>
        </div>
      ))}
    </div>
  );
}
