import { useState, useEffect } from 'react';
import { applicationService } from '../services/applicationService';

/**
 * useAppliedJobs — returns the list of job IDs a seeker has applied to.
 * Only fetches when the user is a seeker.
 */
export function useAppliedJobs(user) {
  const [appliedIds, setAppliedIds] = useState([]);

  useEffect(() => {
    if (user?.role !== 'seeker') return;
    applicationService.getMyIds()
      .then(setAppliedIds)
      .catch(() => {});
  }, [user]);

  return appliedIds;
}
