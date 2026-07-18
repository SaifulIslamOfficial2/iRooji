import React from 'react';
import { FaFilter, FaSearch } from 'react-icons/fa';

/**
 * JobSearchBar — top search input + mobile filter toggle on the /jobs page.
 */
export default function JobSearchBar({
  value,
  onChange,
  onSubmit,
  onFilterToggle,
  hasActiveFilters = false,
  lang = 'en',
  showFilterButton = true,
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="bg-white border border-gray-200 rounded-2xl p-4 mb-6 flex flex-col md:flex-row gap-3"
    >
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={lang === 'bn' ? 'চাকরির নাম দিয়ে খুঁজুন...' : 'Search by job title...'}
        className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-[#10B981] outline-none"
      />

      <button
        type="submit"
        className="bg-teal-800 text-white font-bold px-6 py-2.5 rounded-xl hover:bg-teal-900 transition-all"
      >
        <span className="inline-flex items-center gap-2">
          <FaSearch /> {lang === 'bn' ? 'খুঁজুন' : 'Search'}
        </span>
      </button>

      {showFilterButton && (
        <button
          type="button"
          onClick={onFilterToggle}
          className="md:hidden inline-flex items-center gap-2 border border-gray-200 text-gray-600 px-4 py-2.5 rounded-xl text-sm hover:bg-gray-100 transition-all"
        >
          <FaFilter /> {lang === 'bn' ? 'ফিল্টার' : 'Filters'}
          {hasActiveFilters && (
            <span className="bg-[#10B981] text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
              !
            </span>
          )}
        </button>
      )}
    </form>
  );
}
