import { useMemo } from 'react';

interface ConfettiPiece {
  left: number;
  delay: number;
  duration: number;
  size: number;
  color: string;
  round: boolean;
}

const COLORS = ['#EC8FAD', '#F3AFC7', '#B49DD9', '#CDBEE8', '#EFDABB', '#D49FA1', '#FCF5EA'];

export function Confetti({ count = 70 }: { count?: number }) {
  const pieces = useMemo<ConfettiPiece[]>(() => {
    let s = 7;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    return Array.from({ length: count }, () => ({
      left: rand() * 100,
      delay: rand() * 4,
      duration: 4 + rand() * 4,
      size: 6 + rand() * 8,
      color: COLORS[Math.floor(rand() * COLORS.length)],
      round: rand() > 0.6,
    }));
  }, [count]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {pieces.map((p, i) => (
        <span
          key={i}
          className="absolute top-0 animate-fall"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.round ? p.size : p.size * 0.45,
            backgroundColor: p.color,
            borderRadius: p.round ? '9999px' : '2px',
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            boxShadow: '0 0 6px rgba(255,255,255,0.6)',
          }}
        />
      ))}
    </div>
  );
}

const BALLOON_COLORS: { body: string; knot: string }[] = [
  { body: 'bg-blush-300', knot: 'bg-blush-400' },
  { body: 'bg-lavender-300', knot: 'bg-lavender-400' },
  { body: 'bg-cream-200', knot: 'bg-cream-300' },
  { body: 'bg-rosegold-200', knot: 'bg-rosegold-300' },
];

interface BalloonSpec {
  left: string;
  delay: string;
  duration: string;
  scale: number;
  colorIndex: number;
}

export function Balloons({ count = 7 }: { count?: number }) {
  const balloons = useMemo<BalloonSpec[]>(() => {
    let s = 19;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    return Array.from({ length: count }, (_, i) => ({
      left: `${4 + rand() * 88}%`,
      delay: `${-rand() * 6}s`,
      duration: `${7 + rand() * 4}s`,
      scale: 0.7 + rand() * 0.6,
      colorIndex: i % BALLOON_COLORS.length,
    }));
  }, [count]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {balloons.map((b, i) => {
        const c = BALLOON_COLORS[b.colorIndex];
        return (
          <div
            key={i}
            className="absolute bottom-[-8rem] animate-float-med"
            style={{
              left: b.left,
              transform: `scale(${b.scale})`,
              animationDelay: b.delay,
              animationDuration: b.duration,
            }}
          >
            <div className="animate-sway" style={{ animationDelay: b.delay }}>
              <div className={`h-24 w-20 ${c.body} rounded-[50%] shadow-lg shadow-blush-200/50`}>
                <div className="ml-2 mt-2 h-4 w-4 rounded-full bg-white/50 blur-[2px]" />
              </div>
              <div className={`mx-auto h-2 w-2 ${c.knot} rotate-45`} />
              <div className="mx-auto h-24 w-px bg-gradient-to-b from-rosegold-300/70 to-transparent" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Sparkle({ className = '', delay = '0s' }: { className?: string; delay?: string }) {
  return (
    <svg
      className={`animate-twinkle ${className}`}
      style={{ animationDelay: delay }}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" />
    </svg>
  );
}
