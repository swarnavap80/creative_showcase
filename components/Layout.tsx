
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="sticky top-0 z-50 glass border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-black text-white rounded-lg flex items-center justify-center font-bold">C</div>
              <span className="text-xl font-serif font-bold tracking-tight text-gray-900 hidden sm:block">CreativeShowcase</span>
            </Link>

            <div className="flex items-center gap-4">
              {!isAuthPage && (
                <>
                  {user ? (
                    <>
                      <Link to="/dashboard" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                        Dashboard
                      </Link>
                      <button 
                        onClick={onLogout}
                        className="text-sm font-medium text-red-500 hover:text-red-700 transition-colors"
                      >
                        Logout
                      </button>
                      <Link to="/dashboard" className="w-9 h-9 rounded-full bg-indigo-100 border border-indigo-200 flex items-center justify-center text-indigo-700 font-bold overflow-hidden shadow-sm">
                        {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : user.username.charAt(0).toUpperCase()}
                      </Link>
                    </>
                  ) : (
                    <div className="flex items-center gap-3">
                      <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900 px-3 py-2">
                        Login
                      </Link>
                      <Link to="/signup" className="bg-black text-white text-sm font-medium px-5 py-2 rounded-full hover:bg-gray-800 transition-all shadow-md">
                        Sign Up
                      </Link>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="py-12 border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400 text-sm font-serif italic">Created for Artists & Visionaries</p>
          <p className="mt-2 text-xs text-gray-300">&copy; 2024 CreativeShowcase. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
