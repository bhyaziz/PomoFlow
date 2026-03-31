import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTimer } from '../hooks/useTimer';
import TimerRing from '../components/TimerRing';
import Parse from '../parseConfig';

export default function TimerPage() {
  const { user } = useAuth();
  const timer = useTimer(25);
  const [tasks, setTasks] = useState([]);
  const [activeTask, setActiveTask] = useState(null);
  const [sessions, setSessions] = useState(0);
  const [customMins, setCustomMins] = useState('');
  const [showCustom, setShowCustom] = useState(false);
  const [sessionSaved, setSessionSaved] = useState(false);

  // Fetch tasks
  useEffect(() => {
    if (!user) return;
    const Task = Parse.Object.extend('Task');
    const query = new Parse.Query(Task);
    query.equalTo('user', user);
    query.notEqualTo('status', 'completed');
    query.descending('createdAt');
    query.find().then(setTasks).catch(console.error);
  }, [user]);

  const phaseConfig = [
    { key: 'work', label: 'Focus', mins: 25 },
    { key: 'short', label: 'Short Break', mins: 5 },
    { key: 'long', label: 'Long Break', mins: 15 },
  ];

  const handleSessionComplete = async () => {
    const newCount = sessions + 1;
    setSessions(newCount);
    setSessionSaved(false);

    if (!user) return;
    try {
      // Save pomodoro session
      const PomodoroSession = Parse.Object.extend('PomodoroSession');
      const session = new PomodoroSession();
      session.set('user', user);
      session.set('startTime', timer.startTime || new Date());
      session.set('endTime', new Date());
      session.set('duration', timer.duration / 60);
      session.set('status', 'completed');
      if (activeTask) session.set('task', activeTask);
      await session.save();

      // Update task pomodoro count
      if (activeTask) {
        activeTask.increment('pomodoroCount');
        await activeTask.save();
      }

      // Update or create Stats
      const Stats = Parse.Object.extend('Stats');
      const statsQuery = new Parse.Query(Stats);
      statsQuery.equalTo('user', user);
      let stats = await statsQuery.first();
      if (!stats) {
        stats = new Stats();
        stats.set('user', user);
        stats.set('totalPomodoros', 0);
        stats.set('completedTasks', 0);
      }
      stats.increment('totalPomodoros');
      await stats.save();
      setSessionSaved(true);
    } catch (err) {
      console.error('Failed to save session:', err);
    }
  };

  const handleStart = () => timer.start(handleSessionComplete);

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-b from-white to-forest-200/10 dark:from-forest-950 dark:to-forest-950 flex flex-col items-center py-10 px-4">
      {/* Phase selector */}
      <div className="flex rounded-2xl bg-forest-200/20 dark:bg-forest-800/30 p-1.5 gap-1 mb-10">
        {phaseConfig.map(({ key, label, mins }) => (
          <button
            key={key}
            onClick={() => timer.setPhaseAndReset(key, mins)}
            className={`px-4 py-2 rounded-xl font-body text-sm font-medium transition-all duration-200
              ${timer.phase === key
                ? 'bg-forest-600 text-white shadow-md shadow-forest-600/30'
                : 'text-forest-800 dark:text-forest-200/70 hover:text-forest-950 dark:hover:text-forest-200'
              }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Timer ring */}
      <div className={timer.isRunning ? 'timer-pulse rounded-full' : ''}>
        <TimerRing
          progress={timer.progress}
          display={timer.display}
          phase={timer.phase}
          isRunning={timer.isRunning}
          size={280}
        />
      </div>

      {/* Session dots */}
      <div className="flex gap-2 mt-6 mb-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300
              ${i < sessions % 4
                ? 'bg-forest-600 scale-110'
                : 'bg-forest-200/40 dark:bg-forest-800/60'
              }`}
          />
        ))}
        {sessions > 0 && (
          <span className="ml-2 font-mono text-xs text-forest-600/70 dark:text-forest-200/50">
            {sessions} session{sessions !== 1 ? 's' : ''} today
          </span>
        )}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={timer.reset}
          className="w-11 h-11 rounded-xl border border-forest-200/50 dark:border-forest-800/60 text-forest-600 dark:text-forest-200/70 hover:bg-forest-200/30 dark:hover:bg-forest-800/40 transition-all flex items-center justify-center text-lg"
          title="Reset"
        >
          ↺
        </button>
        <button
          onClick={timer.isRunning ? timer.pause : handleStart}
          className={`h-14 px-10 rounded-2xl font-body font-bold text-base transition-all duration-200 shadow-lg active:scale-95
            ${timer.isRunning
              ? 'bg-forest-800 dark:bg-forest-800 text-forest-200 hover:bg-forest-950 shadow-forest-800/30'
              : 'bg-forest-600 text-white hover:bg-forest-800 shadow-forest-600/30'
            }`}
        >
          {timer.isRunning ? '⏸ Pause' : timer.timeLeft === 0 ? '✅ Done!' : '▶ Start'}
        </button>
        <button
          onClick={() => setShowCustom(!showCustom)}
          className="w-11 h-11 rounded-xl border border-forest-200/50 dark:border-forest-800/60 text-forest-600 dark:text-forest-200/70 hover:bg-forest-200/30 dark:hover:bg-forest-800/40 transition-all flex items-center justify-center text-lg"
          title="Custom duration"
        >
          ⚙️
        </button>
      </div>

      {/* Custom timer */}
      {showCustom && (
        <div className="flex items-center gap-2 mb-6 animate-slide-up">
          <input
            type="number"
            min="1"
            max="120"
            value={customMins}
            onChange={e => setCustomMins(e.target.value)}
            placeholder="Minutes"
            className="w-24 px-3 py-2 rounded-lg border border-forest-200/50 dark:border-forest-800/60 bg-white dark:bg-forest-950 text-forest-950 dark:text-forest-200 font-mono text-sm text-center focus:outline-none focus:border-forest-600"
          />
          <button
            onClick={() => { if (customMins > 0) { timer.updateDuration(Number(customMins)); setShowCustom(false); setCustomMins(''); }}}
            className="px-4 py-2 rounded-lg bg-forest-600 text-white font-body text-sm font-medium hover:bg-forest-800 transition-colors"
          >
            Set
          </button>
        </div>
      )}

      {sessionSaved && (
        <div className="mb-4 px-4 py-2 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 font-body text-sm animate-fade-in">
          ✓ Session saved!
        </div>
      )}

      {/* Active task selector */}
      {tasks.length > 0 && (
        <div className="w-full max-w-sm">
          <p className="font-body text-xs font-medium text-forest-600/70 dark:text-forest-200/50 mb-2 uppercase tracking-wider text-center">
            Linked Task
          </p>
          <div className="space-y-2">
            {tasks.slice(0, 4).map(task => (
              <button
                key={task.id}
                onClick={() => setActiveTask(activeTask?.id === task.id ? null : task)}
                className={`w-full text-left px-4 py-3 rounded-xl border font-body text-sm transition-all duration-200
                  ${activeTask?.id === task.id
                    ? 'border-forest-600 bg-forest-600/10 dark:bg-forest-600/20 text-forest-950 dark:text-forest-200 font-medium'
                    : 'border-forest-200/40 dark:border-forest-800/50 bg-white dark:bg-forest-950/40 text-forest-800 dark:text-forest-200/70 hover:border-forest-600/40'
                  }`}
              >
                <span className="truncate block">{task.get('title')}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
