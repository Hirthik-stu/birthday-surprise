import { Sparkles } from 'lucide-react';
import DreamyBackground from './DreamyBackground';
import { Sparkle } from './Celebration';

interface VisionBoardScreenProps {
  heading: string;
  message: string;
  imageSrc: string | null;
  continueLabel: string;
  onContinue: () => void;
}

export default function VisionBoardScreen({
  heading,
  message,
  imageSrc,
  continueLabel,
  onContinue,
}: VisionBoardScreenProps) {
  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col px-5 py-12 animate-fade-in">
      <DreamyBackground />

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Sparkle className="absolute top-[10%] left-[10%] h-5 w-5 text-lavender-300" delay="0.4s" />
        <Sparkle className="absolute top-[16%] right-[12%] h-6 w-6 text-blush-300" delay="1s" />
        <Sparkle className="absolute bottom-[16%] left-[14%] h-4 w-4 text-cream-300" delay="1.6s" />
        <Sparkle className="absolute bottom-[24%] right-[8%] h-5 w-5 text-rosegold-300" delay="0.7s" />
      </div>

      <div className="relative z-10 flex w-full flex-1 items-start justify-center">
        <div className="w-full max-w-3xl">
          <div className="mb-8 text-center animate-fade-in-up">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-white/70 shadow-lg shadow-lavender-200/50 backdrop-blur-sm animate-float-slow">
              <Sparkles className="h-6 w-6 text-lavender-500" />
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-semibold text-rosegold-600 leading-snug">
              {heading}
            </h1>
          </div>

          <div
            className="animate-scale-in rounded-[2rem] border border-white/80 bg-white/75 p-3 sm:p-5 shadow-xl shadow-lavender-200/40 backdrop-blur-md"
            style={{ animationDelay: '0.15s' }}
          >
            <div className="overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-blush-50 via-lavender-50 to-cream-100">
              {imageSrc ? (
                <img
                  src={imageSrc}
                  alt="2026 vision board"
                  className="h-auto w-full object-contain"
                />
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 text-lavender-400">
                  <Sparkles className="h-10 w-10" />
                  <p className="font-script text-2xl text-lavender-400">
                    A vision of our future lives here
                  </p>
                </div>
              )}
            </div>
          </div>

          {message && (
            <div
              className="mt-8 animate-fade-in-up rounded-[2rem] border border-white/80 bg-white/75 p-6 sm:p-8 shadow-lg shadow-blush-200/40 backdrop-blur-md"
              style={{ animationDelay: '0.3s' }}
            >
              <p className="text-center font-body text-base sm:text-lg text-rosegold-600 leading-[1.8] whitespace-pre-line">
                {message}
              </p>
            </div>
          )}

          <div className="mt-10 flex justify-center animate-fade-in-up" style={{ animationDelay: '0.45s' }}>
            <button
              onClick={onContinue}
              className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-blush-400 via-blush-500 to-lavender-400 px-8 py-3.5 font-body text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-blush-300/60 transition-all duration-300 hover:shadow-xl hover:shadow-lavender-300/60 hover:brightness-110 active:scale-95"
            >
              {continueLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
