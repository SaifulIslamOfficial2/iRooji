import React from 'react';

const VARIANTS = {
  success: 'bg-green-50 border-green-200 text-green-700',
  error:   'bg-red-50   border-red-200   text-red-700',
  info:    'bg-blue-50  border-blue-200  text-blue-700',
};

/**
 * AlertMessage — inline success/error/info banner.
 *
 * Props:
 *   message  — string (renders nothing if falsy)
 *   variant  — 'success' | 'error' | 'info'
 */
export default function AlertMessage({ message, variant = 'error' }) {
  if (!message) return null;
  return (
    <div className={`border text-sm px-4 py-3 rounded-xl mb-4 ${VARIANTS[variant] || VARIANTS.error}`}>
      {message}
    </div>
  );
}
