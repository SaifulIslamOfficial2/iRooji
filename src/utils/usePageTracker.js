import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../utils/api';

// Generates or retrieves a persistent anonymous session ID
function getSessionId() {
  let sid = sessionStorage.getItem('_jsid');
  if (!sid) {
    sid = Math.random().toString(36).slice(2) + Date.now().toString(36);
    sessionStorage.setItem('_jsid', sid);
  }
  return sid;
}

export default function usePageTracker() {
  const location = useLocation();
  const lastTracked = useRef('');

  useEffect(() => {
    const page = location.pathname;

    // Skip duplicate fires (React StrictMode double-effect)
    if (page === lastTracked.current) return;
    lastTracked.current = page;

    // Fire and forget — never block the UI
    api.post('/analytics/track', {
      page,
      sessionId: getSessionId(),
      referrer:  document.referrer || '',
    }).catch(() => {}); // silent fail
  }, [location.pathname]);
}
