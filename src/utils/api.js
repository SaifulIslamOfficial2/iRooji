import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : '/api';

const api = axios.create({
  baseURL,
  timeout: 20000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      let user = null;
      try { user = JSON.parse(localStorage.getItem('user')); } catch (_) {}
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Admin session expired → go to admin login, not main login
      if (user?.role === 'admin' || user?.role === 'subadmin') {
        window.location.href = '/admin/login';
      } else {
        window.location.href = '/login';
      }
    }
    return Promise.reject(err);
  }
);

// Simple in-memory cache (5 min TTL)
const memCache  = new Map();
const CACHE_TTL = 5 * 60 * 1000;

const CACHEABLE = [
  '/jobs/featured',
  '/jobs/latest',
  '/jobs/categories',
  '/jobs/categories/stats',
];

export const cachedGet = async (url, params = {}) => {
  const key = url + JSON.stringify(params);
  const hit  = memCache.get(key);
  if (hit && Date.now() - hit.ts < CACHE_TTL) return hit.data;
  const res = await api.get(url, { params });
  memCache.set(key, { data: res, ts: Date.now() });
  return res;
};

// Auto-use cache for stable endpoints
const _get = api.get.bind(api);
api.get = (url, config) => {
  const isCacheable = CACHEABLE.some(ep => url?.includes(ep));
  if (!isCacheable) return _get(url, config);
  const key = url + JSON.stringify(config?.params || {});
  const hit  = memCache.get(key);
  if (hit && Date.now() - hit.ts < CACHE_TTL) return Promise.resolve(hit.data);
  return _get(url, config).then(res => {
    memCache.set(key, { data: res, ts: Date.now() });
    return res;
  });
};

export default api;
