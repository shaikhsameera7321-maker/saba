import { useCallback, useEffect, useState } from 'react';
import { getRequests } from '../services/mockDataService.js';

export function useRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    setLoading(true);
    setRequests(getRequests());
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
    window.addEventListener('workflow-requests-updated', refresh);
    return () => window.removeEventListener('workflow-requests-updated', refresh);
  }, [refresh]);

  return { requests, loading, refresh };
}
