import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaBookOpen } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useLang } from '../../context/LangContext';

const QUALIFICATIONS = [
  { key: 'hifz',     bn: 'হিফজ',             bl: 'Hifz',         en: 'Hifz' },
  { key: 'alim',     bn: 'আলিম',             bl: 'Alim',         en: 'Alim' },
  { key: 'fazil',    bn: 'ফাজিল',            bl: 'Fazil',        en: 'Fazil' },
  { key: 'kamil',    bn: 'কামিল',            bl: 'Kamil',        en: 'Kamil' },
  { key: 'graduate', bn: 'গ্র্যাজুয়েট',     bl: 'Graduate',     en: 'Graduate' },
  { key: 'other',    bn: 'অন্যান্য',         bl: 'Onnanno',      en: 'Other' },
  { key: 'dawra',    bn: 'দাওরায়ে হাদিস',  bl: 'Dawra Hadith', en: 'Dawra Hadith' },
  { key: 'qirat',    bn: 'কিরাত',            bl: 'Qirat',        en: 'Qirat' },
  { key: 'nurani',   bn: 'নূরানি',           bl: 'Nurani',       en: 'Nurani' },
];

const JOB_TYPES = [
  { key: 'fulltime', bn: 'পূর্ণকালীন',       bl: 'Full Time',         en: 'Full Time' },
  { key: 'parttime', bn: 'আংশিককালীন',      bl: 'Part Time',         en: 'Part Time' },
  { key: 'female',   bn: 'মহিলাদের জন্য',    bl: 'Mohilader Jonno',   en: 'Jobs for Women' },
  { key: 'fresher',  bn: 'নতুনদের জন্য',     bl: 'Notunder Jonno',    en: 'Fresher Jobs' },
];

const ITEMS = [...QUALIFICATIONS, ...JOB_TYPES];

const fadeUp = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.38 } } };

/**
 * QawmiPathFinder — qualification + job-type quick-links section.
 */
export default function QawmiPathFinder() {
  const { lang } = useLang();

  const label = (item) => item[lang] || item.en;
  const copy = {
    tag:  'Qawmi Path Finder',
    title: lang === 'bn' ? 'কওমি যোগ্যতা ও কাজের ধরন অনুযায়ী সঠিক চাকরি'
         : lang === 'bl' ? 'Qawmi qualification ar job type diye right job'
         : 'Find roles by Qawmi qualification and work type',
    sub:  lang === 'bn' ? 'হিফজ, আলিম, ফাজিল, কামিল, দাওরায়ে হাদিস, কিরাত, নূরানি ও মক্তব শিক্ষকদের জন্য আলাদা ফোকাসড সার্চ।'
         : lang === 'bl' ? 'Hifz, Alim, Fazil, Kamil, Dawra, Qirat, Nurani ar Maktab teacher der jonno focused search.'
         : 'Focused discovery for Hifz, Alim, Fazil, Kamil, Dawra, Qirat, Nurani, and Maktab teaching paths.',
  };

  return (
    <section className="max-w-6xl mx-auto px-5 py-12">
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left panel */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="bg-teal-900 text-white p-7 md:p-8"
          >
            <FaBookOpen className="text-amber-300 text-2xl mb-4" />
            <p className="text-primary-200 text-xs font-black uppercase">{copy.tag}</p>
            <h2 className="text-2xl md:text-3xl font-extrabold mt-2">{copy.title}</h2>
            <p className="text-slate-300 text-sm mt-4">{copy.sub}</p>
          </motion.div>

          {/* Right grid */}
          <div className="p-5 md:p-7">
            <div className="grid sm:grid-cols-2 gap-3">
              {ITEMS.map((item) => (
                <Link
                  key={item.key}
                  to={`/jobs?search=${encodeURIComponent(item.en)}`}
                  className="group flex items-center justify-between gap-3 bg-gray-50 border border-gray-200 hover:border-[#10B981] hover:bg-[#ECFDF5] rounded-lg px-4 py-3 transition-all"
                >
                  <span className="font-extrabold text-sm text-gray-800">{label(item)}</span>
                  <span className="w-7 h-7 rounded-full bg-white text-gray-900 flex items-center justify-center group-hover:bg-teal-800 group-hover:text-white transition-all">
                    <FaArrowRight className="text-xs" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
