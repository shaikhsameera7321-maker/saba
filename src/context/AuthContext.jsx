import { createContext, useContext, useMemo, useState } from 'react';
import { authenticateAccount, getDemoUserCount, getDemoUsers, registerAccount } from '../services/mockAuthService.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  function signIn(email, password) {
    const result = authenticateAccount(email, password);
    if (result.user) setUser(result.user);
    return result;
  }

  function signUp(account) {
    return registerAccount(account);
  }

  function signOut() {
    setUser(null);
  }

  const value = useMemo(() => ({ user, signIn, signUp, signOut, getDemoUserCount, getDemoUsers }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used within AuthProvider');
  return value;
}
