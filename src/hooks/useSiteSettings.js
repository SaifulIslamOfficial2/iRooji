import { useState, useEffect } from 'react';
import api from '../utils/api';

let cachedSettings = null;

/**
 * useSiteSettings — admin-controlled toggles (contact unlock, job post payment, etc)
 * একবার fetch হয়ে cache হয়ে থাকে, পরের call-গুলো cache থেকে আসে
 */
export default function useSiteSettings() {
  const [settings, setSettings] = useState(cachedSettings);
  const [loading, setLoading]   = useState(!cachedSettings);

  useEffect(() => {
    if (cachedSettings) return;
    api.get('/site-settings')
      .then(r => { cachedSettings = r.data; setSettings(r.data); })
      .catch(() => setSettings({
        contactUnlockEnabled: false,
        jobPostPaymentEnabled: false,
        freeJobPostLimit: 3,
        contactUnlockPrice: 29,
        jobPostPrice: 99,
        useAutoPaymentGateway: false,
      }))
      .finally(() => setLoading(false));
  }, []);

  return { settings: settings || {}, loading };
}

export function clearSettingsCache() { cachedSettings = null; }
