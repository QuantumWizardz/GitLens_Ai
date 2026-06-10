import { create } from 'zustand';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

export const useAuth = create((set) => ({
  user: null,
  session: null,
  loading: true,
  setUser: (user) => set({ user }),
  setSession: (session) => set({ session }),
  setLoading: (loading) => set({ loading }),
  
  signInWithGithub: async () => {
    if (!supabase) return { error: { message: "Supabase not configured in client environment" } };
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: {
        redirectTo: `${window.location.origin}/dashboard`
      }
    });
    return { data, error };
  },

  signInWithEmail: async (email, password) => {
    if (!supabase) return { error: { message: "Supabase not configured" } };
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (data.user) set({ user: data.user, session: data.session });
    return { data, error };
  },

  signUpWithEmail: async (email, password) => {
    if (!supabase) return { error: { message: "Supabase not configured" } };
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (data.user) set({ user: data.user, session: data.session });
    return { data, error };
  },

  signOut: async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    set({ user: null, session: null });
  }
}));

if (supabase) {
  supabase.auth.getSession().then(({ data: { session } }) => {
    useAuth.getState().setSession(session);
    useAuth.getState().setUser(session?.user ?? null);
    useAuth.getState().setLoading(false);
  });

  supabase.auth.onAuthStateChange((_event, session) => {
    useAuth.getState().setSession(session);
    useAuth.getState().setUser(session?.user ?? null);
    useAuth.getState().setLoading(false);
  });
} else {
  useAuth.getState().setLoading(false);
}
