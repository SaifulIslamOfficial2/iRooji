import React from 'react';
import { FaBookmark } from 'react-icons/fa';
import JobCard from '../../JobCard';

export default function SavedJobsTab({ lang, savedJobs, loading }) {
  const t = (bn, en) => lang === 'bn' ? bn : en;

  if (loading) return <p className="text-gray-400 text-sm">{t('লোড হচ্ছে...', 'Loading...')}</p>;

  if (savedJobs.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center text-gray-400">
        <FaBookmark className="text-4xl mx-auto mb-3" />
        <p>{t('কোনো সেভ করা চাকরি নেই', 'No saved jobs yet')}</p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 gap-5">
      {savedJobs.map((job) => <JobCard key={job._id} job={job} />)}
    </div>
  );
}
