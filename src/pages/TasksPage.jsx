import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import Parse from '../parseConfig';

export default function TasksPage() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState('all');
  const [activeTask, setActiveTask] = useState(null);

  const fetchTasks = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const Task = Parse.Object.extend('Task');
      const query = new Parse.Query(Task);
      query.equalTo('user', user);
      query.descending('createdAt');
      const results = await query.find();
      setTasks(results);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const handleSave = async (data) => {
    const Task = Parse.Object.extend('Task');
    const task = editingTask || new Task();
    task.set('title', data.title);
    task.set('description', data.description);
    task.set('status', data.status);
    if (!editingTask) {
      task.set('user', user);
      task.set('pomodoroCount', 0);
    }
    await task.save();
    setEditingTask(null);
    await fetchTasks();
  };

  const handleDelete = async (task) => {
    await task.destroy();
    if (activeTask?.id === task.id) setActiveTask(null);
    setTasks(prev => prev.filter(t => t.id !== task.id));
  };

  const handleStatusChange = async (task, newStatus) => {
    task.set('status', newStatus);
    await task.save();
    if (newStatus === 'completed') {
      // Update stats
      try {
        const Stats = Parse.Object.extend('Stats');
        const q = new Parse.Query(Stats);
        q.equalTo('user', user);
        let stats = await q.first();
        if (!stats) { stats = new Stats(); stats.set('user', user); stats.set('totalPomodoros', 0); stats.set('completedTasks', 0); }
        stats.increment('completedTasks');
        await stats.save();
      } catch(e) { console.error(e); }
    }
    await fetchTasks();
  };

  const filtered = filter === 'all' ? tasks : tasks.filter(t => t.get('status') === filter);
  const counts = {
    all: tasks.length,
    pending: tasks.filter(t => t.get('status') === 'pending').length,
    'in-progress': tasks.filter(t => t.get('status') === 'in-progress').length,
    completed: tasks.filter(t => t.get('status') === 'completed').length,
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl text-forest-950 dark:text-forest-200">Tasks</h1>
          <p className="font-body text-sm text-forest-600/70 dark:text-forest-200/50 mt-0.5">{tasks.length} total tasks</p>
        </div>
        <button
          onClick={() => { setEditingTask(null); setShowModal(true); }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-forest-600 text-white font-body text-sm font-semibold hover:bg-forest-800 transition-all shadow-md shadow-forest-600/20 active:scale-95"
        >
          <span className="text-base">+</span> New Task
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1 mb-6 bg-forest-200/20 dark:bg-forest-800/30 rounded-2xl p-1.5">
        {[
          { key: 'all', label: 'All' },
          { key: 'pending', label: 'Pending' },
          { key: 'in-progress', label: 'Active' },
          { key: 'completed', label: 'Done' },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`flex-1 py-1.5 rounded-xl font-body text-xs font-medium transition-all duration-200
              ${filter === key
                ? 'bg-white dark:bg-forest-950 text-forest-950 dark:text-forest-200 shadow-sm'
                : 'text-forest-600/70 dark:text-forest-200/50 hover:text-forest-950 dark:hover:text-forest-200'
              }`}
          >
            {label}
            <span className="ml-1 text-forest-600/50 dark:text-forest-200/30">({counts[key]})</span>
          </button>
        ))}
      </div>

      {/* Task list */}
      {loading ? (
        <div className="space-y-3">
          {[1,2,3].map(i => (
            <div key={i} className="h-20 rounded-xl bg-forest-200/20 dark:bg-forest-800/20 animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-4xl mb-3">📋</div>
          <p className="font-body text-sm text-forest-600/60 dark:text-forest-200/40">
            {filter === 'all' ? 'No tasks yet. Create your first task!' : `No ${filter} tasks.`}
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              isActive={activeTask?.id === task.id}
              onSelect={setActiveTask}
              onDelete={handleDelete}
              onEdit={(t) => { setEditingTask(t); setShowModal(true); }}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}

      {showModal && (
        <TaskModal
          task={editingTask}
          onSave={handleSave}
          onClose={() => { setShowModal(false); setEditingTask(null); }}
        />
      )}
    </div>
  );
}
