import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

/**
 * SectionHeader — consistent heading + optional "View all" link used in Home, Jobs, Dashboards.
 */
export default function SectionHeader({ title, subtitle, link, linkText }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-gray-950">{title}</h2>
        {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
      </div>
      {link && (
        <Link
          to={link}
          className="inline-flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-gray-900"
        >
          {linkText} <FaArrowRight className="text-xs" />
        </Link>
      )}
    </div>
  );
}
