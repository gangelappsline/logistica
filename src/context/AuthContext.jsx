import { createContext, useContext, useEffect, useState } from 'react';

// ── Simulated authentication ────────────────────────────────────────────────
// Demo accounts:
//   admin@logisticarodriguez.mx / admin123   → role: 'admin'
//   cliente@empresa.com          / cliente123 → role: 'client'
// (or use the quick-access buttons on the Login page)

const DEMO_USERS = [
  { email: 'admin@logisticarodriguez.mx', password: 'admin123', name: 'Valeria Montes', role: 'admin' },
  { email: 'cliente@empresa.com', password: 'cliente123', name: 'Roberto Cárdenas', role: 'client' },
];

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem('lr-user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem('lr-user', JSON.stringify(user));
    else localStorage.removeItem('lr-user');
  }, [user]);

  const login = (identifier, password) => {
    const found = DEMO_USERS.find(
      (u) =>
        (u.email.toLowerCase() === identifier.trim().toLowerCase() ||
          u.email.split('@')[0] === identifier.trim().toLowerCase()) &&
        u.password === password
    );
    if (!found) return false;
    setUser({ name: found.name, email: found.email, role: found.role });
    return true;
  };

  const quickLogin = (role) => {
    const found = DEMO_USERS.find((u) => u.role === role);
    setUser({ name: found.name, email: found.email, role: found.role });
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, quickLogin, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
