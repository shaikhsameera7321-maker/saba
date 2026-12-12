import { useCallback, useEffect, useState } from 'react';
import { getNotifications } from '../services/mockDataService.js';

export function useNotifications(userId) {
  const [notifications, setNotifications] = useState([]);
  const refresh = useCallback(() => setNotifications(userId ? getNotifications(userId) : []), [userId]);

  useEffect(() => {
    refresh();
    window.addEventListener('workflow-notifications-updated', refresh);
    return () => window.removeEventListener('workflow-notifications-updated', refresh);
  }, [refresh]);

  return { notifications, refresh };
}
