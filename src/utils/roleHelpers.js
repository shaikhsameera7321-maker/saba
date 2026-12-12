import { ROUTES } from './constants.js';

export function getDashboardPath(role) {
  return ROUTES[role] || '/login';
}

export function canReviewRequests(role) {
  return role === 'Manager' || role === 'Admin';
}
