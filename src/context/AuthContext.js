import React, { createContext, useContext, useState, useEffect } from 'react';
import Parse from '../parseConfig';
const AuthContext = createContext();
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => { setUser(Parse.User.current()); setLoading(false); }, []);
  const login = async (username, password) => {
    const u = await Parse.User.logIn(username, password);
    setUser(u); return u;
  };
  const register = async (username, email, password) => {
    const u = new Parse.User();
    u.set('username', username); u.set('email', email); u.set('password', password);
    await u.signUp(); setUser(u); return u;
  };
  const logout = async () => { await Parse.User.logOut(); setUser(null); };
  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
export const useAuth = () => useContext(AuthContext);
