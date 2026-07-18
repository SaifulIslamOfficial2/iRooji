import api from '../utils/api';

export const applicationService = {
  getMyIds:    () => api.get('/apply/my/ids').then(r => r.data),
  getMyList:   () => api.get('/apply/my/list').then(r => r.data),
  apply:       (jobId, data) => api.post(`/apply/${jobId}`, data).then(r => r.data),
  updateStatus:(id, status) => api.put(`/apply/${id}/status`, { status }).then(r => r.data),
};
