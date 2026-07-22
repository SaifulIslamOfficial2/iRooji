import React from 'react';
import { FaFilter, FaTimes, FaCircle} from 'react-icons/fa';
import {
  DISTRICTS_EN,
  JOB_TYPES,
  JOB_TYPES_BN,
  districtLabel,
} from '../../utils/constants';
import useCategories from '../../hooks/useCategories';

/**
 * JobFilterSidebar — district / category / subcategory / jobType filters.
 * Fully controlled: receives filters and updateFilter from useJobs hook.
 */
export default function JobFilterSidebar({ filters, updateFilter, clearFilters, lang }) {
  const cats = useCategories();
  const { district, category, subcategory, jobType } = filters;
  const hasActive = district || category || subcategory || jobType;

  const tt = (key) => {
    const map = {
      allDistricts:     { bn: 'সকল জেলা',        en: 'All Districts',      bl: 'Sob Jela' },
      allCategories:    { bn: 'সকল বিভাগ',        en: 'All Categories',     bl: 'Sob Bibhag' },
      allSubcategories: { bn: 'সকল সাব-বিভাগ',   en: 'All Subcategories',  bl: 'Sob Sub-bibhag' },
      allTypes:         { bn: 'সব ধরন',            en: 'All Types',          bl: 'Sob Dhoron' },
      filters:          { bn: 'ফিল্টার',           en: 'Filters',            bl: 'Filter' },
      clearFilters:     { bn: 'ফিল্টার সরান',     en: 'Clear Filters',      bl: 'Filter Sorao' },
      jobType:          { bn: 'চাকরির ধরন',       en: 'Job Type',           bl: 'Chakrir Dhoron' },
      subcategory:      { bn: 'সাব-বিভাগ',        en: 'Subcategory',        bl: 'Sub-bibhag' },
      district:         { bn: 'জেলা',              en: 'District',           bl: 'Jela' },
      category:         { bn: 'বিভাগ',             en: 'Category',           bl: 'Bibhag' },
      activeFilters:    { bn: 'সক্রিয় ফিল্টার:', en: 'Active filters:',    bl: 'Active filter:' },
    };
    return map[key]?.[lang] || map[key]?.en || key;
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5 sticky top-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-gray-800 flex items-center gap-2">
          <FaFilter className="text-[#0F766E]" /> {tt('filters')}
        </h2>
        {hasActive && (
          <button
            onClick={clearFilters}
            className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1"
          >
            <FaTimes /> {tt('clearFilters')}
          </button>
        )}
      </div>

      {/* District */}
      <div className="mb-4">
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
          {tt('district')}
        </label>
        <select
          value={district}
          onChange={(e) => updateFilter('district', e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-[#10B981]"
        >
          <option value="">{tt('allDistricts')}</option>
          {DISTRICTS_EN.map((d) => <option key={d} value={d}>{districtLabel(d, lang)}</option>)}
        </select>
      </div>

      {/* Category */}
      <div className="mb-4">
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
          {tt('category')}
        </label>
        <select
          value={category}
          onChange={(e) => { updateFilter('category', e.target.value); updateFilter('subcategory', ''); }}
          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-[#10B981]"
        >
          <option value="">{tt('allCategories')}</option>
          {cats.ids.map((id) => (
            <option key={id} value={id}>{cats.labelOf(id, lang)}</option>
          ))}
        </select>
      </div>

      {/* Subcategory */}
      {category && cats.subsOf(category).length > 0 && (
        <div className="mb-4">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            {tt('subcategory')}
          </label>
          <select
            value={subcategory}
            onChange={(e) => updateFilter('subcategory', e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-[#10B981]"
          >
            <option value="">{tt('allSubcategories')}</option>
            {cats.subsOf(category).map((s) => (
              <option key={s} value={s}>{cats.subLabelOf(category, s, lang)}</option>
            ))}
          </select>
        </div>
      )}

      {/* Salary Range */}
      <div className="mb-4">
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
          বেতন পরিসীমা (BDT)
        </label>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.salaryMin || ''}
            onChange={e => updateFilter('salaryMin', e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.salaryMax || ''}
            onChange={e => updateFilter('salaryMax', e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>
      </div>

      {/* Experience Level */}
      <div className="mb-4">
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
          অভিজ্ঞতা
        </label>
        <select
          value={filters.experience || ''}
          onChange={e => updateFilter('experience', e.target.value)}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
        >
          <option value="">সব</option>
          <option value="freshers">Freshers (নতুন)</option>
          <option value="1-2 years">১-২ বছর</option>
          <option value="3-5 years">৩-৫ বছর</option>
          <option value="5+ years">৫+ বছর</option>
        </select>
      </div>

      {/* Urgent Only */}
      <div className="mb-4">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.isUrgent === 'true'}
            onChange={e => updateFilter('isUrgent', e.target.checked ? 'true' : '')}
            className="accent-red-500"
          />
          <span className="text-sm text-gray-700"><FaCircle className="inline align-[-2px]" /> শুধু জরুরি চাকরি</span>
        </label>
      </div>

      {/* Job Type */}
      <div className="mb-4">
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
          {tt('jobType')}
        </label>
        <div className="flex flex-col gap-2">
          {['', ...JOB_TYPES].map((jt) => (
            <label key={jt} className="flex items-center gap-2 cursor-pointer text-sm">
              <input
                type="radio"
                name="jobType"
                value={jt}
                checked={jobType === jt}
                onChange={() => updateFilter('jobType', jt)}
                className="accent-primary-700"
              />
              <span className={jt === '' ? 'text-gray-500' : 'text-gray-700'}>
                {jt === ''
                  ? tt('allTypes')
                  : lang === 'bn' ? (JOB_TYPES_BN[jt] || jt) : jt}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Active filter chips */}
      {hasActive && (
        <div className="mt-5 pt-4 border-t border-gray-100">
          <p className="text-xs text-gray-400 mb-2">{tt('activeFilters')}</p>
          <div className="flex flex-wrap gap-1.5">
            {district && (
              <Chip label={`${district}`} onRemove={() => updateFilter('district', '')} />
            )}
            {category && (
              <Chip
                label={cats.labelOf(category, lang)}
                onRemove={() => { updateFilter('category', ''); updateFilter('subcategory', ''); }}
              />
            )}
            {subcategory && (
              <Chip
                label={getSubcategoryLabel(category, subcategory, lang)}
                color="violet"
                onRemove={() => updateFilter('subcategory', '')}
              />
            )}
            {jobType && (
              <Chip
                label={lang === 'bn' ? JOB_TYPES_BN[jobType] : jobType}
                color="green"
                onRemove={() => updateFilter('jobType', '')}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// helpers─────────────────────────────────────────────────────────
function Chip({ label, onRemove, color = 'primary' }) {
  const colors = {
    primary: 'bg-[#ECFDF5] text-gray-900',
    violet:  'bg-violet-50  text-violet-700',
    green:   'bg-green-50   text-green-700',
  };
  return (
    <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full ${colors[color]}`}>
      {label}
      <button onClick={onRemove}><FaTimes className="text-[10px]" /></button>
    </span>
  );
}
