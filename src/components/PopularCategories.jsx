import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaChevronDown } from 'react-icons/fa';
import { useLang } from '../context/LangContext';
import { JOB_CATEGORY_MAP, MAIN_CATEGORY_IDS, getCategoryLabel, getSubcategoryLabel } from '../utils/constants';
import api from '../utils/api';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function PopularCategories() {
  const { lang, t } = useLang();
  const [stats, setStats]           = useState({});       // { masjid: 12, madrasha: 7, … }
  const [expanded, setExpanded]     = useState(null);     // category id with open subcategory drawer
  const [loadingStats, setLoading]  = useState(true);

  useEffect(() => {
    api.get('/jobs/categories/stats')
      .then((res) => {
        const map = {};
        (res.data || []).forEach((c) => { map[c.id] = c.jobCount || 0; });
        setStats(map);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const toggle = (id) => setExpanded((prev) => (prev === id ? null : id));

  return (
    <section className="max-w-6xl mx-auto px-5 py-12">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#0F766E] mb-1">
            {lang === 'bn' ? 'ক্যাটাগরি' : lang === 'bl' ? 'Category' : 'Categories'}
          </p>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-950">
            {lang === 'bn' ? 'জনপ্রিয় ক্যাটাগরি' : lang === 'bl' ? 'Popular Category' : 'Popular Job Categories'}
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            {lang === 'bn'
              ? 'আপনার পছন্দের ক্যাটাগরি বেছে নিন এবং সরাসরি চাকরি দেখুন'
              : lang === 'bl'
              ? 'Apnar pochonder category beche nun ar directly job dekhun'
              : 'Browse Islamic job categories and find the right role instantly'}
          </p>
        </div>
        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-gray-900"
        >
          {lang === 'bn' ? 'সব দেখুন' : lang === 'bl' ? 'Sob Dekhun' : 'View all jobs'}
          <FaArrowRight className="text-xs" />
        </Link>
      </div>

      {/* 5 Category Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
        {MAIN_CATEGORY_IDS.map((id, idx) => {
          const cat       = JOB_CATEGORY_MAP[id];
          const count     = stats[id];
          const isOpen    = expanded === id;

          return (
            <motion.div
              key={id}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="flex flex-col"
            >
              {/* Main card */}
              <div
                className={`
                  flex flex-col bg-white border-2 rounded-xl overflow-hidden transition-all cursor-pointer
                  ${isOpen ? `${cat.colorBorder} shadow-md` : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'}
                `}
              >
                {/* Colour strip */}
                <div
                  className="h-1.5 w-full"
                  style={{ background: cat.colorAccent }}
                />

                {/* Card body → navigates to jobs filtered by category */}
                <Link
                  to={`/jobs?category=${id}`}
                  className="flex flex-col flex-1 p-5 group"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 ${cat.colorBg}`}
                  >
                    {cat.icon ? <cat.icon /> : null}
                  </div>

                  {/* Name */}
                  <p className="font-extrabold text-gray-900 leading-tight text-sm">
                    {getCategoryLabel(id, lang)}
                  </p>

                  {/* Job count */}
                  <p className="text-xs text-gray-400 mt-1 mb-3">
                    {loadingStats ? '...' : `${count ?? 0} ${lang === 'bn' ? 'টি চাকরি' : lang === 'bl' ? 'ti chakri' : 'jobs'}`}
                  </p>

                  {/* Role count badge */}
                  <span className={`self-start text-[10px] font-bold px-2.5 py-1 rounded-full ${cat.colorBg} ${cat.colorText}`}>
                    {cat.subcategories.length} {lang === 'bn' ? 'পদ' : lang === 'bl' ? 'pod' : 'roles'}
                  </span>
                </Link>

                {/* Subcategory toggle button */}
                <button
                  onClick={() => toggle(id)}
                  className={`
                    flex items-center justify-between gap-2 px-5 py-2.5 text-xs font-bold border-t transition-colors
                    ${isOpen
                      ? `${cat.colorBg} ${cat.colorText} border-transparent`
                      : 'border-gray-100 text-gray-500 hover:bg-gray-50'}
                  `}
                >
                  <span>
                    {lang === 'bn' ? 'সাবক্যাটাগরি' : lang === 'bl' ? 'Subcategory' : 'Subcategories'}
                  </span>
                  <FaChevronDown
                    className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
              </div>

              {/* Subcategory drawer (expands below card) */}
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`mt-2 border-2 ${cat.colorBorder} rounded-xl bg-white overflow-hidden shadow-md`}
                >
                  <div className={`px-4 py-2 ${cat.colorBg} flex items-center justify-between`}>
                    <p className={`text-xs font-extrabold uppercase tracking-wider ${cat.colorText}`}>
                      {getCategoryLabel(id, lang)}
                    </p>
                    <span className={`text-[10px] font-bold ${cat.colorText}`}>
                      {cat.subcategories.length} {lang === 'bn' ? 'পদ' : 'roles'}
                    </span>
                  </div>
                  <div className="divide-y divide-gray-50">
                    {cat.subcategories.map((sub) => (
                      <Link
                        key={sub}
                        to={`/jobs?category=${id}&subcategory=${encodeURIComponent(sub)}`}
                        className="flex items-center justify-between px-4 py-2.5 hover:bg-gray-50 group transition-colors"
                      >
                        <span className="text-xs font-semibold text-gray-700 group-hover:text-gray-900">
                          {getSubcategoryLabel(id, sub, lang)}
                        </span>
                        <FaArrowRight
                          className={`text-[9px] opacity-0 group-hover:opacity-100 ${cat.colorText} transition-opacity`}
                        />
                      </Link>
                    ))}
                  </div>
                  <div className={`px-4 py-2.5 ${cat.colorBg}`}>
                    <Link
                      to={`/jobs?category=${id}`}
                      className={`text-xs font-extrabold ${cat.colorText} flex items-center gap-1.5`}
                    >
                      {lang === 'bn' ? 'সব চাকরি দেখুন' : lang === 'bl' ? 'Sob job dekhun' : 'View all in this category'}
                      <FaArrowRight className="text-[9px]" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
