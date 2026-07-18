import React from 'react';
import JobGrid from './JobGrid';
import Pagination from '../ui/Pagination';

export default function JobsResultsArea({ lang, jobs, total, loading, appliedIds, filters, updateFilter }) {
  const tt = (bn, bl, en) => lang === 'bn' ? bn : lang === 'bl' ? bl : en;

  return (
    <div className="flex-1 min-w-0">
      <p className="text-sm text-gray-400 mb-4">
        {total} {tt('টি চাকরি পাওয়া গেছে', 'ti chakri paoa geche', 'jobs found')}
      </p>

      <JobGrid
        jobs={jobs}
        loading={loading}
        appliedJobIds={appliedIds}
        emptyTitle={tt('কোনো চাকরি পাওয়া যায়নি', 'Kono chakri paoa jaini', 'No jobs found')}
        emptySubtitle={tt(
          'ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন',
          'Filter poriborton kore abar cheshta korun',
          'Try adjusting your filters',
        )}
      />

      <Pagination
        currentPage={filters.page}
        totalPages={filters.pages}
        onPageChange={(p) => updateFilter('page', p)}
      />
    </div>
  );
}
