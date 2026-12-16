import { useMemo } from 'react';

interface ParticleSpec {
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
  opacity: number;
}

function buildParticles(count: number, seed: number): ParticleSpec[] {
  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  return Array.from({ length: count }, () => ({
    left: `${rand() * 100}%`,
    top: `${rand() * 100}%`,
    size: 2 + rand() * 4,
    delay: `${rand() * 4}s`,
    duration: `${2 + rand() * 3}s`,
    opacity: 0.3 + rand() * 0.6,
  }));
}

export default function DreamyBackground() {
  const sparkles = useMemo(() => buildParticles(26, 42), []);
  const orbs = useMemo(
    () => [
      { cls: 'bg-blush-200/60', pos: 'top-[-6rem] left-[-4rem]', size: 'h-72 w-72', delay: '0s' },
      { cls: 'bg-lavender-200/70', pos: 'top-[20%] right-[-6rem]', size: 'h-80 w-80', delay: '-5s' },
      { cls: 'bg-rosegold-100/80', pos: 'bottom-[-5rem] left-[15%]', size: 'h-64 w-64', delay: '-9s' },
      { cls: 'bg-cream-200/70', pos: 'bottom-[25%] right-[10%]', size: 'h-40 w-40', delay: '-3s' },
    ],
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-b from-blush-50 via-lavender-50 to-cream-100" />
      {orbs.map((o, i) => (
        <div
          key={i}
          className={`absolute ${o.pos} ${o.size} ${o.cls} rounded-full blur-3xl animate-drift`}
          style={{ animationDelay: o.delay }}
        />
      ))}
      {sparkles.map((p, i) => (
        <svg
          key={i}
          className="absolute animate-twinkle text-rosegold-300"
          style={{
            left: p.left,
            top: p.top,
            width: p.size * 2,
            height: p.size * 2,
            animationDelay: p.delay,
            animationDuration: p.duration,
            opacity: p.opacity,
          }}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" />
        </svg>
      ))}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white/50 to-transparent" />
    </div>
  );
}
