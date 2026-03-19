import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';
import { users, StoredUser } from '../data/users';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('medfinder_user');
    return stored ? (JSON.parse(stored) as User) : null;
  });

  const login = async (email: string, password: string): Promise<boolean> => {
    // Real data from local `users` store (could be swapped with API call)
    const matched = users.find(
      (u: StoredUser) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
    );

    if (!matched) {
      return false;
    }

    const nextUser: User = { email: matched.email, role: matched.role };
    setUser(nextUser);
    localStorage.setItem('medfinder_user', JSON.stringify(nextUser));

    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('medfinder_user');
  };

  const isAuthenticated = user !== null;

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};