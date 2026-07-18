import { useState, useEffect } from 'react';
import { jobService } from '../services/jobService';

/**
 * useHomeJobs — fetches featured, latest, and nearby jobs for the homepage.
 * Separated from useJobs because the homepage uses three simultaneous parallel requests
 * rather than a single filtered endpoint.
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
        // Defensive: response array না হলে (error object / ভুল shape) — খালি array,
        // নাহলে Home-এর [...featured] spread crash করে সাদা screen আসে
        setFeatured(Array.isArray(featuredData) ? featuredData : featuredData?.jobs || []);
        setLatest(Array.isArray(latestData) ? latestData : latestData?.jobs || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!userDistrict) return;
    jobService.getByDistrict(userDistrict)
      .then((d) => setNearby(Array.isArray(d) ? d : d?.jobs || []))
      .catch(console.error);
  }, [userDistrict]);

  return { featured, latest, nearby, loading };
}
