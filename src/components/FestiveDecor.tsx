import { useEffect, useState, type CSSProperties } from 'react';
import { Sparkles } from 'lucide-react';

interface SnowflakeSpec {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  drift: number;
}

const SNOWFLAKES: SnowflakeSpec[] = [
  { id: 1, left: 4, size: 3, duration: 15, delay: -2, opacity: 0.55, drift: 16 },
  { id: 2, left: 10, size: 4, duration: 19, delay: -8, opacity: 0.45, drift: -18 },
  { id: 3, left: 16, size: 2.5, duration: 14, delay: -11, opacity: 0.6, drift: 14 },
  { id: 4, left: 22, size: 5, duration: 22, delay: -5, opacity: 0.4, drift: -22 },
  { id: 5, left: 28, size: 3, duration: 17, delay: -13, opacity: 0.5, drift: 20 },
  { id: 6, left: 34, size: 3.5, duration: 20, delay: -3, opacity: 0.55, drift: -14 },
  { id: 7, left: 40, size: 2.5, duration: 13, delay: -9, opacity: 0.5, drift: 12 },
  { id: 8, left: 46, size: 4.5, duration: 21, delay: -16, opacity: 0.4, drift: -18 },
  { id: 9, left: 52, size: 3, duration: 16, delay: -1, opacity: 0.6, drift: 18 },
  { id: 10, left: 58, size: 4, duration: 18, delay: -7, opacity: 0.45, drift: -16 },
  { id: 11, left: 64, size: 2.5, duration: 15, delay: -12, opacity: 0.55, drift: 14 },
  { id: 12, left: 70, size: 5, duration: 23, delay: -4, opacity: 0.38, drift: -20 },
  { id: 13, left: 76, size: 3, duration: 16, delay: -10, opacity: 0.5, drift: 16 },
  { id: 14, left: 82, size: 4, duration: 19, delay: -6, opacity: 0.48, drift: -14 },
  { id: 15, left: 88, size: 2.5, duration: 14, delay: -14, opacity: 0.55, drift: 18 },
  { id: 16, left: 94, size: 3.5, duration: 18, delay: -3, opacity: 0.45, drift: -12 },
  { id: 17, left: 7, size: 3, duration: 21, delay: -15, opacity: 0.42, drift: 12 },
  { id: 18, left: 25, size: 3, duration: 16, delay: -1, opacity: 0.52, drift: -16 },
  { id: 19, left: 43, size: 2.5, duration: 18, delay: -12, opacity: 0.46, drift: 15 },
  { id: 20, left: 61, size: 3.5, duration: 20, delay: -8, opacity: 0.5, drift: -18 },
  { id: 21, left: 79, size: 3, duration: 15, delay: -5, opacity: 0.55, drift: 14 },
  { id: 22, left: 91, size: 4, duration: 22, delay: -9, opacity: 0.42, drift: -16 },
];

export function SnowfallOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {SNOWFLAKES.map((flake) => {
        const style = {
          left: `${flake.left}%`,
          width: `${flake.size}px`,
          height: `${flake.size}px`,
          animationDuration: `${flake.duration}s`,
          animationDelay: `${flake.delay}s`,
          '--snow-opacity': `${flake.opacity}`,
          '--snow-drift': `${flake.drift}px`,
        } as CSSProperties;

        return (
          <span
            key={flake.id}
            style={style}
            className="animate-bayline-snow absolute -top-4 rounded-full bg-white/90 dark:bg-white shadow-[0_0_6px_rgba(255,255,255,0.65)] ring-1 ring-sky-200/35 dark:ring-0"
          />
        );
      })}
    </div>
  );
}

interface BulbSpec {
  cx: number;
  cy: number;
  color: string;
  glow: string;
  delay: string;
  duration: string;
}

