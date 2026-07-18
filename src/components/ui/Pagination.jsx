import React from 'react';

/**
 * Pagination — page number buttons.
 */
export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center gap-2 mt-8">
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`w-9 h-9 rounded-xl text-sm font-semibold transition-all ${
            currentPage === p
              ? 'bg-teal-800 text-white'
              : 'bg-white border border-gray-200 text-gray-600 hover:border-[#d4f78a]'
          }`}
        >
          {p}
        </button>
      ))}
    </div>
  );
}
