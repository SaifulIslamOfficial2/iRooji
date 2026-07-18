import React from 'react';

export default function JobCardSkeleton() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col">
      {/* Banner */}
      <div className="skeleton h-28 w-full" />
      {/* Body */}
      <div className="p-4 flex flex-col gap-3">
        <div className="skeleton h-5 w-24 rounded-full" />
        <div className="skeleton h-5 w-3/4" />
        <div className="skeleton h-4 w-1/2" />
        <div className="flex justify-between mt-1">
          <div className="skeleton h-4 w-24" />
          <div className="skeleton h-4 w-20" />
        </div>
        <div className="flex gap-2 mt-2">
          <div className="skeleton h-10 flex-1 rounded-lg" />
          <div className="skeleton h-10 flex-1 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export function JobGridSkeleton({ count = 6 }) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <JobCardSkeleton key={i} />
      ))}
    </div>
  );
}
