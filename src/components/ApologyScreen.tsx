import { Heart, RotateCcw } from 'lucide-react';
import DreamyBackground from './DreamyBackground';
import { Sparkle } from './Celebration';

interface ApologyScreenProps {
  heading: string;
  body: string;
  signature: string;
  replayLabel: string;
  onReplay: () => void;
}

export default function ApologyScreen({
  heading,
  body,
  signature,
  replayLabel,
  onReplay,
}: ApologyScreenProps) {
  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col px-5 py-12 animate-fade-in">
      <DreamyBackground />

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Sparkle className="absolute top-[12%] left-[10%] h-5 w-5 text-rosegold-300" delay="0.4s" />
        <Sparkle className="absolute top-[20%] right-[12%] h-6 w-6 text-lavender-300" delay="1s" />
        <Sparkle className="absolute bottom-[14%] left-[18%] h-4 w-4 text-blush-300" delay="0.2s" />
      </div>

      <div className="relative z-10 flex w-full flex-1 items-start justify-center">
        <div className="w-full max-w-xl">
          <div className="mb-8 text-center animate-fade-in-up">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-white/70 shadow-lg shadow-lavender-200/50 backdrop-blur-sm animate-float-slow">
              <Heart className="h-6 w-6 text-lavender-400" fill="currentColor" />
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-rosegold-600 leading-snug">
              {heading}
            </h1>
          </div>

          <div
            className="relative animate-fade-in-up rounded-[2rem] border border-white/80 bg-white/75 p-6 sm:p-10 shadow-xl shadow-blush-200/40 backdrop-blur-md"
            style={{ animationDelay: '0.15s' }}
          >
            <div className="absolute inset-x-0 top-0 h-1.5 rounded-t-[2rem] bg-gradient-to-r from-lavender-300 via-cream-200 to-blush-300" />

            <p className="whitespace-pre-line font-body text-base sm:text-lg text-rosegold-600 leading-[1.8]">
              {body}
            </p>

            <div className="mt-8 border-t border-dashed border-rosegold-200 pt-6 text-right">
              <p className="font-script text-3xl text-blush-600">{signature}</p>
            </div>
          </div>

          <div className="mt-10 flex justify-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <button
              onClick={onReplay}
              className="group flex items-center gap-2.5 rounded-full bg-gradient-to-r from-lavender-400 via-blush-400 to-rosegold-400 px-8 py-4 font-body text-sm font-bold uppercase tracking-widest text-white shadow-lg shadow-lavender-300/60 transition-all duration-300 hover:shadow-xl hover:shadow-blush-300/60 hover:brightness-110 active:scale-95"
            >
              <RotateCcw className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-180" />
              {replayLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
