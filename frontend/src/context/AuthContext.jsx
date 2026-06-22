import React, { createContext, useState, useEffect } from 'react';
import { apiFetch } from '../api/client';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('classroom_user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = async (credentials) => {
    
    const response = await apiFetch(`${process.env.REACT_APP_API_BASE || ''}/login`, {
      method: 'POST',
      body: JSON.stringify(credentials),
      headers: { 'Content-Type': 'application/json' },
    });
    const data = await response.json();
    if (data && data.token) {
      const userData = { ...data, role: data.role || 'student' };
      localStorage.setItem('classroom_user', JSON.stringify(userData));
      setUser(userData);
    }
    return data;
  };

  const logout = () => {
    localStorage.removeItem('classroom_user');
    setUser(null);
  };

  
  useEffect(() => {
    const handler = () => {
      const stored = localStorage.getItem('classroom_user');
      setUser(stored ? JSON.parse(stored) : null);
    };
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
