import React from 'react';
import { Link } from 'react-router-dom';
import { FaClipboardCheck, FaHandshake, FaSearchLocation, FaUserEdit, FaArrowRight } from 'react-icons/fa';
import { useLang } from '../context/LangContext';

const content = {
  bn: {
    badge:    'কীভাবে কাজ করে',
    title:    'ইসলামিক প্রতিষ্ঠানের জন্য সহজ নিয়োগ প্রক্রিয়া',
    subtitle: 'iRooji যোগ্য ইসলামিক পেশাদারদের সাথে মসজিদ, মাদ্রাসা, কোরআন শিক্ষা কেন্দ্র এবং বাংলাদেশের বিশ্বস্ত প্রতিষ্ঠানগুলোকে সংযুক্ত করে।',
    steps: [
      { title: 'প্রোফাইল তৈরি করুন', text: 'চাকরিপ্রার্থী এবং নিয়োগকর্তারা ফোন, জেলা, পদ, বিভাগ ও মূল তথ্য দিয়ে একটি স্পষ্ট প্রোফাইল তৈরি করুন।' },
      { title: 'সঠিক ম্যাচ খুঁজুন', text: 'প্রার্থীরা জেলা, কওমি যোগ্যতা, বিভাগ, বেতন ও চাকরির ধরন অনুযায়ী খুঁজুন।' },
      { title: 'আবেদন করুন বা পর্যালোচনা করুন', text: 'প্রার্থীরা দ্রুত আবেদন করুন। নিয়োগকর্তারা আবেদনকারীদের দেখুন, সরাসরি যোগাযোগ করুন এবং আবেদনের অবস্থা আপডেট করুন।' },
      { title: 'বিশ্বাসের সাথে নিয়োগ দিন', text: 'iRooji ইসলামিক নিয়োগকে কেন্দ্রীভূত, সংগঠিত এবং উভয় পক্ষের জন্য সহজ রাখে।' },
    ],
    ctaTitle: 'শুরু করতে প্রস্তুত?',
    ctaSub:   'কয়েক মিনিটে চাকরি খুঁজুন বা পোস্ট করুন।',
    ctaBtn:   'শুরু করুন',
    step:     'ধাপ',
  },
  en: {
    badge:    'How It Works',
    title:    'A simple hiring journey for Islamic institutions',
    subtitle: 'iRooji connects qualified Islamic professionals with mosques, madrasas, Quran education centers, and trusted organizations across Bangladesh.',
    steps: [
      { title: 'Create a profile', text: 'Job seekers and employers build a clear profile with phone, district, role, category, and key details.' },
      { title: 'Find the right match', text: 'Seekers search by district, Qawmi qualification, category, salary, and job type.' },
      { title: 'Apply or review', text: 'Seekers apply quickly. Employers review applicants, contact directly, and update application status.' },
      { title: 'Hire with trust', text: 'iRooji keeps Islamic hiring focused, organized, and easier for both sides.' },
    ],
    ctaTitle: 'Ready to start?',
    ctaSub:   'Find a job or post a role in minutes.',
    ctaBtn:   'Get Started',
    step:     'STEP',
  },
  bl: {
    badge:    'Kivabe Kaj Kore',
    title:    'Islamic protishtaner jonno sohoj niog prokriya',
    subtitle: 'iRooji yogyo Islamic professionals der shathe mosjid, madrasa, Quran shikkha kendro o Bangladesh er bishwosto protishtanguloke songojog kore.',
    steps: [
      { title: 'Profile toiri korun', text: 'Chakriparthira o niogkortara phone, jela, pod, bibhag o mokhyo totho diye ekti sporsto profile toiri korun.' },
      { title: 'Sothik match khujun', text: 'Prarthira jela, Qawmi yogyota, bibhag, beton o chakrir dhoron onujai khujun.' },
      { title: 'Abedon korun ba porjalochona korun', text: 'Prarthira druto abedon korun. Niogkortara abedankari der dekhun, sorasori jogajog korun.' },
      { title: 'Bishwaser shathe niog dun', text: 'iRooji Islamic niog ke kendriyo, songothito o ubhoy pokkher jonno sohoj rakhe.' },
    ],
    ctaTitle: 'Shuru korte prostuto?',
    ctaSub:   'Koyekminitek chakri khujun ba post korun.',
    ctaBtn:   'Shuru Korun',
    step:     'DHAP',
  },
};

const icons = [<FaUserEdit />, <FaSearchLocation />, <FaClipboardCheck />, <FaHandshake />];

export default function HowItWorks() {
  const { lang } = useLang();
  const c = content[lang] || content.bn;

  return (
    <div className="fade-in">

      {/* Banner */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #115E59 0%, #0F766E 45%, #10B981 100%)' }}>
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 left-0 w-[200px] h-[200px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)' }} />

        <div className="relative max-w-6xl mx-auto px-5 py-14 md:py-16">
          <p className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-extrabold uppercase tracking-wide mb-4"
            style={{ background: 'rgba(16,185,129,0.15)', color: '#10B981', border: '1px solid rgba(16,185,129,0.25)' }}>
            <FaHandshake className="text-xs" /> {c.badge}
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold leading-tight text-white">
            {c.title}
          </h1>
          <p className="mt-3 text-lg max-w-2xl" style={{ color: 'rgba(255,255,255,0.7)' }}>
            {c.subtitle}
          </p>
        </div>
      </section>

      {/* Steps */}
      <div className="max-w-6xl mx-auto px-4 sm:px-5 py-10 sm:py-14">
        <div className="grid md:grid-cols-4 gap-4">
          {c.steps.map((step, index) => (
            <div key={index} className="bg-white rounded-3xl p-5 border transition-all duration-300"
              style={{ borderColor: '#E5E7EB', boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.04)' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#10B981'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#E5E7EB'; e.currentTarget.style.transform = 'translateY(0)'; }}>

              <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-xl mb-4"
                style={{ background: 'linear-gradient(135deg, #0F766E, #10B981)', color: '#ffffff' }}>
                {icons[index]}
              </div>

              <p className="text-xs font-black mb-1" style={{ color: '#9CA3AF' }}>
                {c.step} {index + 1}
              </p>
              <h2 className="font-extrabold mb-2" style={{ color: '#111827' }}>{step.title}</h2>
              <p className="text-sm" style={{ color: '#6B7280' }}>{step.text}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 rounded-3xl p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5"
          style={{ background: '#111827' }}>
          <div>
            <h2 className="text-2xl font-extrabold text-white">{c.ctaTitle}</h2>
            <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.55)' }}>{c.ctaSub}</p>
          </div>
          <Link to="/login"
            className="inline-flex items-center gap-2 font-extrabold px-7 py-3.5 rounded-2xl transition-all hover:-translate-y-0.5 whitespace-nowrap"
            style={{ background: 'linear-gradient(135deg, #0F766E, #10B981)', color: '#ffffff', boxShadow: '0 4px 20px rgba(16,185,129,0.3)' }}>
            <FaArrowRight /> {c.ctaBtn}
          </Link>
        </div>
      </div>
    </div>
  );
}
