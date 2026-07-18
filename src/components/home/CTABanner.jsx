import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

export default function CTABanner({ lang, registerLabel }) {
  return (
    <section className="py-12" style={{ background: 'linear-gradient(135deg, #115E59 0%, #0F766E 45%, #10B981 100%)' }}>
      <div className="max-w-6xl mx-auto px-5 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-extrabold text-white">
            {lang === 'bn'
              ? 'আরও দ্রুত আবেদন করতে অ্যাকাউন্ট খুলুন'
              : lang === 'bl'
              ? 'Dhruto Abedon Korte Account Khulun'
              : 'Create an account to apply faster'}
          </h2>
          <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.55)' }}>
            {lang === 'bn'
              ? 'সেভড জব, আবেদন ট্র্যাকিং ও প্রোফাইল সুবিধা পাবেন।'
              : lang === 'bl'
              ? 'Saved job, application tracking o profile shuvidha paben.'
              : 'Get saved jobs, application tracking, and a smarter profile.'}
          </p>
        </div>
        <Link to="/register"
          className="inline-flex items-center gap-2 font-extrabold px-7 py-3.5 rounded-2xl transition-all whitespace-nowrap hover:-translate-y-0.5"
          style={{ background: 'linear-gradient(135deg, #0F766E, #10B981)', color: '#ffffff', boxShadow: '0 4px 20px rgba(16,185,129,0.3)' }}>
          <FaArrowRight /> {registerLabel || (lang === 'bn' ? 'নিবন্ধন করুন' : 'Register')}
        </Link>
      </div>
    </section>
  );
}
