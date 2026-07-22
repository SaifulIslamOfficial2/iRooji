import React from 'react';

/**
 * ErrorBoundary — কোনো page render-এ crash করলে সাদা screen-এর বদলে
 * বন্ধুত্বপূর্ণ বার্তা + Reload button দেখায়।
 *
 * বিশেষ বুদ্ধি: build বদলের পর পুরনো lazy chunk load fail করলে
 * (classic white-screen কারণ) একবার নিজে থেকেই page reload করে দেয়।
 */
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidUpdate(prevProps) {
    // Route বদলালে (resetKey = pathname) পুরনো error clear —
    // নাহলে এক page-এ crash হলে অন্য page-এ গেলেও error দেখাতো।
    if (this.state.error && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  componentDidCatch(error) {
    const msg = String(error?.message || '');
    const isStaleChunk =
      /Failed to fetch dynamically imported module|Importing a module script failed|ChunkLoadError|Loading chunk .* failed/i.test(msg);

    // পুরনো cached chunk-এর সমস্যা হলে একবার auto-reload (loop এড়াতে sessionStorage flag)
    if (isStaleChunk && !sessionStorage.getItem('irj_chunk_reloaded')) {
      sessionStorage.setItem('irj_chunk_reloaded', '1');
      window.location.reload();
      return;
    }
    console.error('ErrorBoundary caught:', error);
  }

  render() {
    if (!this.state.error) {
      // সফল render হলে reload-flag পরিষ্কার
      try { sessionStorage.removeItem('irj_chunk_reloaded'); } catch { /* ignore */ }
      return this.props.children;
    }

    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl text-white text-2xl font-black"
            style={{ background: 'linear-gradient(135deg, #0F766E, #10B981)' }}>
            !
          </div>
          <h1 className="text-xl font-extrabold text-gray-900">কিছু একটা সমস্যা হয়েছে</h1>
          <p className="mt-2 text-sm text-gray-500">
            পাতাটি লোড করতে সমস্যা হচ্ছে। নিচের বোতামে চাপ দিয়ে আবার চেষ্টা করুন —
            সমস্যা থাকলে Ctrl+Shift+R চেপে hard refresh দিন।
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <button onClick={() => window.location.reload()}
              className="rounded-2xl px-6 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg, #0F766E, #10B981)' }}>
              আবার চেষ্টা করুন
            </button>
            <a href="/" className="rounded-2xl border border-gray-200 px-6 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50">
              হোমে ফিরুন
            </a>
          </div>
        </div>
      </div>
    );
  }
}
