import React from 'react';
import { Link } from 'react-router-dom';
import { FaBriefcase, FaArrowRight } from 'react-icons/fa';
import JobCard from '../JobCard';
import { JobGridSkeleton } from '../JobCardSkeleton';

/**
 * JobGrid — renders a responsive grid of JobCards.
 * Handles loading, empty, and populated states.
 */
export default function JobGrid({
  jobs = [],
  loading = false,
  appliedJobIds = [],
  emptyTitle = 'No jobs found',
  emptySubtitle = 'Try adjusting your filters',
  skeletonCount = 6,
}) {
  if (loading) return <JobGridSkeleton count={skeletonCount} />;

  if (jobs.length === 0) {
    return (
      <div className="text-center py-20 bg-white border border-gray-200 rounded-lg">
        <FaBriefcase className="text-4xl text-[#0F766E] mx-auto mb-4" />
        <h2 className="text-xl font-extrabold text-gray-950">{emptyTitle}</h2>
        <p className="text-sm text-gray-500 mt-2">{emptySubtitle}</p>
        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 mt-5 bg-teal-800 text-white font-bold px-5 py-2.5 rounded-lg hover:bg-teal-900"
        >
          Browse Jobs <FaArrowRight className="text-xs" />
        </Link>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
      {jobs.map((job) => (
        <JobCard key={job._id} job={job} appliedJobIds={appliedJobIds} />
      ))}
    </div>
  );
}
