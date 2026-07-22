import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaFilter, FaSearch } from 'react-icons/fa';
import { useLang } from '../../context/LangContext';
import { DISTRICTS_EN, districtLabel } from '../../utils/constants';
import useCategories from '../../hooks/useCategories';

/**
 * HeroSearchForm — the "Smart Search" card inside the Home page hero section.
 * Navigates to /jobs with query params on submit.
 */
export default function HeroSearchForm({ totalJobs, districtsCount }) {
  const { lang, t } = useLang();
  const cats = useCategories();
  const navigate = useNavigate();
  const [search, setSearch]               = useState('');
  const [searchDistrict, setSearchDistrict] = useState('');
  const [searchCat, setSearchCat]         = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search.trim())     params.set('search', search.trim());
    if (searchDistrict)    params.set('district', searchDistrict);
    if (searchCat)         params.set('category', searchCat);
    navigate(`/jobs?${params.toString()}`);
  };

  const label = (key) => {
    const map = {
      smartSearch:   { bn: 'স্মার্ট সার্চ',             en: 'Smart Search',        bl: 'Smart Search' },
      findJob:       { bn: 'আপনার পছন্দের চাকরি খুঁজুন', en: 'Find a role that fits', bl: 'Apnar pochonder chakri khujun' },
      jobOrSkill:    { bn: 'চাকরি বা দক্ষতা',            en: 'Job title or skill',   bl: 'Chakri ba skill' },
      statJobs:      { bn: 'সক্রিয় চাকরি',               en: 'Active jobs',          bl: 'Active jobs' },
      statDistricts: { bn: 'জেলা কভারেজ',                en: 'District coverage',    bl: 'District coverage' },
      statTrust:     { bn: 'যাচাইকৃত পোস্ট',             en: 'Verified posts',       bl: 'Verified posts' },
    };
    return map[key]?.[lang] || map[key]?.en || key;
  };

  return (
    <div className="bg-white text-gray-900 rounded-lg p-4 md:p-5 shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs font-bold text-gray-900 uppercase">{label('smartSearch')}</p>
          <h2 className="text-lg font-extrabold">{label('findJob')}</h2>
        </div>
        <FaFilter className="text-[#0F766E]" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <label className="block">
          <span className="text-xs font-semibold text-gray-500">{label('jobOrSkill')}</span>
          <div className="mt-1 flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2.5 focus-within:border-[#10B981]">
            <FaSearch className="text-gray-400 text-sm" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full text-sm outline-none"
            />
          </div>
        </label>

        <div className="grid sm:grid-cols-2 gap-3">
          <label className="block">
            <span className="text-xs font-semibold text-gray-500">{t.allDistricts}</span>
            <select
              value={searchDistrict}
              onChange={(e) => setSearchDistrict(e.target.value)}
              className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white focus:border-[#10B981]"
            >
              <option value="">{t.allDistricts}</option>
              {DISTRICTS_EN.map((d) => <option key={d} value={d}>{districtLabel(d, lang)}</option>)}
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-gray-500">{t.allCategories}</span>
            <select
              value={searchCat}
              onChange={(e) => setSearchCat(e.target.value)}
              className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white focus:border-[#10B981]"
            >
              <option value="">{t.allCategories}</option>
              {cats.ids.map((id) => (
                <option key={id} value={id}>{cats.labelOf(id, lang)}</option>
              ))}
            </select>
          </label>
        </div>

        <button
          type="submit"
          className="w-full bg-teal-800 text-white font-extrabold py-3 rounded-lg hover:bg-teal-900 transition-all"
        >
          {t.search}
        </button>
      </form>

      {/* Mini stats */}
      <div className="grid grid-cols-3 gap-2 mt-5">
        {[
          [totalJobs || '500+', label('statJobs')],
          [districtsCount,      label('statDistricts')],
          ['100%',              label('statTrust')],
        ].map(([value, stat]) => (
          <div key={stat} className="bg-gray-50 border border-gray-100 rounded-lg p-3 text-center">
            <p className="text-lg font-extrabold text-gray-950">{value}</p>
            <p className="text-xs text-gray-500 leading-tight">{stat}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
