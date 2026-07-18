import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBell, FaTimes, FaCheckDouble } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LangContext';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

export default function NotificationBell() {
  const { user }          = useAuth();
  const { lang }          = useLang();
  const navigate          = useNavigate();
  const [open, setOpen]   = useState(false);
  const [notes, setNotes] = useState([]);
  const [unread, setUnread] = useState(0);
  const [loading, setLoading] = useState(false);
  const ref = useRef(null);

  const fetchNotes = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const { data } = await api.get('/notifications');
      setNotes(data.notifications || []);
      setUnread(data.unread || 0);
    } catch (_) {}
    finally { setLoading(false); }
  };

  useEffect(() => {
    if (user) {
      fetchNotes();
      const interval = setInterval(fetchNotes, 60000); // poll every 60s
      return () => clearInterval(interval);
    }
  }, [user]);

  // Close on outside click
  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const markAllRead = async () => {
    await api.put('/notifications/read-all').catch(() => {});
    setNotes(prev => prev.map(n => ({ ...n, isRead: true })));
    setUnread(0);
  };

  const handleClick = async (note) => {
    if (!note.isRead) {
      await api.put(`/notifications/${note._id}/read`).catch(() => {});
      setNotes(prev => prev.map(n => n._id === note._id ? { ...n, isRead: true } : n));
      setUnread(prev => Math.max(0, prev - 1));
    }
    setOpen(false);
    if (note.link) navigate(note.link);
  };

  if (!user) return null;

  const timeAgo = (date) => {
    const diff = (Date.now() - new Date(date)) / 1000;
    if (diff < 60) return lang === 'bn' ? 'এইমাত্র' : 'just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}${lang === 'bn' ? ' মিনিট আগে' : 'm ago'}`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}${lang === 'bn' ? ' ঘণ্টা আগে' : 'h ago'}`;
    return `${Math.floor(diff / 86400)}${lang === 'bn' ? ' দিন আগে' : 'd ago'}`;
  };

  return (
    <div className="relative" ref={ref}>
      <button onClick={() => { setOpen(v => !v); if (!open) fetchNotes(); }}
        className="relative w-9 h-9 rounded-xl flex items-center justify-center hover:bg-gray-100 transition-colors">
        <FaBell className="text-gray-600 text-base" />
        {unread > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            {unread > 9 ? '9+' : unread}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-12 w-80 bg-white border border-gray-200 rounded-2xl shadow-2xl z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <p className="font-bold text-gray-900 text-sm">
                {lang === 'bn' ? 'বিজ্ঞপ্তি' : 'Notifications'}
                {unread > 0 && <span className="ml-2 text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full">{unread}</span>}
              </p>
              <div className="flex gap-2">
                {unread > 0 && (
                  <button onClick={markAllRead} title="Mark all read"
                    className="text-xs text-gray-900 hover:underline flex items-center gap-1">
                    <FaCheckDouble className="text-xs" /> {lang === 'bn' ? 'সব পড়া' : 'All read'}
                  </button>
                )}
                <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-600">
                  <FaTimes className="text-xs" />
                </button>
              </div>
            </div>

            {/* List */}
            <div className="max-h-80 overflow-y-auto">
              {loading && notes.length === 0 ? (
                <div className="flex justify-center py-8">
                  <div className="w-5 h-5 border-2 border-[#e8fbc0] border-t-primary-600 rounded-full animate-spin" />
                </div>
              ) : notes.length === 0 ? (
                <div className="text-center py-8 text-gray-400 text-sm">
                  <FaBell className="text-2xl mx-auto mb-2 text-gray-200" />
                  {lang === 'bn' ? 'কোনো বিজ্ঞপ্তি নেই' : 'No notifications'}
                </div>
              ) : (
                notes.map(note => (
                  <button key={note._id} onClick={() => handleClick(note)}
                    className={`w-full text-left px-4 py-3 border-b border-gray-50 hover:bg-gray-50 transition-colors ${!note.isRead ? 'bg-[#ECFDF5]/40' : ''}`}>
                    <div className="flex items-start gap-2">
                      {!note.isRead && <span className="w-2 h-2 rounded-full bg-[#10B981] flex-shrink-0 mt-1.5" />}
                      <div className={!note.isRead ? '' : 'ml-4'}>
                        <p className={`text-sm font-semibold ${!note.isRead ? 'text-gray-900' : 'text-gray-600'}`}
                          style={{ fontFamily: "'Hind Siliguri',sans-serif" }}>
                          {note.title}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5 leading-relaxed"
                          style={{ fontFamily: "'Hind Siliguri',sans-serif" }}>
                          {note.message}
                        </p>
                        <p className="text-[10px] text-gray-400 mt-1">{timeAgo(note.createdAt)}</p>
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
