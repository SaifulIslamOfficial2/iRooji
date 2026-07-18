import { useState, useEffect, useCallback } from 'react';
import { jobService } from '../services/jobService';

/**
 * useJobs — fetches a paginated, filtered job list.
 * Separates all data-fetching logic from the Jobs page UI.
 */
export function useJobs(initialFilters = {}) {
  const [jobs, setJobs]       = useState([]);
  const [total, setTotal]     = useState(0);
  const [pages, setPages]     = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);
  const [filters, setFilters] = useState({
    search: '', district: '', category: '',
    subcategory: '', jobType: '', page: 1,
    salaryMin: '', salaryMax: '', experience: '', isUrgent: '',
    ...initialFilters,
  });

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await jobService.getAll(filters);
      setJobs(data.jobs);
      setTotal(data.total);
      setPages(data.pages);
    } catch (err) {
      setError(err.message || 'Failed to load jobs');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const updateFilter = (key, value) =>
    setFilters(prev => ({ ...prev, [key]: value, page: key !== 'page' ? 1 : value }));

  const clearFilters = () =>
    setFilters({ search: '', district: '', category: '', subcategory: '', jobType: '', page: 1, salaryMin: '', salaryMax: '', experience: '', isUrgent: '' });

  return { jobs, total, pages, loading, error, filters, updateFilter, clearFilters, setFilters };
}

/**
 * useHomeJobs — fetches featured, latest, and nearby jobs for the homepage.
 */
export function useHomeJobs(userDistrict) {
  const [featured, setFeatured] = useState([]);
  const [latest, setLatest]     = useState([]);
  const [nearby, setNearby]     = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([jobService.getFeatured(), jobService.getLatest()])
      .then(([featuredData, latestData]) => {
        setFeatured(featuredData);
        setLatest(latestData);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!userDistrict) return;
    jobService.getByDistrict(userDistrict)
      .then(setNearby)
      .catch(console.error);
  }, [userDistrict]);

  return { featured, latest, nearby, loading };
}
