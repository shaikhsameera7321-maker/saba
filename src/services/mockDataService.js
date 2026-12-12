import { INITIAL_NOTIFICATIONS, INITIAL_REQUESTS } from '../data/mockData.js';

const REQUESTS_KEY = 'workflow-ai.requests';
const NOTIFICATIONS_KEY = 'workflow-ai.notifications';

function readList(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function writeList(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getRequests() {
  return readList(REQUESTS_KEY, INITIAL_REQUESTS);
}

export function getRequest(id) {
  return getRequests().find((request) => request.id === id);
}

export function createRequest(input, user) {
  const now = new Date().toISOString();
  const request = {
    ...input,
    id: `WF-${Date.now()}`,
    employee_id: user.id,
    employee_name: user.full_name,
    assigned_to: null,
    approval_status: 'Pending',
    work_status: 'Not Started',
    ai_summary: 'Demo summary: ' + input.description.trim().slice(0, 150),
    created_at: now,
    updated_at: now,
    history: [{ label: 'Request submitted', detail: 'Demo request added locally in this browser.', date: now }],
  };
  writeList(REQUESTS_KEY, [request, ...getRequests()]);
  return request;
}

export function updateRequest(id, updates, detail) {
  const now = new Date().toISOString();
  const requests = getRequests().map((request) => {
    if (request.id !== id) return request;
    return {
      ...request,
      ...updates,
      updated_at: now,
      history: [{ label: detail, detail: `Updated in local demo mode.`, date: now }, ...(request.history || [])],
    };
  });
  writeList(REQUESTS_KEY, requests);
  return requests.find((request) => request.id === id);
}

export function getNotifications(userId) {
  return readList(NOTIFICATIONS_KEY, INITIAL_NOTIFICATIONS).filter((item) => item.user_id === userId);
}

export function markNotificationRead(id) {
  const notifications = readList(NOTIFICATIONS_KEY, INITIAL_NOTIFICATIONS).map((item) =>
    item.id === id ? { ...item, is_read: true } : item,
  );
  writeList(NOTIFICATIONS_KEY, notifications);
}

export function addNotification(notification) {
  const notifications = readList(NOTIFICATIONS_KEY, INITIAL_NOTIFICATIONS);
  writeList(NOTIFICATIONS_KEY, [{ ...notification, id: `n-${Date.now()}`, created_at: new Date().toISOString(), is_read: false }, ...notifications]);
}
