import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../store/useAuth';
import { Card } from '../components/ui/Card';
import { toast } from 'react-hot-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { signInWithEmail, signUpWithEmail, signInWithGithub } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    let res;
    if (isSignUp) {
      res = await signUpWithEmail(email, password);
    } else {
      res = await signInWithEmail(email, password);
    }

    if (res.error) {
      toast.error(res.error.message || "Authentication failed");
    } else {
      toast.success(isSignUp ? "Account created successfully!" : "Logged in successfully!");
      navigate('/dashboard');
    }
    
    setIsSubmitting(false);
  };

  const handleGithubLogin = async () => {
    const res = await signInWithGithub();
    if (res?.error) {
      toast.error(res.error.message || "GitHub login failed");
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 shadow-2xl">
        <h2 className="text-3xl font-bold mb-6 text-center tracking-tight">
          {isSignUp ? 'Create an Account' : 'Welcome Back'}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-surface-elevated border border-border rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:border-accent-blue transition-colors"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-surface-elevated border border-border rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:border-accent-blue transition-colors"
              required
              minLength={6}
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-text-primary text-background font-semibold rounded-xl py-3.5 hover:bg-gray-200 transition-colors disabled:opacity-50 mt-2"
          >
            {isSubmitting ? 'Processing...' : (isSignUp ? 'Sign Up' : 'Log In')}
          </button>
        </form>

        <div className="my-6 flex items-center">
          <div className="flex-1 border-t border-border-subtle"></div>
          <span className="px-4 text-sm text-text-muted">or continue with</span>
          <div className="flex-1 border-t border-border-subtle"></div>
        </div>

        <button
          onClick={handleGithubLogin}
          className="w-full flex items-center justify-center gap-2 bg-[#24292e] text-white font-medium rounded-xl py-3 hover:bg-[#2f363d] transition-colors"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
          GitHub
        </button>

        <p className="mt-8 text-center text-sm text-text-secondary">
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-accent-blue hover:text-blue-400 hover:underline font-medium transition-colors"
          >
            {isSignUp ? 'Log in' : 'Sign up'}
          </button>
        </p>
      </Card>
    </div>
  );
}
