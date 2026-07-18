import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { AnimatePresence, motion } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';
import { useLang } from '../context/LangContext';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../hooks/useJobs';
import { useAppliedJobs } from '../hooks/useAppliedJobs';
import JobsHeroBanner from '../components/jobs/JobsHeroBanner';
import JobsLocationNudge from '../components/jobs/JobsLocationNudge';
import JobSearchBar from '../components/jobs/JobSearchBar';
import JobFilterSidebar from '../components/jobs/JobFilterSidebar';
import JobsResultsArea from '../components/jobs/JobsResultsArea';

export default function Jobs() {
  const { lang }  = useLang();
  const { user }  = useAuth();
  const [params]  = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { jobs, total, pages, loading, filters, updateFilter, clearFilters } = useJobs({
    search:      params.get('search')      || '',
    district:    params.get('district')    || (user?.district || ''),
    category:    params.get('category')    || '',
    subcategory: params.get('subcategory') || '',
    jobType:     params.get('jobType')     || '',
  });

  const appliedIds       = useAppliedJobs(user);
  const hasActiveFilters = !!(filters.district || filters.category || filters.subcategory || filters.jobType || filters.search);

  return (
    <>
      <SEOHead title="সব চাকরি" description="বাংলাদেশে ইসলামিক চাকরির তালিকা" url="/jobs" />
      <div className="fade-in">
      <JobsHeroBanner lang={lang} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <JobsLocationNudge lang={lang} user={user} districtFilter={filters.district} />

        {/* Search bar — mobile filter toggle built in */}
        <JobSearchBar
          value={filters.search}
          onChange={(v) => updateFilter('search', v)}
          onSubmit={(e) => { e.preventDefault(); updateFilter('search', filters.search); }}
          onFilterToggle={() => setDrawerOpen(true)}
          hasActiveFilters={hasActiveFilters}
          lang={lang}
        />

        <div className="flex gap-6">
          {/* ── Desktop sidebar ─────────────────────────────────── */}
          <aside className="hidden md:block w-64 flex-shrink-0">
            <JobFilterSidebar
              filters={filters}
              updateFilter={updateFilter}
              clearFilters={clearFilters}
              lang={lang}
            />
          </aside>

          {/* ── Results area ────────────────────────────────────── */}
          <JobsResultsArea
            lang={lang}
            jobs={jobs}
            total={total}
            loading={loading}
            appliedIds={appliedIds}
            filters={{ ...filters, pages }}
            updateFilter={updateFilter}
          />
        </div>
      </div>

      {/* ── Mobile filter drawer ─────────────────────────────────── */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-black/40 z-40 md:hidden"
            />
            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="fixed right-0 top-0 bottom-0 w-80 bg-white z-50 shadow-2xl overflow-y-auto md:hidden"
            >
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <h2 className="font-bold text-gray-800">
                  {lang === 'bn' ? 'ফিল্টার' : lang === 'bl' ? 'Filter' : 'Filters'}
                </h2>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-500"
                >
                  <FaTimes />
                </button>
              </div>
              <div className="p-5">
                <JobFilterSidebar
                  filters={filters}
                  updateFilter={updateFilter}
                  clearFilters={clearFilters}
                  lang={lang}
                />
              </div>
              <div className="p-5 border-t border-gray-100">
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="w-full bg-teal-800 text-white font-bold py-3 rounded-xl hover:bg-teal-900 transition-all"
                >
                  {lang === 'bn' ? 'ফলাফল দেখুন' : lang === 'bl' ? 'Result Dekhun' : 'Show Results'}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
    </>
  );
}
