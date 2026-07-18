import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FaArrowLeft, FaBookOpen, FaRegClock } from 'react-icons/fa';
import { BLOGS, getBlogField } from '../utils/content';
import { useLang } from '../context/LangContext';
import api from '../utils/api';

const BANGLA_FONT = { fontFamily: "'Hind Siliguri', 'Noto Sans Bengali', 'SolaimanLipi', sans-serif" };

export default function BlogDetail() {
  const { slug }             = useParams();
  const { lang }             = useLang();
  const [blog, setBlog]      = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setBlog(null);
    api.get(`/blogs/${slug}`)
      .then(r => { setBlog({ ...r.data, _isDB: true }); setLoading(false); })
      .catch(() => {
        const staticBlog = BLOGS.find(b => b.slug === slug);
        setBlog(staticBlog || null);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-gray-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-16 text-center">
        <h1 className="text-2xl font-extrabold">Blog not found</h1>
        <Link to="/blog" className="text-gray-900 font-bold mt-4 inline-block">← Back to Blog</Link>
      </div>
    );
  }

  // DB blog: use fields directly. Static blog: localize.
  const title    = blog._isDB ? blog.title    : getBlogField(blog, 'title', lang);
  const excerpt  = blog._isDB ? blog.excerpt  : getBlogField(blog, 'excerpt', lang);
  const category = blog._isDB ? blog.category : getBlogField(blog, 'category', lang);

  // Body: static blogs have bodies[lang] array, DB blogs have description string
  let bodyParagraphs = [];
  if (blog._isDB) {
    bodyParagraphs = typeof blog.description === 'string'
      ? blog.description.split('\n').filter(Boolean)
      : [];
  } else {
    // Static: use localized bodies
    const bodies = blog.bodies || {};
    bodyParagraphs = bodies[lang] || bodies.en || blog.body || [];
  }

  const backLabel = lang === 'bn' ? '← ব্লগে ফিরুন' : lang === 'bl' ? '← Blog e Firun' : '← Back to Blog';

  return (
    <article className="fade-in">
      {/* Banner */}
      <section className="relative overflow-hidden bg-[#10B981] text-white">
        {blog.image && <img src={blog.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-[0.22]" />}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-950/95 via-primary-700/86 to-primary-500/78" />
        <div className="relative max-w-5xl mx-auto px-5 py-14 md:py-20">
          <Link to="/blog" className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold text-white hover:bg-white/25 transition-all">
            <FaArrowLeft /> {backLabel}
          </Link>
          <div className="mt-8 max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-extrabold text-gray-900">
              <FaBookOpen className="text-xs" /> {category}
            </p>
            <h1 className="text-3xl md:text-5xl font-extrabold mt-5 leading-tight" style={BANGLA_FONT}>
              {title}
            </h1>
            {excerpt && <p className="text-lg text-white/90 mt-5" style={BANGLA_FONT}>{excerpt}</p>}
            <div className="flex flex-wrap items-center gap-4 mt-6 text-sm text-white/85 font-semibold">
              {blog.date && <span>{blog.date}</span>}
              {blog.readTime && <span className="inline-flex items-center gap-2"><FaRegClock /> {blog.readTime}</span>}
              {blog.createdAt && !blog.date && (
                <span>{new Date(blog.createdAt).toLocaleDateString('bn-BD', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="max-w-3xl mx-auto px-5 py-12 md:py-16">
        <div className="prose prose-lg max-w-none">
          {bodyParagraphs.map((para, i) => (
            <p key={i} className="text-gray-700 leading-relaxed mb-6" style={BANGLA_FONT}>
              {para}
            </p>
          ))}
        </div>
        <div className="mt-12 pt-8 border-t border-gray-100">
          <Link to="/blog" className="inline-flex items-center gap-2 text-gray-900 font-bold hover:underline">
            <FaArrowLeft /> {backLabel}
          </Link>
        </div>
      </div>
    </article>
  );
}
