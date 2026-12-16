import { useState } from 'react';
import { Lock, LogIn } from 'lucide-react';

interface AdminLoginScreenProps {
  onLogin: () => void;
}

export default function AdminLoginScreen({ onLogin }: AdminLoginScreenProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'hirthikveera') {
      setError('');
      onLogin();
    } else {
      setError('Incorrect password. Please try again.');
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
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Admin password"
          className="mt-6 w-full rounded-2xl border border-lavender-200 bg-white px-4 py-3 font-body text-ink-700 placeholder-ink-600/50 outline-none transition-all duration-300 focus:border-lavender-400 focus:ring-4 focus:ring-lavender-200/60"
        />

        {error && (
          <p className="mt-4 rounded-xl bg-blush-100/80 px-4 py-2.5 text-center font-body text-xs font-semibold text-blush-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-lavender-500 px-6 py-3.5 font-body text-sm font-bold uppercase tracking-widest text-white shadow-lg shadow-lavender-300/60 transition-all duration-300 hover:brightness-110 active:scale-[0.98]"
        >
          <LogIn className="h-4 w-4" />
          Enter Dashboard
        </button>
      </form>
    </div>
  );
}
