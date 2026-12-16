import { Heart, ChevronRight } from 'lucide-react';
import DreamyBackground from './DreamyBackground';

interface LetterScreenProps {
  heading: string;
  body: string;
  signature: string;
  continueLabel: string;
  onContinue: () => void;
}

export default function LetterScreen({
  heading,
  body,
  signature,
  continueLabel,
  onContinue,
}: LetterScreenProps) {
  return (
    <div className="relative min-h-screen overflow-hidden flex items-center justify-center px-5 py-12 animate-fade-in">
      <DreamyBackground />

      <div className="relative z-10 w-full max-w-xl">
        <div className="mb-8 text-center animate-fade-in-up">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-white/70 shadow-lg shadow-blush-200/50 backdrop-blur-sm animate-float-slow">
            <Heart className="h-6 w-6 text-blush-500" fill="currentColor" />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-rosegold-600 leading-snug">
            {heading}
          </h1>
        </div>

        <div className="relative animate-fade-in-up rounded-[2rem] border border-white/80 bg-white/75 p-6 sm:p-10 shadow-xl shadow-lavender-200/40 backdrop-blur-md" style={{ animationDelay: '0.15s' }}>
          <div className="absolute inset-x-0 top-0 h-1.5 rounded-t-[2rem] bg-gradient-to-r from-blush-300 via-cream-200 to-lavender-300" />

          <p className="whitespace-pre-line font-body text-base sm:text-lg text-rosegold-600 leading-[1.8]">
            {body}
          </p>

          <div className="mt-8 border-t border-dashed border-rosegold-200 pt-6 text-right">
            <p className="font-script text-3xl text-blush-600">{signature}</p>
          </div>

          <div className="mt-8 flex justify-center">
            <button
              onClick={onContinue}
              className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-blush-400 via-blush-500 to-lavender-400 px-8 py-3.5 font-body text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-blush-300/60 transition-all duration-300 hover:shadow-xl hover:shadow-lavender-300/60 hover:brightness-110 active:scale-95"
            >
              {continueLabel}
              <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
