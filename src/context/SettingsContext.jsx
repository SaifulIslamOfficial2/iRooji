import React, { createContext, useContext, useEffect, useState } from 'react';
import api from '../utils/api';

/**
 * SettingsContext — admin panel-এর Site Settings পুরো site-এ পৌঁছে দেয়।
 * এক fetch-এ সব: section on/off, hero stats, contact info, AI chat toggle।
 */
const DEFAULTS = {
  siteName: 'iRooji',
  siteNotice: '',
  siteNoticeEnabled: false,
  supportEmail: 'support@irooji.co',
  supportPhone: '',
  address: 'Dhaka, Bangladesh',
  socialFacebook: '',
  socialYoutube: '',
  socialWhatsapp: '',
  heroInstitutions: '850+',
  heroSeekers: '45k+',
  showCategories: true,
  showJobSections: true,
  showIslamicSection: true,
  showDistricts: true,
  showQawmi: true,
  showWhy: true,
  showTestimonials: true,
  showCTABanner: true,
  showTuition: true,
  showEmployerBento: true,
  showAppPromo: true,
  showNewsletter: true,
  aiChatEnabled: true,
  contactUnlockEnabled: false,
  messagingEnabled: true,
  jobPostPaymentEnabled: false,
  bkashNumber: '',
  nagadNumber: '',
  rocketNumber: '',
};

const SettingsContext = createContext(DEFAULTS);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULTS);

  useEffect(() => {
    api.get('/site-settings')
      .then((r) => setSettings((s) => ({ ...s, ...r.data })))
      .catch(() => {}); // API down হলে defaults-এ চলবে
  }, []);

  return (
    <SettingsContext.Provider value={settings}>
      {children}
    </SettingsContext.Provider>
  );
}

export const useSettings = () => useContext(SettingsContext);
