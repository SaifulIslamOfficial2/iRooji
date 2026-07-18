import api from '../utils/api';

export const jobService = {
  getFeatured: () => api.get('/jobs/featured').then(r => r.data),
  getLatest:   () => api.get('/jobs/latest').then(r => r.data),
  getByDistrict: (district) =>
    api.get(`/jobs/by-district/${encodeURIComponent(district)}`).then(r => r.data),

  getAll: (filters = {}) => {
    const q = new URLSearchParams({ page: filters.page || 1, limit: filters.limit || 12 });
    if (filters.district)    q.set('district', filters.district);
    if (filters.category)    q.set('category', filters.category);
    if (filters.subcategory) q.set('subcategory', filters.subcategory);
    if (filters.jobType)     q.set('jobType', filters.jobType);
    if (filters.search)      q.set('search', filters.search);
    if (filters.salaryMin)   q.set('salaryMin', filters.salaryMin);
    if (filters.salaryMax)   q.set('salaryMax', filters.salaryMax);
    if (filters.experience)  q.set('experience', filters.experience);
    if (filters.isUrgent)    q.set('isUrgent', filters.isUrgent);
    return api.get(`/jobs?${q}`).then(r => r.data);
  },

  getById: (id) => api.get(`/jobs/${id}`).then(r => r.data),
  create:  (data) => api.post('/jobs', data).then(r => r.data),
  update:  (id, data) => api.put(`/jobs/${id}`, data).then(r => r.data),
  delete:  (id) => api.delete(`/jobs/${id}`).then(r => r.data),
};
