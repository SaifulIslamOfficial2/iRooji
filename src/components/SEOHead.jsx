import { useEffect } from 'react';

/**
 * SEOHead — Dynamic meta tag injector
 * Usage: <SEOHead title="..." description="..." image="..." />
 */
export default function SEOHead({ title, description, image, url, type = 'website' }) {
  useEffect(() => {
    const BASE = 'https://irooji.co';
    const fullTitle = title ? `${title} | iRooji` : 'iRooji | বাংলাদেশের ইসলামিক জব প্ল্যাটফর্ম';
    const desc = description || 'বাংলাদেশের প্রথম ও একমাত্র ইসলামিক জব প্ল্যাটফর্ম। মসজিদ, মাদ্রাসা, ইসলামিক এনজিও সহ সব ধরনের চাকরি।';
    const img = image || `${BASE}/logo.png`;
    const canonical = url ? `${BASE}${url}` : window.location.href;

    document.title = fullTitle;
    setMeta('description', desc);
    setMeta('keywords', 'ইসলামিক চাকরি, মসজিদ চাকরি, মাদ্রাসা চাকরি, ইমাম চাকরি, iRooji, Islamic job Bangladesh');
    setOG('og:title', fullTitle);
    setOG('og:description', desc);
    setOG('og:image', img);
    setOG('og:url', canonical);
    setOG('og:type', type);
    setOG('twitter:title', fullTitle);
    setOG('twitter:description', desc);
    setOG('twitter:image', img);

    // Canonical
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
    link.href = canonical;
  }, [title, description, image, url, type]);

  return null;
}

function setMeta(name, content) {
  let el = document.querySelector(`meta[name="${name}"]`);
  if (!el) { el = document.createElement('meta'); el.name = name; document.head.appendChild(el); }
  el.content = content;
}
function setOG(property, content) {
  let el = document.querySelector(`meta[property="${property}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute('property', property); document.head.appendChild(el); }
  el.content = content;
}
