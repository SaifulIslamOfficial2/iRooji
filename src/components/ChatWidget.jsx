import React, { useEffect, useRef, useState } from 'react';
import { FaRobot, FaTimes, FaPaperPlane, FaSpinner } from 'react-icons/fa';
import { useLang } from '../context/LangContext';
import { useSettings } from '../context/SettingsContext';
import api from '../utils/api';

const COPY = {
  bn: {
    title: 'iRooji AI সহকারী',
    sub: 'ক্যারিয়ার, CV, ইন্টারভিউ — যেকোনো প্রশ্ন করুন',
    placeholder: 'আপনার প্রশ্ন লিখুন…',
    hello: 'আস-সালামু আলাইকুম! আমি iRooji AI সহকারী। এই website, চাকরি খোঁজা, CV বা ইন্টারভিউ — যেকোনো প্রশ্ন করতে পারেন।',
    error: 'দুঃখিত, এই মুহূর্তে উত্তর দেওয়া যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।',
    suggestions: ['iRooji-তে কীভাবে চাকরি খুঁজব?', 'কীভাবে job post করব?', 'এখন কী কী চাকরি আছে?', 'CV লেখায় সাহায্য করুন'],
  },
  en: {
    title: 'iRooji AI Assistant',
    sub: 'Career, CV, interviews — ask anything',
    placeholder: 'Type your question…',
    hello: "Assalamu alaikum! I'm the iRooji AI assistant. Ask me anything about this website, finding jobs, CVs, or interviews.",
    error: 'Sorry, I could not respond right now. Please try again shortly.',
    suggestions: ['How do I find jobs on iRooji?', 'How do I post a job?', 'What jobs are available now?', 'Help me write a CV'],
  },
  bl: {
    title: 'iRooji AI Shohokari',
    sub: 'Career, CV, interview — jekono proshno korun',
    placeholder: 'Apnar proshno likhun…',
    hello: 'Assalamu alaikum! Ami iRooji AI shohokari. Ei website, chakri khoja, CV ba interview — jekono proshno korte paren.',
    error: 'Dukkhito, ekhon uttor dewa jacche na. Ektu pore abar chesta korun.',
    suggestions: ['iRooji-te kivabe chakri khujbo?', 'Kivabe job post korbo?', 'Ekhon ki ki chakri ache?', 'CV lekhay help korun'],
  },
};

export default function ChatWidget() {
  const { lang } = useLang();
  const { aiChatEnabled } = useSettings();
  const c = COPY[lang] || COPY.bn;

  const [open, setOpen]       = useState(false);
  const [input, setInput]     = useState('');
  const [busy, setBusy]       = useState(false);
  const [messages, setMessages] = useState([]);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  if (!aiChatEnabled) return null; // admin panel থেকে বন্ধ করা

  const send = async (e, presetText) => {
    e?.preventDefault();
    const text = (presetText ?? input).trim();
    if (!text || busy) return;
    const next = [...messages, { role: 'user', content: text }];
    setMessages(next);
    setInput('');
    setBusy(true);
    try {
      // Server-limit: শেষ ২০টা message-ই পাঠাও; lang পাঠালে bot সেই ভাষায় উত্তর দেয়
      const r = await api.post('/chat', { messages: next.slice(-20), lang });
      const reply = r.data?.reply || '';
      setMessages((m) => [...m, { role: 'assistant', content: reply || c.error }]);
    } catch {
      setMessages((m) => [...m, { role: 'assistant', content: c.error }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      {/* floating button */}
      {!open && (
        <button onClick={() => setOpen(true)} aria-label="Open AI assistant"
          className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full text-white shadow-2xl transition-all hover:-translate-y-1"
          style={{ background: 'linear-gradient(135deg, #0F766E, #10B981)', boxShadow: '0 12px 30px -6px rgba(16,185,129,0.6)' }}>
          <FaRobot className="text-xl" />
        </button>
      )}

      {/* panel */}
      {open && (
        <div className="fixed bottom-5 right-5 z-50 flex w-[92vw] max-w-sm flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-2xl"
          style={{ height: 'min(560px, 78vh)', boxShadow: '0 30px 70px -20px rgba(15,118,110,0.4)' }}>
          {/* header */}
          <div className="flex items-center justify-between px-4 py-3.5"
            style={{ background: 'linear-gradient(135deg, #115E59, #10B981)' }}>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-white">
                <FaRobot />
              </span>
              <div>
                <p className="text-sm font-extrabold text-white leading-tight">{c.title}</p>
                <p className="text-xs" style={{ color: '#A7F3D0' }}>{c.sub}</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close"
              className="rounded-full p-2 text-white transition-colors hover:bg-white/15">
              <FaTimes />
            </button>
          </div>

          {/* messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-gray-50 p-4">
            <Bubble role="assistant">{c.hello}</Bubble>
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {(c.suggestions || []).map((q) => (
                  <button key={q} onClick={() => send(null, q)}
                    className="rounded-full border px-3 py-1.5 text-xs font-semibold transition-all hover:text-white"
                    style={{ borderColor: '#A7F3D0', color: '#0F766E', background: '#ECFDF5' }}
                    onMouseEnter={(e2) => { e2.currentTarget.style.background = 'linear-gradient(135deg, #0F766E, #10B981)'; e2.currentTarget.style.color = '#fff'; }}
                    onMouseLeave={(e2) => { e2.currentTarget.style.background = '#ECFDF5'; e2.currentTarget.style.color = '#0F766E'; }}>
                    {q}
                  </button>
                ))}
              </div>
            )}
            {messages.map((m, i) => (
              <Bubble key={i} role={m.role}>{m.content}</Bubble>
            ))}
            {busy && (
              <Bubble role="assistant">
                <FaSpinner className="inline animate-spin" />
              </Bubble>
            )}
            <div ref={bottomRef} />
          </div>

          {/* input */}
          <form onSubmit={send} className="flex items-center gap-2 border-t border-gray-100 bg-white p-3">
            <input value={input} onChange={(e) => setInput(e.target.value)}
              maxLength={2000} placeholder={c.placeholder}
              className="flex-1 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-emerald-400" />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-white transition-all disabled:opacity-40"
              style={{ background: 'linear-gradient(135deg, #0F766E, #10B981)' }}>
              <FaPaperPlane className="text-sm" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

function Bubble({ role, children }) {
  const isUser = role === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className="max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed"
        style={isUser
          ? { background: 'linear-gradient(135deg, #0F766E, #10B981)', color: '#fff', borderBottomRightRadius: 6 }
          : { background: '#fff', color: '#111827', border: '1px solid #F3F4F6', borderBottomLeftRadius: 6 }}>
        {children}
      </div>
    </div>
  );
}