const STRING_BULBS: BulbSpec[] = [
  { cx: 50, cy: 20, color: '#FDE68A', glow: 'rgba(251,191,36,0.55)', delay: '0s', duration: '2.6s' },
  { cx: 120, cy: 31, color: '#34D399', glow: 'rgba(16,185,129,0.55)', delay: '0.5s', duration: '3.1s' },
  { cx: 190, cy: 25, color: '#FCA5A5', glow: 'rgba(248,113,113,0.5)', delay: '1.1s', duration: '2.8s' },
  { cx: 260, cy: 13, color: '#FEF3C7', glow: 'rgba(253,230,138,0.6)', delay: '0.3s', duration: '3.4s' },
  { cx: 330, cy: 26, color: '#FBBF24', glow: 'rgba(251,191,36,0.6)', delay: '0.9s', duration: '2.5s' },
  { cx: 400, cy: 33, color: '#34D399', glow: 'rgba(16,185,129,0.55)', delay: '1.4s', duration: '3.0s' },
  { cx: 470, cy: 24, color: '#FEF3C7', glow: 'rgba(253,230,138,0.6)', delay: '0.2s', duration: '2.7s' },
  { cx: 540, cy: 13, color: '#FCA5A5', glow: 'rgba(248,113,113,0.5)', delay: '0.8s', duration: '3.2s' },
  { cx: 610, cy: 27, color: '#FDE68A', glow: 'rgba(251,191,36,0.55)', delay: '1.2s', duration: '2.9s' },
  { cx: 680, cy: 33, color: '#34D399', glow: 'rgba(16,185,129,0.55)', delay: '0.4s', duration: '2.6s' },
  { cx: 750, cy: 23, color: '#FEF3C7', glow: 'rgba(253,230,138,0.6)', delay: '1.0s', duration: '3.3s' },
  { cx: 820, cy: 13, color: '#FBBF24', glow: 'rgba(251,191,36,0.6)', delay: '0.6s', duration: '2.8s' },
  { cx: 890, cy: 27, color: '#FCA5A5', glow: 'rgba(248,113,113,0.5)', delay: '1.5s', duration: '3.1s' },
  { cx: 960, cy: 33, color: '#34D399', glow: 'rgba(16,185,129,0.55)', delay: '0.1s', duration: '2.7s' },
  { cx: 1030, cy: 22, color: '#FDE68A', glow: 'rgba(251,191,36,0.55)', delay: '0.7s', duration: '3.0s' },
  { cx: 1100, cy: 13, color: '#FEF3C7', glow: 'rgba(253,230,138,0.6)', delay: '1.3s', duration: '2.5s' },
  { cx: 1170, cy: 26, color: '#FBBF24', glow: 'rgba(251,191,36,0.6)', delay: '0.35s', duration: '2.9s' },
  { cx: 1240, cy: 32, color: '#34D399', glow: 'rgba(16,185,129,0.55)', delay: '1.05s', duration: '3.2s' },
  { cx: 1310, cy: 23, color: '#FCA5A5', glow: 'rgba(248,113,113,0.5)', delay: '0.55s', duration: '2.6s' },
  { cx: 1380, cy: 14, color: '#FDE68A', glow: 'rgba(251,191,36,0.55)', delay: '1.25s', duration: '3.1s' },
];

export function HeroStringLights() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 right-0 z-10 h-12 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-12"
        fill="none"
      >
        <path
          d="M0,10 Q130,44 260,10 Q400,44 540,10 Q680,44 820,10 Q960,44 1100,10 Q1240,44 1440,10"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.5"
        />
        {STRING_BULBS.map((bulb) => (
          <g key={bulb.cx}>
            <rect
              x={bulb.cx - 2}
              y={bulb.cy - 4}
              width="4"
              height="4"
              rx="1"
              fill="rgba(229,231,235,0.55)"
            />
            <circle
              cx={bulb.cx}
              cy={bulb.cy + 4}
              r="9"
              fill={bulb.glow}
              className="animate-bayline-twinkle"
              style={{
                animationDelay: bulb.delay,
                animationDuration: bulb.duration,
              }}
            />
            <circle
              cx={bulb.cx}
              cy={bulb.cy + 4}
              r="3.2"
              fill={bulb.color}
              className="animate-bayline-twinkle"
              style={{
                animationDelay: bulb.delay,
                animationDuration: bulb.duration,
              }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

const TARGET_2027_SAST_MS = Date.parse('2027-01-01T00:00:00+02:00');

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function getTimeLeft(): TimeLeft {
  const diff = TARGET_2027_SAST_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, arrived: false };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function NewYearCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (timeLeft.arrived) {
    return (
      <div className="inline-flex items-center gap-2 rounded-xl bg-white/10 backdrop-blur-sm border border-amber-300/35 px-4 py-2.5 text-sm font-semibold text-amber-200">
        <Sparkles className="h-4 w-4 text-amber-300 shrink-0" />
        <span>Happy New Year 2027, South Africa!</span>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: pad2(timeLeft.days) },
    { label: 'Hours', value: pad2(timeLeft.hours) },
    { label: 'Mins', value: pad2(timeLeft.minutes) },
    { label: 'Secs', value: pad2(timeLeft.seconds) },
  ];

  return (
    <div
      aria-label="Countdown to New Year 2027 in South African Standard Time"
      className="inline-flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl bg-black/30 backdrop-blur-sm border border-white/15 px-4 py-3 max-w-full"
    >
      <div className="flex items-center gap-2 text-xs font-medium text-amber-200 whitespace-nowrap">
        <Sparkles className="h-3.5 w-3.5 text-amber-300 shrink-0" />
        <span>Countdown to 2027 (SAST)</span>
      </div>
      <div className="flex items-center gap-2" role="timer" aria-live="off">
        {units.map((u, idx) => (
          <div key={u.label} className="flex items-center gap-2">
            <div className="flex items-baseline gap-1 rounded-lg bg-white/10 px-2 py-1 border border-white/10">
              <span className="font-mono text-sm sm:text-base font-bold text-white tabular-nums">
                {u.value}
              </span>
              <span className="text-[10px] font-medium text-gray-300 uppercase">
                {u.label}
              </span>
            </div>
            {idx < units.length - 1 && (
              <span aria-hidden="true" className="text-white/40 text-xs font-mono">
                :
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
