import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, User, Shield, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';

const Navbar: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-strong sticky top-0 z-50 border-b border-neutral-200/50 dark:border-neutral-700/50"
    >
      <div className="container-custom">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-3">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-br from-primary-500 to-primary-600 text-white p-2.5 rounded-xl shadow-soft"
            >
              <Heart className="w-6 h-6" fill="currentColor" />
            </motion.div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-gradient">MediFinder</span>
              <span className="text-xs text-neutral-600 dark:text-neutral-400 -mt-1">Ghana</span>
            </div>
          </Link>

          <div className="flex items-center space-x-4">
            <ThemeToggle />
            
            {isAuthenticated ? (
              <>
                <div className="hidden sm:flex items-center space-x-3 px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl">
                  <div className="flex items-center space-x-2">
                    {user?.role === 'admin' ? (
                      <div className="p-1.5 bg-accent-100 dark:bg-accent-900/30 rounded-lg">
                        <Shield className="h-4 w-4 text-accent-600 dark:text-accent-400" />
                      </div>
                    ) : (
                      <div className="p-1.5 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                        <User className="h-4 w-4 text-primary-600 dark:text-primary-400" />
                      </div>
                    )}
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                        {user?.email?.split('@')[0]}
                      </span>
                      <span className="text-xs text-neutral-500 dark:text-neutral-400 capitalize">
                        {user?.role}
                      </span>
                    </div>
                  </div>
                </div>
                
                {user?.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="hidden sm:inline-flex items-center px-4 py-2 text-sm font-medium text-accent-600 dark:text-accent-400 hover:text-accent-700 dark:hover:text-accent-300 hover:bg-accent-50 dark:hover:bg-accent-900/20 rounded-xl transition-all duration-200"
                  >
                    Admin Panel
                  </Link>
                )}
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleLogout}
                  className="flex items-center space-x-2 bg-error-500 hover:bg-error-600 active:bg-error-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 shadow-soft hover:shadow-medium"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Logout</span>
                </motion.button>
              </>
            ) : (
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  to="/login"
                  className="btn-primary"
                >
                  Get Started
                </Link>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;