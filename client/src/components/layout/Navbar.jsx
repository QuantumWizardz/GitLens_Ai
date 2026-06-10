import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../store/useAuth';
import { LogOut, User } from 'lucide-react';

export function Navbar() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <nav className="border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-4 md:px-10 h-20 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-tight flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center text-white font-black shadow-lg shadow-accent-blue/20">
            GL
          </div>
          GitLens Ai
        </Link>
        
        <div className="flex items-center gap-6">
          <Link to="/" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">Home</Link>
          <Link to="/compare" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">Compare</Link>
          {user && (
            <Link to="/dashboard" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">Dashboard</Link>
          )}
          
          <div className="h-6 w-px bg-border-subtle mx-2 hidden sm:block"></div>
          
          {user ? (
            <div className="flex items-center gap-4">
              <button onClick={() => navigate('/profile')} className="w-9 h-9 rounded-full bg-surface-elevated border border-border flex items-center justify-center text-text-primary hover:border-accent-blue transition-colors">
                <User size={18} />
              </button>
              <button onClick={handleSignOut} className="text-sm font-medium text-text-secondary hover:text-accent-red transition-colors flex items-center gap-2">
                <LogOut size={16} />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          ) : (
            <Link to="/auth" className="text-sm font-semibold bg-white text-black px-6 py-2.5 rounded-full hover:bg-gray-200 transition-colors shadow-md">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
