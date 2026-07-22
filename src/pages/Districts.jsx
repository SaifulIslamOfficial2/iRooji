import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { DISTRICTS_EN, districtLabel } from '../utils/constants';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaSearch } from 'react-icons/fa';

export default function Districts() {
  const { lang } = useLang();
  const [search, setSearch] = useState('');

  const q = search.trim().toLowerCase();
  const filtered = DISTRICTS_EN.filter(d =>
    d.toLowerCase().includes(q) || districtLabel(d, 'bn').includes(search.trim())
  );

  return (
    <div className="max-w-5xl mx-auto px-5 py-10 fade-in">
      <motion.div initial={{ opacity:0, y:-16 }} animate={{ opacity:1, y:0 }} className="mb-8">
        <Link to="/" className="text-sm text-gray-500 hover:text-gray-900 flex items-center gap-1 mb-4">
          ← {lang==='bn'?'হোমে ফিরুন':'Back to Home'}
        </Link>
        <h1 className="text-3xl font-bold mb-2">
          {lang==='bn'?'বাংলাদেশের সকল জেলা':'All Districts of Bangladesh'}
        </h1>
        <p className="text-gray-500">
          {lang==='bn'?`${DISTRICTS_EN.length}টি জেলার চাকরি খুঁজুন`:`Search jobs across all ${DISTRICTS_EN.length} districts`}
        </p>
      </motion.div>

      {/* Search */}
      <div className="relative mb-8">
        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"/>
        <input
          value={search}
          onChange={e=>setSearch(e.target.value)}
          placeholder={lang==='bn'?'জেলা খুঁজুন...':'Search district...'}
          className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-2xl text-sm focus:border-[#10B981] outline-none"
        />
      </div>

      {/* Districts Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {filtered.map((d, i) => (
          <motion.div key={d}
            initial={{ opacity:0, y:10 }}
            animate={{ opacity:1, y:0 }}
            transition={{ delay: i * 0.02 }}>
            <Link to={`/jobs?district=${encodeURIComponent(d)}`}
              className="bg-white border-2 border-gray-100 hover:border-[#10B981] hover:bg-[#ECFDF5] rounded-2xl p-4 flex items-center gap-3 transition-all group">
              <FaMapMarkerAlt className="text-[#0F766E] shrink-0"/>
              <span className="font-bold text-sm text-gray-900 group-hover:text-gray-900">{districtLabel(d, lang)}</span>
            </Link>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <div className="text-5xl mb-3"><FaMapMarkerAlt className="inline align-[-2px]" /></div>
          <p>{lang==='bn'?'কোনো জেলা পাওয়া যায়নি':'No district found'}</p>
        </div>
      )}
    </div>
  );
}
