import { Heart, Camera } from 'lucide-react';
import DreamyBackground from './DreamyBackground';
import { Sparkle } from './Celebration';

interface MemoriesScreenProps {
  heading: string;
  intro: string;
  photos: { src: string | null; caption: string }[];
  continueLabel: string;
  onContinue: () => void;
}

export default function MemoriesScreen({
  heading,
  intro,
  photos,
  continueLabel,
  onContinue,
}: MemoriesScreenProps) {
  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col px-5 py-12 animate-fade-in">
      <DreamyBackground />

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Sparkle className="absolute top-[10%] left-[8%] h-5 w-5 text-rosegold-300" delay="0.3s" />
        <Sparkle className="absolute top-[18%] right-[10%] h-6 w-6 text-blush-300" delay="0.9s" />
        <Sparkle className="absolute bottom-[12%] left-[15%] h-4 w-4 text-lavender-300" delay="1.4s" />
        <Sparkle className="absolute bottom-[20%] right-[18%] h-5 w-5 text-cream-300" delay="0.6s" />
      </div>

      <div className="relative z-10 flex w-full flex-1 items-start justify-center">
        <div className="w-full max-w-3xl">
          <div className="mb-10 text-center animate-fade-in-up">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-white/70 shadow-lg shadow-blush-200/50 backdrop-blur-sm animate-float-slow">
              <Camera className="h-6 w-6 text-blush-500" />
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-semibold text-rosegold-600 leading-snug">
              {heading}
            </h1>
            <p className="mx-auto mt-4 max-w-md font-body text-sm sm:text-base text-rosegold-500 leading-relaxed">
              {intro}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 px-2 sm:px-6">
            {photos
              .filter((photo) => photo.src)
              .map((photo, i) => (
              <div
                key={i}
                className={`animate-fade-in-up ${
                  i % 2 === 0 ? 'sm:rotate-[-2.5deg]' : 'sm:rotate-[2.5deg]'
                }`}
                style={{ animationDelay: `${0.15 + i * 0.12}s` }}
              >
                <figure className="group relative rounded-lg bg-white p-3 pb-4 shadow-xl shadow-lavender-200/50 transition-all duration-500 hover:rotate-0 hover:scale-[1.03] hover:shadow-2xl hover:shadow-blush-200/60">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-gradient-to-br from-blush-50 to-lavender-100">
                    <img
                      src={photo.src as string}
                      alt={photo.caption || `Memory ${i + 1}`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  {photo.caption && (
                    <figcaption className="pt-3 text-center font-script text-2xl text-rosegold-500">
                      {photo.caption}
                    </figcaption>
                  )}
                  <div className="pointer-events-none absolute -top-2 -right-2 flex h-7 w-7 rotate-12 items-center justify-center rounded-full bg-blush-200/90 shadow-md sm:opacity-0 sm:transition-opacity sm:duration-500 sm:group-hover:opacity-100">
                    <Heart className="h-3.5 w-3.5 text-white" fill="currentColor" />
                  </div>
                </figure>
              </div>
            ))}
          </div>
          {photos.every((p) => !p.src) && (
            <p className="mt-4 text-center font-script text-2xl text-blush-300 animate-fade-in">
              Memories are being gathered…
            </p>
          )}

          <div className="mt-12 flex justify-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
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
