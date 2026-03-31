import React, { useState } from 'react';

export default function TaskCard({ task, onDelete, onEdit, onStatusChange, isActive, onSelect }) {
  const [confirming, setConfirming] = useState(false);
  const statusColors = {
    pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
    'in-progress': 'bg-forest-200/50 text-forest-800 dark:bg-forest-800/40 dark:text-forest-200',
    completed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  };

  return (
    <div
      className={`
        group relative rounded-xl border p-4 transition-all duration-200 cursor-pointer animate-slide-up
        ${isActive
          ? 'border-forest-600 bg-forest-600/10 dark:bg-forest-600/20 shadow-md shadow-forest-600/20'
          : 'border-forest-200/40 dark:border-forest-800/60 bg-white dark:bg-forest-950/60 hover:border-forest-600/50 hover:shadow-sm'
        }
      `}
      onClick={() => onSelect && onSelect(task)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className={`font-body font-semibold text-sm truncate ${task.get('status') === 'completed' ? 'line-through text-forest-600/50 dark:text-forest-200/40' : 'text-forest-950 dark:text-forest-200'}`}>
              {task.get('title')}
            </h3>
            <span className={`flex-shrink-0 text-xs font-body font-medium px-2 py-0.5 rounded-full ${statusColors[task.get('status')] || statusColors.pending}`}>
              {task.get('status')}
            </span>
          </div>
          {task.get('description') && (
            <p className="text-xs font-body text-forest-800/60 dark:text-forest-200/50 line-clamp-2">
              {task.get('description')}
            </p>
          )}
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xs font-mono text-forest-600/70 dark:text-forest-200/40">
              🍅 {task.get('pomodoroCount') || 0} sessions
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity" onClick={e => e.stopPropagation()}>
          {task.get('status') !== 'completed' && (
            <button
              onClick={() => onStatusChange(task, task.get('status') === 'in-progress' ? 'completed' : 'in-progress')}
              className="p-1.5 rounded-lg text-forest-600 hover:bg-forest-200/40 dark:hover:bg-forest-800/60 transition-colors"
              title="Change status"
            >
              {task.get('status') === 'in-progress' ? '✅' : '▶️'}
            </button>
          )}
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 rounded-lg text-forest-600 hover:bg-forest-200/40 dark:hover:bg-forest-800/60 transition-colors"
          >
            ✏️
          </button>
          {confirming ? (
            <button
              onClick={() => { onDelete(task); setConfirming(false); }}
              className="p-1.5 rounded-lg text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors text-xs font-body font-semibold"
            >
              Sure?
            </button>
          ) : (
            <button
              onClick={() => setConfirming(true)}
              className="p-1.5 rounded-lg text-forest-600 hover:bg-red-100 dark:hover:bg-red-900/30 hover:text-red-500 transition-colors"
            >
              🗑️
            </button>
          )}
        </div>
      </div>

      {isActive && (
        <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-forest-600 animate-pulse" />
      )}
    </div>
  );
}
