
import { useState } from 'react';
import { Heart, Lock, Cake, ChevronRight, Shield } from 'lucide-react';
import DreamyBackground from './DreamyBackground';

interface LoginScreenProps {
  content: {
    heading: string;
    subheading: string;
    namePlaceholder: string;
    dobPlaceholder: string;
    buttonLabel: string;
    helper: string;
  };
  onUnlock: (name: string) => void;
  onAdmin?: () => void;
}

export default function LoginScreen({
  content,
  onUnlock,
  onAdmin,
}: LoginScreenProps) {
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !dob.trim()) {
      setError('Please enter your name and special day.');
      return;
    }

    const enteredName = name.trim().toLowerCase();
    const enteredDOB = dob.trim();

    const parts = enteredDOB.split(/[/-]/);

    const day = parts[0]?.padStart(2, '0');
    const month = parts[1]?.padStart(2, '0');

    const correctName = 'kailashini';
    const correctDay = '17';
    const correctMonth = '12';

    if (
      enteredName !== correctName ||
      day !== correctDay ||
      month !== correctMonth
    ) {
      setError('Oops! Those details do not match. Try again, beautiful.');
      return;
    }

    setError('');
    onUnlock('Kailashini');
  };

  return (
    <div className="relative min-h-screen overflow-hidden flex items-center justify-center px-5 py-10 animate-fade-in">
      <DreamyBackground />

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-8 text-center animate-fade-in-up">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white/70 shadow-lg shadow-blush-200/50 backdrop-blur-sm animate-float-slow">
            <Heart className="h-7 w-7 text-blush-500" fill="currentColor" />
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-rosegold-600 leading-tight">
            {content.heading}
          </h1>

          <p className="mt-4 font-body text-sm sm:text-base text-rosegold-500 leading-relaxed">
            {content.subheading}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="animate-fade-in-up rounded-3xl border border-white/80 bg-white/70 p-6 sm:p-8 shadow-xl shadow-lavender-200/40 backdrop-blur-md"
          style={{ animationDelay: '0.15s' }}
        >
          <label className="block">
            <span className="mb-2 flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-widest text-lavender-500">
              <Heart className="h-3.5 w-3.5" /> Your Name
            </span>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={content.namePlaceholder}
              className="w-full rounded-2xl border border-lavender-200 bg-white/80 px-4 py-3 font-body text-ink-700 placeholder-rosegold-300 outline-none transition-all duration-300 focus:border-blush-400 focus:ring-4 focus:ring-blush-200/60"
            />
          </label>

          <label className="mt-5 block">
            <span className="mb-2 flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-widest text-lavender-500">
              <Cake className="h-3.5 w-3.5" /> Date of Birth
            </span>

            <input
              type="text"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              placeholder="DD/MM (Example: 17/12)"
              className="w-full rounded-2xl border border-lavender-200 bg-white/80 px-4 py-3 font-body text-ink-700 placeholder-rosegold-300 outline-none transition-all duration-300 focus:border-blush-400 focus:ring-4 focus:ring-blush-200/60"
            />
          </label>

          {error && (
            <p className="mt-4 rounded-xl bg-blush-100/80 px-4 py-2.5 text-center font-body text-xs font-semibold text-blush-600 animate-fade-in">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="group mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blush-400 via-blush-500 to-lavender-400 px-6 py-4 font-body text-sm font-bold uppercase tracking-widest text-white shadow-lg shadow-blush-300/60 transition-all duration-300 hover:shadow-xl hover:shadow-lavender-300/60 hover:brightness-110 active:scale-[0.98]"
          >
            <Lock className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
            {content.buttonLabel}
            <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <p className="mt-5 text-center font-script text-lg text-rosegold-400">
            {content.helper}
          </p>
        </form>

        {onAdmin && (
          <button
            type="button"
            onClick={onAdmin}
            className="mx-auto mt-8 flex items-center gap-1.5 rounded-full px-4 py-1.5 font-body text-[10px] font-semibold uppercase tracking-widest text-ink-600/40 transition-colors duration-300 hover:text-lavender-500"
            aria-label="Admin login"
          >
            <Shield className="h-3 w-3" />
            Admin
          </button>
        )}
      </div>
    </div>
  );
}
