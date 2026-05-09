import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('shopsense_user');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    const userData = { email, name: email.split('@')[0], avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}` };
    localStorage.setItem('shopsense_user', JSON.stringify(userData));
    setUser(userData);
    setLoading(false);
    return userData;
  };

  const signup = async (name, email, password) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1100));
    const userData = { email, name, avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}` };
    localStorage.setItem('shopsense_user', JSON.stringify(userData));
    setUser(userData);
    setLoading(false);
    return userData;
  };

  const logout = () => {
    localStorage.removeItem('shopsense_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
