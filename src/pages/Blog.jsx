import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaBookOpen, FaRegClock, FaSearch } from 'react-icons/fa';
import { BLOGS, getBlogField } from '../utils/content';
import { useLang } from '../context/LangContext';
import api from '../utils/api';

export default function Blog() {
  const { lang, t } = useLang();
  const [dbBlogs, setDbBlogs]   = useState([]);
  const [search, setSearch]     = useState('');

  useEffect(() => {
    api.get('/blogs').then(r => setDbBlogs(r.data)).catch(() => {});
  }, []);

  // Static blogs — localized
  const dbSlugs      = new Set(dbBlogs.map(b => b.slug));
  const staticBlogs  = BLOGS.filter(b => !dbSlugs.has(b.slug));
  const allBlogs     = [...dbBlogs, ...staticBlogs];

  // For static blogs: get localized title/excerpt/category
  const localized = (blog) => {
    if (blog._id) return blog; // DB blog — use as-is
    return {
      ...blog,
      title:    getBlogField(blog, 'title', lang),
      excerpt:  getBlogField(blog, 'excerpt', lang),
      category: getBlogField(blog, 'category', lang),
    };
  };

  const filtered = allBlogs
    .map(localized)
    .filter(b => search.trim()
      ? b.title.toLowerCase().includes(search.toLowerCase()) ||
        (b.category || '').toLowerCase().includes(search.toLowerCase())
      : true
    );

  const searchPlaceholder = lang === 'bn' ? 'ব্লগ খুঁজুন...' : lang === 'bl' ? 'Blog khujun...' : 'Search blogs...';
  const noResult          = lang === 'bn' ? 'কোনো ব্লগ পাওয়া যায়নি' : lang === 'bl' ? 'Kono blog pawa jaini' : 'No blogs found';

  return (
    <div className="fade-in">
      {/* Banner */}
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.25),transparent_34%),linear-gradient(135deg,#115E59_0%,#0F766E_45%,#10B981_100%)]" />
        <div className="relative max-w-6xl mx-auto px-5 py-14 md:py-16">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-extrabold uppercase tracking-wide">
              <FaBookOpen className="text-xs" /> {t.blogPageLabel}
            </p>
            <h1 className="text-3xl md:text-5xl font-extrabold mt-5 leading-tight"
              style={{ fontFamily: "'Hind Siliguri','Noto Sans Bengali',sans-serif" }}>
              {t.blogPageTitle}
            </h1>
            <p className="text-white/90 mt-4 text-lg"
              style={{ fontFamily: "'Hind Siliguri','Noto Sans Bengali',sans-serif" }}>
              {t.blogPageSub}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-3 sm:px-5 py-8 sm:py-12">
        {/* Search */}
        <div className="mb-8 relative max-w-md">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
          <input
            type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-300 text-sm"
            style={{ fontFamily: "'Hind Siliguri', sans-serif" }}
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((blog) => (
            <Link key={blog.slug || blog._id} to={`/blog/${blog.slug}`}
              className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:border-[#d4f78a] hover:shadow-lg transition-all">
              <div className="aspect-[4/3] overflow-hidden bg-[#ECFDF5]">
                {blog.image
                  ? <img src={blog.image} alt={blog.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
                  : <div className="h-full w-full flex items-center justify-center bg-[#ECFDF5]"><FaBookOpen className="text-4xl text-primary-200" /></div>
                }
              </div>
              <div className="p-5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span className="rounded-full bg-[#ECFDF5] px-3 py-1 text-gray-900">{blog.category}</span>
                  {blog.readTime && <span className="inline-flex items-center gap-1 text-gray-400"><FaRegClock /> {blog.readTime}</span>}
                </div>
                <h2 className="font-extrabold text-gray-950 leading-tight mt-4 group-hover:text-gray-900 transition-colors"
                  style={{ fontFamily: "'Hind Siliguri','Noto Sans Bengali',sans-serif" }}>
                  {blog.title}
                </h2>
                <p className="text-sm text-gray-500 mt-3 line-clamp-3"
                  style={{ fontFamily: "'Hind Siliguri','Noto Sans Bengali',sans-serif" }}>
                  {blog.excerpt || (typeof blog.description === 'string' ? blog.description.substring(0, 120) : '')}
                </p>
                <span className="inline-flex items-center gap-2 text-gray-900 font-bold text-sm mt-5">
                  {t.readDetails} <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <FaBookOpen className="text-5xl text-gray-200 mx-auto mb-4" />
            <p className="text-gray-400">{noResult}</p>
          </div>
        )}
      </div>
    </div>
  );
}
