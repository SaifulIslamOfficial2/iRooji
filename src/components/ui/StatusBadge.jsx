import React from 'react';

const STATUS_STYLES = {
  pending:  'bg-yellow-100 text-yellow-700',
  reviewed: 'bg-blue-100   text-blue-700',
  accepted: 'bg-green-100  text-green-700',
  rejected: 'bg-red-100    text-red-700',
};

/**
 * StatusBadge — colored pill for application/job status.
 */
export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${
        STATUS_STYLES[status] || 'bg-gray-100 text-gray-600'
      }`}
    >
      {status}
    </span>
  );
}
