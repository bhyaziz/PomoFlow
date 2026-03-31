import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import StatsCard from '../components/StatsCard';
import Parse from '../parseConfig';

export default function StatsPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      // Stats object
      const Stats = Parse.Object.extend('Stats');
      const sq = new Parse.Query(Stats);
      sq.equalTo('user', user);
      const s = await sq.first();
      setStats(s);

      // Recent sessions
      const PomodoroSession = Parse.Object.extend('PomodoroSession');
      const pq = new Parse.Query(PomodoroSession);
      pq.equalTo('user', user);
      pq.descending('createdAt');
      pq.limit(20);
      const recent = await pq.find();
      setSessions(recent);

      // Tasks
      const Task = Parse.Object.extend('Task');
      const tq = new Parse.Query(Task);
      tq.equalTo('user', user);
      const allTasks = await tq.find();
      setTasks(allTasks);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { fetchStats(); }, [fetchStats]);

  const totalPomodoros = stats?.get('totalPomodoros') || 0;
  const completedTasks = stats?.get('completedTasks') || tasks.filter(t => t.get('status') === 'completed').length;
  const totalFocusMin = sessions.reduce((acc, s) => acc + (s.get('duration') || 0), 0);
  const todaySessions = sessions.filter(s => {
    const d = s.get('createdAt');
    if (!d) return false;
    const today = new Date();
    return d.toDateString() === today.toDateString();
  }).length;

  // Last 7 days bar chart data
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dayStr = d.toDateString();
    const count = sessions.filter(s => s.get('createdAt')?.toDateString() === dayStr).length;
    return { day: d.toLocaleDateString('en', { weekday: 'short' }), count };
  });
  const maxCount = Math.max(...last7.map(d => d.count), 1);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="font-display font-bold text-2xl text-forest-950 dark:text-forest-200">Progress</h1>
        <p className="font-body text-sm text-forest-600/70 dark:text-forest-200/50 mt-0.5">Your focus journey</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 gap-3 mb-8">
          {[1,2,3,4].map(i => <div key={i} className="h-28 rounded-2xl bg-forest-200/20 dark:bg-forest-800/20 animate-pulse" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 mb-8">
          <StatsCard icon="🍅" label="Total Pomodoros" value={totalPomodoros} color="#408A71" />
          <StatsCard icon="✅" label="Tasks Completed" value={completedTasks} color="#285A48" />
          <StatsCard icon="⏱️" label="Focus Time" value={`${Math.floor(totalFocusMin / 60)}h ${totalFocusMin % 60}m`} color="#408A71" />
          <StatsCard icon="🔥" label="Today" value={todaySessions} sub="sessions today" color="#B0E4CC" />
        </div>
      )}

      {/* 7-day bar chart */}
      <div className="rounded-2xl border border-forest-200/30 dark:border-forest-800/50 bg-white dark:bg-forest-950/60 p-5 mb-6">
        <h2 className="font-body font-semibold text-sm text-forest-950 dark:text-forest-200 mb-4">Last 7 Days</h2>
        <div className="flex items-end gap-2 h-24">
          {last7.map(({ day, count }) => (
            <div key={day} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full flex items-end justify-center" style={{ height: '72px' }}>
                <div
                  className="w-full rounded-t-md transition-all duration-500"
                  style={{
                    height: `${(count / maxCount) * 72}px`,
                    minHeight: count > 0 ? '4px' : '0',
                    background: count > 0 ? '#408A71' : '#B0E4CC22',
                  }}
                />
              </div>
              <span className="font-mono text-xs text-forest-600/50 dark:text-forest-200/40">{day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent sessions */}
      {sessions.length > 0 && (
        <div className="rounded-2xl border border-forest-200/30 dark:border-forest-800/50 bg-white dark:bg-forest-950/60 p-5">
          <h2 className="font-body font-semibold text-sm text-forest-950 dark:text-forest-200 mb-3">Recent Sessions</h2>
          <div className="space-y-2">
            {sessions.slice(0, 8).map(s => (
              <div key={s.id} className="flex items-center justify-between py-2 border-b border-forest-200/20 dark:border-forest-800/30 last:border-0">
                <div>
                  <p className="font-body text-sm text-forest-950 dark:text-forest-200">
                    🍅 {s.get('duration') || 25} min session
                  </p>
                  <p className="font-mono text-xs text-forest-600/50 dark:text-forest-200/40">
                    {s.get('createdAt')?.toLocaleDateString('en', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                <span className="text-xs font-body font-medium px-2 py-0.5 rounded-full bg-forest-200/40 dark:bg-forest-800/40 text-forest-800 dark:text-forest-200/70">
                  {s.get('status') || 'completed'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
