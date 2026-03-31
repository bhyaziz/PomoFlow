import React from 'react';

export default function StatsCard({ icon, label, value, sub, color = '#408A71' }) {
  return (
    <div className="relative rounded-2xl border border-forest-200/30 dark:border-forest-800/50 bg-white dark:bg-forest-950/60 p-5 overflow-hidden group hover:border-forest-600/40 transition-all duration-300">
      <div
        className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-10 -translate-y-6 translate-x-6 transition-all duration-300 group-hover:opacity-20 group-hover:scale-110"
        style={{ background: color }}
      />
      <div className="relative">
        <div className="text-2xl mb-2">{icon}</div>
        <div className="font-display font-bold text-3xl text-forest-950 dark:text-forest-200 mb-0.5" style={{ color }}>
          {value}
        </div>
        <div className="font-body font-medium text-sm text-forest-800 dark:text-forest-200/70">{label}</div>
        {sub && <div className="font-body text-xs text-forest-600/60 dark:text-forest-200/40 mt-0.5">{sub}</div>}
      </div>
    </div>
  );
}
