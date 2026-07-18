import api from '../utils/api';

export const profileService = {
  update:       (data) => api.put('/profile', data).then(r => r.data),
  uploadPic:    (formData) =>
    api.post('/profile/upload-pic', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then(r => r.data),
  getSavedJobs: () => api.get('/profile/saved-jobs').then(r => r.data),
  saveJob:      (jobId) => api.post(`/profile/save-job/${jobId}`).then(r => r.data),
  unsaveJob:    (jobId) => api.delete(`/profile/save-job/${jobId}`).then(r => r.data),
};
