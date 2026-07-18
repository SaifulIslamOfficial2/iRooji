import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * DashboardLayout — provides the header, stats row, and tab bar
 * used by SeekerDashboard, EmployerDashboard, and AdminDashboard.
 *
 * Props:
 *   title      — page title string
 *   subtitle   — welcome / descriptor text
 *   stats      — array of { value, label, icon } objects
 *   tabs       — array of { key, label, icon } objects
 *   activeTab  — currently selected tab key
 *   onTabChange — (key) => void
 *   children   — the content for the active tab
 */
export default function DashboardLayout({
  title,
  subtitle,
  stats = [],
  tabs = [],
  activeTab,
  onTabChange,
  children,
}) {
  return (
    <div className="max-w-5xl mx-auto px-5 py-8 fade-in">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold mb-1">{title}</h1>
        {subtitle && <p className="text-gray-500 text-sm mb-6">{subtitle}</p>}
      </motion.div>

      {/* Stats row */}
      {stats.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {stats.map(({ value, label, icon }) => (
            <motion.div
              key={label}
              whileHover={{ y: -2 }}
              className="bg-white border border-gray-200 rounded-2xl p-5"
            >
              <div className="text-2xl mb-1 text-gray-900">{icon}</div>
              <div className="text-2xl font-extrabold text-gray-900">{value}</div>
              <div className="text-sm text-gray-500">{label}</div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Tab bar */}
      {tabs.length > 0 && (
        <div className="flex bg-gray-100 rounded-2xl p-1 mb-6 w-fit gap-1">
          {tabs.map(({ key, label, icon }) => (
            <button
              key={key}
              onClick={() => onTabChange(key)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === key
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                {icon} {label}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Tab content with enter animation */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
