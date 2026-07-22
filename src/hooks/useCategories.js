import { useEffect, useState } from 'react';
import api from '../utils/api';
import {
  MAIN_CATEGORY_IDS,
  getCategoryLabel,
  getSubcategories,
  getSubcategoryLabel,
} from '../utils/constants';

/**
 * useCategories — built-in ৫টা category + admin panel থেকে যোগ করা
 * custom category, এক জায়গায় merged।
 *
 * API fail করলে built-in constants-এ fallback করে — কখনো ভাঙবে না।
 *
 * Returns:
 *   ids          — সব category id (built-in + custom)
 *   list         — full objects [{id,label,labelBn,labelBl,subcategories,subcategoriesBn,custom}]
 *   labelOf(id, lang)          — lang অনুযায়ী label
 *   subsOf(id)                 — subcategory list (English values)
 *   subLabelOf(id, sub, lang)  — subcategory-র বাংলা/ইংরেজি label
 */
let cache = null; // module-level cache — এক session-এ একবারই fetch

export default function useCategories() {
  const [list, setList] = useState(cache);

  useEffect(() => {
    if (cache) return;
    let alive = true;
    api.get('/categories')
      .then((r) => {
        if (Array.isArray(r.data) && r.data.length) {
          cache = r.data;
          if (alive) setList(r.data);
        }
      })
      .catch(() => {}); // fallback: built-in constants
    return () => { alive = false; };
  }, []);

  const ids = list ? list.map((c) => c.id) : MAIN_CATEGORY_IDS;

  const find = (id) => list?.find((c) => c.id === id);

  const labelOf = (id, lang = 'en') => {
    const c = find(id);
    if (!c) return getCategoryLabel(id, lang);
    if (lang === 'bn') return c.labelBn || c.label;
    if (lang === 'bl') return c.labelBl || c.label;
    return c.label;
  };

  const subsOf = (id) => {
    const c = find(id);
    if (!c) return getSubcategories(id);
    return c.subcategories || [];
  };

  const subLabelOf = (id, sub, lang = 'en') => {
    if (lang !== 'bn') return sub;
    const c = find(id);
    if (!c) return getSubcategoryLabel(id, sub, lang);
    return c.subcategoriesBn?.[sub] || sub;
  };

  return { ids, list: list || [], labelOf, subsOf, subLabelOf };
}

// Admin panel category বদলালে cache reset করার জন্য
export function invalidateCategoriesCache() { cache = null; }
