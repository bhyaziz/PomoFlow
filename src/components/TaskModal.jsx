import React, { useState, useEffect } from 'react';

export default function TaskModal({ task, onSave, onClose }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('pending');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (task) {
      setTitle(task.get('title') || '');
      setDescription(task.get('description') || '');
      setStatus(task.get('status') || 'pending');
    }
  }, [task]);

  const handleSave = async () => {
    if (!title.trim()) { setError('Title is required'); return; }
    setSaving(true);
    try {
      await onSave({ title: title.trim(), description: description.trim(), status });
      onClose();
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  const inputCls = "w-full px-3 py-2.5 rounded-lg border font-body text-sm bg-white dark:bg-forest-950 border-forest-200/60 dark:border-forest-800/60 text-forest-950 dark:text-forest-200 focus:outline-none focus:border-forest-600 transition-colors placeholder:text-forest-600/40";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-forest-950/50 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-md rounded-2xl bg-white dark:bg-[#0e1e1c] border border-forest-200/30 dark:border-forest-800/40 shadow-2xl p-6 animate-slide-up"
        onClick={e => e.stopPropagation()}
      >
        <h2 className="font-display font-semibold text-lg text-forest-950 dark:text-forest-200 mb-5">
          {task ? 'Edit Task' : 'New Task'}
        </h2>

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-body font-medium text-forest-600 dark:text-forest-200/60 mb-1.5 uppercase tracking-wider">Title</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSave()}
              className={inputCls}
              placeholder="What are you working on?"
              autoFocus
            />
          </div>
          <div>
            <label className="block text-xs font-body font-medium text-forest-600 dark:text-forest-200/60 mb-1.5 uppercase tracking-wider">Description</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              className={`${inputCls} resize-none h-24`}
              placeholder="Optional details..."
            />
          </div>
          <div>
            <label className="block text-xs font-body font-medium text-forest-600 dark:text-forest-200/60 mb-1.5 uppercase tracking-wider">Status</label>
            <select
              value={status}
              onChange={e => setStatus(e.target.value)}
              className={inputCls}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        {error && <p className="mt-3 text-xs text-red-500 font-body">{error}</p>}

        <div className="flex gap-2 mt-5">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl font-body text-sm font-medium border border-forest-200/40 dark:border-forest-800/60 text-forest-800 dark:text-forest-200 hover:bg-forest-200/20 dark:hover:bg-forest-800/30 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex-1 py-2.5 rounded-xl font-body text-sm font-semibold bg-forest-600 text-white hover:bg-forest-800 disabled:opacity-50 transition-colors"
          >
            {saving ? 'Saving...' : 'Save Task'}
          </button>
        </div>
      </div>
    </div>
  );
}
