import { useState } from 'react';
import { Lock, LogIn } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { ADMIN_UID, requireSupabaseClient } from '../supabase';

interface AdminLoginScreenProps {
  onLogin: (user: User) => void;
}

export default function AdminLoginScreen({ onLogin }: AdminLoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const client = requireSupabaseClient();
      const { data, error: signInError } = await client.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (signInError) throw signInError;

      if (data.user.id !== ADMIN_UID) {
        const { error: signOutError } = await client.auth.signOut();
        if (signOutError) {
          throw new Error('This account is not authorized, and its session could not be cleared.');
        }
        throw new Error('This account is not authorized to access the dashboard.');
      }

      onLogin(data.user);
    } catch (loginError) {
      setError(
        loginError instanceof Error
          ? loginError.message
          : 'Could not sign in. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-lavender-50 flex items-center justify-center px-5">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-3xl border border-lavender-200 bg-white/90 p-8 shadow-xl shadow-lavender-200/40"
      >
        <div className="mb-6 flex h-14 w-14 mx-auto items-center justify-center rounded-full bg-lavender-100">
          <Lock className="h-6 w-6 text-lavender-500" />
        </div>
        <h1 className="text-center font-display text-2xl font-semibold text-rosegold-600">
          Admin Login
        </h1>
        <p className="mt-2 text-center font-body text-sm text-ink-600">
          This area is for the site owner only.
        </p>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Admin email"
          autoComplete="username"
          required
          disabled={loading}
          className="mt-6 w-full rounded-2xl border border-lavender-200 bg-white px-4 py-3 font-body text-ink-700 placeholder-ink-600/50 outline-none transition-all duration-300 focus:border-lavender-400 focus:ring-4 focus:ring-lavender-200/60 disabled:opacity-60"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Admin password"
          autoComplete="current-password"
          required
          disabled={loading}
          className="mt-3 w-full rounded-2xl border border-lavender-200 bg-white px-4 py-3 font-body text-ink-700 placeholder-ink-600/50 outline-none transition-all duration-300 focus:border-lavender-400 focus:ring-4 focus:ring-lavender-200/60 disabled:opacity-60"
        />

        {error && (
          <p
            role="alert"
            className="mt-4 rounded-xl bg-blush-100/80 px-4 py-2.5 text-center font-body text-xs font-semibold text-blush-600"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-lavender-500 px-6 py-3.5 font-body text-sm font-bold uppercase tracking-widest text-white shadow-lg shadow-lavender-300/60 transition-all duration-300 hover:brightness-110 active:scale-[0.98] disabled:cursor-wait disabled:opacity-60"
        >
          <LogIn className="h-4 w-4" />
          {loading ? 'Signing In...' : 'Enter Dashboard'}
        </button>
      </form>
    </div>
  );
}
