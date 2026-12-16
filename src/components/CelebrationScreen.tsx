import { Heart, Gift, Star } from 'lucide-react';
import { Confetti, Balloons, Sparkle } from './Celebration';

interface CelebrationScreenProps {
  name: string;
  content: {
    eyebrow: string;
    titlePrefix: string;
    titleSuffix: string;
    message: string;
  };
  fading: boolean;
}

export default function CelebrationScreen({ name, content, fading }: CelebrationScreenProps) {
  return (
    <div
      className={`relative min-h-screen overflow-hidden flex items-center justify-center px-6 bg-gradient-to-b from-blush-100 via-lavender-100 to-cream-100 ${
        fading ? 'animate-fade-out' : ''
      }`}
    >
      <Confetti count={80} />
      <Balloons count={7} />

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Sparkle className="absolute top-[18%] left-[12%] h-6 w-6 text-cream-300" delay="0s" />
        <Sparkle className="absolute top-[26%] right-[15%] h-8 w-8 text-blush-300" delay="0.6s" />
        <Sparkle className="absolute bottom-[28%] left-[20%] h-5 w-5 text-lavender-300" delay="1.1s" />
        <Sparkle className="absolute bottom-[20%] right-[10%] h-7 w-7 text-rosegold-300" delay="0.3s" />
        <Sparkle className="absolute top-[50%] left-[6%] h-4 w-4 text-cream-300" delay="1.5s" />
        <Sparkle className="absolute top-[60%] right-[22%] h-5 w-5 text-blush-300" delay="0.9s" />
      </div>

      <div className="relative z-10 max-w-2xl text-center">
        <p
          className="animate-fade-in-up font-body text-xs sm:text-sm font-bold uppercase tracking-[0.4em] text-lavender-500"
          style={{ animationDelay: '0.1s' }}
        >
          {content.eyebrow}
        </p>

        <div
          className="mt-6 flex items-center justify-center gap-3 animate-fade-in-up"
          style={{ animationDelay: '0.3s' }}
        >
          <Sparkle className="h-6 w-6 text-blush-400" />
          <h1 className="animate-glow font-script text-6xl sm:text-8xl text-blush-600 leading-tight py-2">
            {content.titlePrefix}
            {name}
            {content.titleSuffix}
          </h1>
          <Sparkle className="h-6 w-6 text-blush-400" />
        </div>

        <div
          className="mx-auto mt-6 flex max-w-xs items-center gap-3 animate-fade-in-up"
          style={{ animationDelay: '0.5s' }}
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-rosegold-300" />
          <Heart className="h-5 w-5 text-blush-500" fill="currentColor" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-rosegold-300" />
        </div>

        <p
          className="mx-auto mt-6 max-w-md animate-fade-in-up font-body text-base sm:text-lg text-rosegold-600 leading-relaxed"
          style={{ animationDelay: '0.7s' }}
        >
          {content.message}
        </p>

        <div
          className="mt-10 flex items-center justify-center gap-6 animate-scale-in"
          style={{ animationDelay: '0.9s' }}
        >
          <Gift className="h-8 w-8 animate-float-slow text-lavender-400" />
          <Star className="h-6 w-6 animate-float-med text-cream-400" fill="currentColor" />
          <Heart className="h-8 w-8 animate-float-slow text-blush-400" fill="currentColor" style={{ animationDelay: '-2s' }} />
          <Star className="h-6 w-6 animate-float-med text-rosegold-300" fill="currentColor" style={{ animationDelay: '-1.5s' }} />
          <Gift className="h-8 w-8 animate-float-slow text-blush-300" style={{ animationDelay: '-3.5s' }} />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-blush-300 via-cream-200 to-lavender-300" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-lavender-300 via-cream-200 to-blush-300" />
    </div>
  );
}
