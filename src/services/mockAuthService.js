import { DEMO_USERS } from '../data/mockData.js';

const DEMO_PASSWORD = 'workflowdemo';
const accounts = new Map(
  DEMO_USERS.map((user) => [user.email.toLowerCase(), { user, password: DEMO_PASSWORD }]),
);
let nextDemoUserId = 0;

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function registerAccount({ fullName, email, password }) {
  const normalizedEmail = email.trim().toLowerCase();
  if (!fullName.trim()) return { error: 'name-required' };
  if (!isValidEmail(normalizedEmail)) return { error: 'invalid-email' };
  if (accounts.has(normalizedEmail)) return { error: 'email-exists' };

  const user = {
    id: `demo-${Date.now()}-${++nextDemoUserId}`,
    full_name: fullName.trim(),
    email: normalizedEmail,
    role: 'Employee',
    department: 'Marketing',
  };
  accounts.set(normalizedEmail, { user, password });
  return { user };
}

export function authenticateAccount(email, password) {
  const normalizedEmail = email.trim().toLowerCase();
  if (!isValidEmail(normalizedEmail)) return { error: 'invalid-email' };

  const account = accounts.get(normalizedEmail);
  if (!account) return { error: 'account-not-found' };
  if (account.password !== password) return { error: 'incorrect-password' };
  return { user: account.user };
}

export function getDemoUserCount() {
  return accounts.size;
}

export function getDemoUsers() {
  return Array.from(accounts.values(), ({ user }) => user);
}

export const demoAccountPassword = DEMO_PASSWORD;
