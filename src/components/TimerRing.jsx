import React from 'react';

export default function TimerRing({ progress, display, phase, isRunning, size = 280 }) {
  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - progress * circumference;

  const phaseColors = {
    work: '#408A71',
    short: '#285A48',
    long: '#B0E4CC',
  };
  const color = phaseColors[phase] || '#408A71';

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      {/* Background glow */}
      {isRunning && (
        <div
          className="absolute inset-0 rounded-full opacity-20 animate-pulse"
          style={{ background: `radial-gradient(circle, ${color}60, transparent 70%)` }}
        />
      )}

      <svg width={size} height={size} className="absolute top-0 left-0 -rotate-90">
        {/* Track */}
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          className="text-forest-200/20 dark:text-forest-800/40"
        />
        {/* Progress */}
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.9s linear' }}
        />
      </svg>

      {/* Time display */}
      <div className="relative flex flex-col items-center select-none">
        <span
          className="font-mono font-semibold leading-none tracking-widest text-forest-950 dark:text-forest-200"
          style={{ fontSize: size * 0.18 }}
        >
          {display}
        </span>
        <span
          className="font-body font-medium mt-1 tracking-widest uppercase"
          style={{ fontSize: size * 0.055, color }}
        >
          {phase === 'work' ? 'Focus' : phase === 'short' ? 'Short Break' : 'Long Break'}
        </span>
      </div>
    </div>
  );
}
