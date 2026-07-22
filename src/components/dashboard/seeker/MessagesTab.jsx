import React, { useState, useEffect, useRef, useCallback } from 'react';
import api from '../../../utils/api';
import { FaComments, FaPaperPlane, FaArrowLeft, FaCircle } from 'react-icons/fa';

export default function MessagesTab({ lang, user }) {
  const t = (bn, en) => lang === 'bn' ? bn : en;

  const [conversations, setConversations] = useState([]);
  const [activeConv, setActiveConv]       = useState(null); // { _id, other, ... }
  const [messages, setMessages]           = useState([]);
  const [text, setText]                   = useState('');
  const [sending, setSending]             = useState(false);
  const [loading, setLoading]             = useState(true);
  const bottomRef                         = useRef(null);
  const pollRef                           = useRef(null);

  // Load conversations
  const loadConversations = useCallback(async () => {
    try {
      const { data } = await api.get('/messages/conversations');
      setConversations(data);
    } catch {}
    setLoading(false);
  }, []);

  useEffect(() => { loadConversations(); }, [loadConversations]);

  // Load messages for active conversation + start polling
  useEffect(() => {
    if (!activeConv) { clearInterval(pollRef.current); return; }

    const fetchMsgs = async () => {
      try {
        const { data } = await api.get(`/messages/conversation/${activeConv._id}`);
        setMessages(data);
        setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
      } catch {}
    };

    fetchMsgs();
    pollRef.current = setInterval(fetchMsgs, 5000);
    return () => clearInterval(pollRef.current);
  }, [activeConv]);

  const sendMessage = async () => {
    if (!text.trim() || !activeConv || sending) return;
    setSending(true);
    try {
      const { data } = await api.post('/messages', {
        receiverId: activeConv._id,
        text: text.trim(),
      });
      setMessages(prev => [...prev, data]);
      setText('');
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
    } catch (err) {
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center py-20 text-gray-400">
      <div className="w-6 h-6 border-2 border-[#10B981] border-t-transparent rounded-full animate-spin mr-2" />
      {t('লোড হচ্ছে...', 'Loading...')}
    </div>
  );

  // conversation list
  if (!activeConv) return (
    <div className="space-y-3">
      <h3 className="font-bold text-gray-800 text-base mb-4 flex items-center gap-2">
        <FaComments className="text-[#0F766E]" />
        {t('বার্তা', 'Messages')}
      </h3>

      {conversations.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <FaComments className="text-4xl mx-auto mb-3 text-gray-200" />
          <p className="text-sm">{t('এখনো কোনো বার্তা নেই', 'No messages yet')}</p>
          <p className="text-xs mt-1 text-gray-300">{t('নিয়োগকর্তা বার্তা পাঠালে এখানে দেখাবে', 'Employers will appear here when they message you')}</p>
        </div>
      ) : (
        conversations.map((conv) => (
          <button
            key={conv._id}
            onClick={() => setActiveConv({ _id: conv._id, ...conv.other })}
            className="w-full flex items-center gap-3 bg-white border border-gray-200 rounded-2xl p-4 hover:border-[#d4f78a] hover:bg-[#ECFDF5] transition-all text-left"
          >
            {conv.other?.profilePic ? (
              <img referrerPolicy="no-referrer" src={conv.other.profilePic} alt="" className="w-10 h-10 rounded-xl object-cover" loading="lazy" decoding="async" />
            ) : (
              <div className="w-10 h-10 rounded-xl bg-teal-800 text-white flex items-center justify-center text-sm font-bold">
                {conv.other?.name?.charAt(0)?.toUpperCase() || '?'}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-gray-800 text-sm truncate">
                  {conv.other?.orgName || conv.other?.name || t('অজানা', 'Unknown')}
                </p>
                {conv.unread > 0 && (
                  <span className="bg-[#10B981] text-white text-[10px] font-bold px-2 py-0.5 rounded-full ml-2 shrink-0">
                    {conv.unread}
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-400 truncate mt-0.5">
                {conv.lastMessage?.text || ''}
              </p>
            </div>
          </button>
        ))
      )}
    </div>
  );

  // chat view
  return (
    <div className="flex flex-col h-[70vh]">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
        <button
          onClick={() => { setActiveConv(null); setMessages([]); loadConversations(); }}
          className="w-8 h-8 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-all text-gray-500"
        >
          <FaArrowLeft className="text-xs" />
        </button>
        <div className="flex items-center gap-2 flex-1">
          {activeConv.profilePic ? (
            <img referrerPolicy="no-referrer" src={activeConv.profilePic} alt="" className="w-8 h-8 rounded-lg object-cover" loading="lazy" decoding="async" />
          ) : (
            <div className="w-8 h-8 rounded-lg bg-teal-800 text-white flex items-center justify-center text-xs font-bold">
              {activeConv.name?.charAt(0)?.toUpperCase() || '?'}
            </div>
          )}
          <div>
            <p className="font-bold text-gray-800 text-sm">{activeConv.orgName || activeConv.name}</p>
            <p className="text-[10px] text-gray-400 flex items-center gap-1">
              <FaCircle className="text-green-400" style={{ fontSize: 6 }} />
              {t('অনলাইন', 'Online')}
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1">
        {messages.length === 0 && (
          <div className="text-center text-gray-300 text-sm py-10">
            {t('কথোপকথন শুরু করুন', 'Start the conversation')}
          </div>
        )}
        {messages.map((m) => {
          const isMine = m.sender._id === user?._id || m.sender === user?._id;
          return (
            <div key={m._id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm shadow-sm ${
                isMine
                  ? 'bg-teal-800 text-white rounded-br-sm'
                  : 'bg-gray-100 text-gray-800 rounded-bl-sm'
              }`}>
                <p>{m.text}</p>
                <p className={`text-[10px] mt-1 ${isMine ? 'text-primary-200' : 'text-gray-400'}`}>
                  {new Date(m.createdAt).toLocaleTimeString(lang === 'bn' ? 'bn-BD' : 'en-GB', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
          placeholder={t('বার্তা লিখুন...', 'Type a message...')}
          className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-[#10B981] outline-none"
        />
        <button
          onClick={sendMessage}
          disabled={!text.trim() || sending}
          className="bg-teal-800 text-white px-4 py-2.5 rounded-xl hover:bg-teal-900 disabled:opacity-50 transition-all"
        >
          <FaPaperPlane className="text-sm" />
        </button>
      </div>
    </div>
  );
}
